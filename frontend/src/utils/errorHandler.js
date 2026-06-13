/**
 * API Error Handler
 */

export class ApiError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
  }
}

export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;
    return {
      message: data.error?.message || 'An error occurred',
      status,
    };
  } else if (error.request) {
    // Request made but no response
    return {
      message: 'No response from server',
      status: 503,
    };
  } else {
    // Error setting up request
    return {
      message: error.message || 'An unexpected error occurred',
      status: 500,
    };
  }
};

export const showError = (error) => {
  const { message } = handleApiError(error);
  // Can be connected to a toast notification system
  console.error(message);
};

export default {
  ApiError,
  handleApiError,
  showError,
};
