export interface ApiResponse<T extends object> {
  code: number
  data: T
}

export interface ApiErrorResponse {
  code: number
  errors: string[]
}

export type ApiResult<T extends object> = ApiResponse<T> | ApiErrorResponse
