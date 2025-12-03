export interface ApiError {
    success: boolean,
    error: {
        message: string,
        details: string,
    }
}