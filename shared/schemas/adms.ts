import * as z from 'zod'

export function createAdmsResponseSchema<T extends z.ZodType>(data: T) {
  return z.object({
    code: z.number(),
    data
  })
}

export const admsResponseSchema = createAdmsResponseSchema(z.unknown().nonoptional())

export type AdmsResponse<T = unknown> = z.infer<ReturnType<typeof createAdmsResponseSchema<z.ZodType<T>>>>

export const admsErrorResponseSchema = z.object({
  code: z.number(),
  errors: z.array(z.string())
})

export type AdmsErrorResponse = z.infer<typeof admsErrorResponseSchema>

export type AdmsResult<T = unknown> = AdmsResponse<T> | AdmsErrorResponse
