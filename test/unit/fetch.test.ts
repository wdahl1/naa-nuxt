import { afterEach, expect, it, vi } from 'vitest'
import * as z from 'zod'
import { admsErrorResponseSchema, createAdmsResponseSchema } from '#shared/schemas/adms'
import { admsFetch, asuDplFetch } from '../../server/utils/fetch'

const config = vi.hoisted(() => ({
  apiBaseUrl: 'https://admissions.example.org/api',
  asuDplBaseUrl: 'https://dpl.example.org/api'
}))

const getCookie = vi.hoisted(() => vi.fn())
const deleteCookie = vi.hoisted(() => vi.fn())
vi.mock('nuxt/server', () => ({
  getCookie,
  deleteCookie,
  createError: (error: unknown) => error,
  useRuntimeConfig: () => config
}))

const event = { req: new Request('https://app.example.org/'), res: new Response() }

afterEach(() => {
  getCookie.mockReset()
  deleteCookie.mockReset()
  vi.unstubAllGlobals()
})

it('uses the current access token without mutating shared headers or leaking it to another request', async () => {
  const fetch = vi.fn().mockResolvedValue({ code: 200, data: {} })
  vi.stubGlobal('$fetch', fetch)
  getCookie.mockReturnValueOnce('first').mockReturnValueOnce('second')
  const headers = new Headers()

  await admsFetch(event, '/applications', { headers })
  await admsFetch(event, '/applications', { headers })
  await admsFetch(event, '/applications', { headers })

  expect(getCookie).toHaveBeenCalledWith(event, 'accessToken')
  expect(fetch.mock.calls.map(([, options]) => options.headers.get('Authorization')))
    .toEqual(['Bearer first', 'Bearer second', null])
  expect(headers.has('Authorization')).toBe(false)
})

it('expires the cookie only for a 401 using the current session token', async () => {
  getCookie.mockReturnValue('current-token')
  const fetch = vi.fn(async (_path, options) => {
    options.onResponseError({ response: { status: 401 } })
    throw new Error('Unauthorized')
  })
  vi.stubGlobal('$fetch', fetch)
  await expect(admsFetch(event, '/token', { authenticated: false })).rejects.toThrow('Unauthorized')
  expect(fetch.mock.calls[0]![1].headers.has('Authorization')).toBe(false)
  await expect(admsFetch(event, '/other', { headers: { Authorization: 'Bearer other' } })).rejects.toThrow('Unauthorized')
  expect(deleteCookie).not.toHaveBeenCalled()
  await expect(admsFetch(event, '/applications')).rejects.toMatchObject({
    statusCode: 401, data: { sessionExpired: true }
  })
  expect(deleteCookie).toHaveBeenCalledWith(event, 'accessToken', { path: '/' })
})

it('keeps the base URLs, media types and per-request credentials separate', async () => {
  const result = { code: 200, data: { id: 1 } }
  const fetch = vi.fn().mockResolvedValueOnce(result).mockResolvedValueOnce([{ id: 2 }])
  vi.stubGlobal('$fetch', fetch)

  getCookie.mockReturnValue('cookie-token')
  const response = await admsFetch<{ id: number }>(event, '/applications', {
    method: 'POST',
    body: { id: 1 },
    headers: { Authorization: 'Bearer example' }
  })
  expect(response).toEqual(result)
  const programs = await asuDplFetch<{ id: number }[]>('/programs', { query: { year: 2026 } })
  expect(programs).toEqual([{ id: 2 }])

  const [, admissions] = fetch.mock.calls[0]!
  expect(admissions.baseURL).toBe(config.apiBaseUrl)
  expect(admissions.headers.get('Accept')).toBe('application/aaa.v1+json')
  expect(admissions.headers.get('Content-Type')).toBe('application/aaa.v1+json')
  expect(admissions.headers.get('Authorization')).toBe('Bearer example')
  const [, dpl] = fetch.mock.calls[1]!
  expect(dpl.baseURL).toBe(config.asuDplBaseUrl)
  expect(dpl.query).toEqual({ year: 2026 })
  expect(dpl.headers.get('Accept')).toBe('application/json')
  expect(dpl.headers.has('Authorization')).toBe(false)
})

it('returns DPL JSON unchanged and propagates HTTP failures', async () => {
  const program = { code: 'CS', name: 'Computer Science' }
  const failure = new Error('Not found')
  vi.stubGlobal('$fetch', vi.fn().mockResolvedValueOnce(program).mockRejectedValueOnce(failure))

  await expect(asuDplFetch<typeof program>('/programs/CS')).resolves.toEqual(program)
  await expect(asuDplFetch('/programs/missing')).rejects.toBe(failure)
})

it.each(['', 0, false, null])('preserves a successful data value of %j', async (data) => {
  const result = { code: 200, data }
  vi.stubGlobal('$fetch', vi.fn().mockResolvedValue(result))

  await expect(admsFetch<typeof data>(event, '/status')).resolves.toEqual(result)
})

it.each([401, 422, 500])('preserves HTTP %i and the API error details', async (status) => {
  const data = { code: status, errors: ['Invalid input', 'Missing field'] }
  const failure = Object.assign(new Error('Request failed'), { status, data })
  const fetch = vi.fn().mockRejectedValue(failure)
  vi.stubGlobal('$fetch', fetch)

  await expect(admsFetch(event, '/applications')).rejects.toBe(failure)
  expect(fetch.mock.calls[0]![1].ignoreResponseError).toBeUndefined()
})

it('validates endpoint data using the supplied schema', () => {
  const schema = createAdmsResponseSchema(z.array(z.object({ id: z.number() })))
  expect(schema.parse({ code: 200, data: [{ id: 1 }] }).data).toEqual([{ id: 1 }])
  expect(schema.safeParse({ code: 200, data: [{ id: '1' }] }).success).toBe(false)
})

it('validates every error message before exposing the API error', () => {
  expect(admsErrorResponseSchema.safeParse({ code: 400, errors: ['First', 'Second'] }).success).toBe(true)
  expect(admsErrorResponseSchema.safeParse({ code: 400, errors: ['First', 2] }).success).toBe(false)
  expect(admsErrorResponseSchema.safeParse({ code: '400', errors: ['First'] }).success).toBe(false)
})

it.each([{ code: 200 }, { code: '200', data: true }, { code: 200, data: undefined }])('rejects malformed success response %j', async (response) => {
  vi.stubGlobal('$fetch', vi.fn().mockResolvedValue(response))

  await expect(admsFetch(event, '/applications')).rejects.toThrow('Invalid ADMS response')
})

it('rejects absolute URLs and missing configuration before sending a request', async () => {
  const fetch = vi.fn()
  vi.stubGlobal('$fetch', fetch)
  await expect(admsFetch(event, 'https://other.example.org')).rejects.toThrow('API path')
  await expect(asuDplFetch('//other.example.org')).rejects.toThrow('API path')
  const original = config.asuDplBaseUrl
  try {
    config.asuDplBaseUrl = ''
    await expect(asuDplFetch('/programs')).rejects.toThrow('asuDplBaseUrl')
  } finally {
    config.asuDplBaseUrl = original
  }
  expect(fetch).not.toHaveBeenCalled()
})
