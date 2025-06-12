export interface IApiResponse<T> {
  data: T
  status: number
  message?: string
}

export interface IApiError {
  message: string
  status: number
}
