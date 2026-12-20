import { createError, deleteCookie, getCookie, type RequestEvent, useRuntimeConfig } from 'nuxt/server'
import * as z from 'zod'
import { type AdmsResponse, admsResponseSchema } from '#shared/schemas/adms'

type FetchOptions = NonNullable<Parameters<typeof $fetch>[1]>
type RequestOptions = Pick<FetchOptions, 'method' | 'body' | 'query' | 'headers' | 'signal' | 'timeout'>

const requestPathSchema = z.string().startsWith('/').refine(path => !path.startsWith('//') && !path.includes('\\'))
const baseUrlSchema = z.url({ protocol: /^https?$/ })

function requestOptions(configKey: 'apiBaseUrl' | 'asuDplBaseUrl', path: string, options: RequestOptions) {
  const mediaType = configKey === 'apiBaseUrl' ? 'application/aaa.v1+json' : 'application/json'
  const baseURL = useRuntimeConfig()[configKey]
  if (!baseUrlSchema.safeParse(baseURL).success) throw new Error(`Invalid runtime config: ${configKey}`)
  if (!requestPathSchema.safeParse(path).success) {
    throw new Error('Expected an API path starting with a single slash')
  }

  const headers = new Headers(options.headers)
  if (!headers.has('Accept')) headers.set('Accept', mediaType)
  if (options.body != null && !headers.has('Content-Type')) headers.set('Content-Type', mediaType)

  return {
    ...options,
    baseURL,
    headers,
    redirect: 'error' as const,
    retry: 0,
    timeout: options.timeout ?? 10000
  }
}

export async function admsFetch<T = unknown>(
  event: Pick<RequestEvent, 'req' | 'res'>,
  path: string,
  { authenticated = true, ...options }: RequestOptions & { authenticated?: boolean } = {}
): Promise<AdmsResponse<T>> {
  const request = requestOptions('apiBaseUrl', path, options)
  const token = authenticated && !request.headers.has('Authorization') && getCookie(event, 'accessToken')?.trim()
  if (token) request.headers.set('Authorization', `Bearer ${token}`)

  const result = await $fetch<AdmsResponse<T>>(path, {
    ...request,
    onResponseError({ response }) {
      if (!token || response.status !== 401) return
      deleteCookie(event, 'accessToken', { path: '/' })
      throw createError({ statusCode: 401, data: { sessionExpired: true } })
    }
  })
  if (!admsResponseSchema.safeParse(result).success) {
    throw new Error('Invalid ADMS response')
  }
  return result
}

export async function asuDplFetch<T = unknown>(path: string, options: RequestOptions = {}): Promise<T> {
  return $fetch<T>(path, requestOptions('asuDplBaseUrl', path, options))
}
