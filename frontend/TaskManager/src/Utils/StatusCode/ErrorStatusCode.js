const ErrorStatusCode={
    400: "The request could not be processed due to an issue with the data format.",
    401: "You are not logged in or your session has expired. Please sign in again.",
    403: "You do not have permission to view this resource or perform this action.",
    404: "The requested resource could not be found.",
    422: "Please review your input data for errors and try again.",
    429: "You are sending too many requests. Please wait a moment before trying again.",
    500: "A server error occurred. We have been notified and are working to resolve the issue. Please try again later.",
    503: "The service is temporarily unavailable. Please try again in a few minutes.",
    NETWORK_ERROR: "Connection failed. Please check your internet connection.",
    DEFAULT_ERROR: "An unexpected error occurred. Please refresh the page and try again.",
}

export default ErrorStatusCode;