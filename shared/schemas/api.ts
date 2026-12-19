import * as z from 'zod'

export function createApiResponseSchema<T extends z.ZodType>(data: T) {
  return z.object({
    code: z.number(),
    data
  })
}

export const apiResponseSchema = createApiResponseSchema(z.unknown().nonoptional())

export type ApiResponse<T = unknown> = z.infer<ReturnType<typeof createApiResponseSchema<z.ZodType<T>>>>

export const apiErrorResponseSchema = z.object({
  code: z.number(),
  errors: z.array(z.string())
})

export type ApiErrorResponse = z.infer<typeof apiErrorResponseSchema>

export type ApiResult<T = unknown> = ApiResponse<T> | ApiErrorResponse
