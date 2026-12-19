import { getCookie, type RequestEvent, useRuntimeConfig } from 'nuxt/server'
import * as z from 'zod'
import { type ApiResponse, apiResponseSchema } from '#shared/schemas/api'

type FetchOptions = NonNullable<Parameters<typeof $fetch>[1]>
type ApiOptions = Pick<FetchOptions, 'method' | 'body' | 'query' | 'headers' | 'signal' | 'timeout'>

const apiPathSchema = z.string().startsWith('/').refine(path => !path.startsWith('//') && !path.includes('\\'))
const baseUrlSchema = z.url({ protocol: /^https?$/ })

function requestOptions(configKey: 'apiBaseUrl' | 'asuDplBaseUrl', path: string, options: ApiOptions) {
  const mediaType = configKey === 'apiBaseUrl' ? 'application/aaa.v1+json' : 'application/json'
  const baseURL = useRuntimeConfig()[configKey]
  if (!baseUrlSchema.safeParse(baseURL).success) throw new Error(`Invalid runtime config: ${configKey}`)
  if (!apiPathSchema.safeParse(path).success) {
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

export async function apiFetch<T = unknown>(
  event: Pick<RequestEvent, 'req'>,
  path: string,
  options: ApiOptions = {}
): Promise<ApiResponse<T>> {
  const request = requestOptions('apiBaseUrl', path, options)
  const token = getCookie(event, 'accessToken')?.trim()
  if (token && !request.headers.has('Authorization')) {
    request.headers.set('Authorization', `Bearer ${token}`)
  }

  const result = await $fetch<ApiResponse<T>>(path, request)
  if (!apiResponseSchema.safeParse(result).success) {
    throw new Error('Invalid API response')
  }
  return result
}

export async function asuDplFetch<T = unknown>(path: string, options: ApiOptions = {}): Promise<T> {
  return $fetch<T>(path, requestOptions('asuDplBaseUrl', path, options))
}
