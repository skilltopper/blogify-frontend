const getErrorMessage = (err) => {
  // 1️⃣ Axios response errors from backend
  if (err.response?.data) {
    const data = err.response.data;

    // Express-validator errors (array of errors)
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      // Combine all messages
      return data.errors.map((e) => e.msg || e.message).join(", ");
    }

    // API errors with message
    if (data.message) return data.message;
  }

  // 2️⃣ Axios request made but no response (network errors)
  if (err.request) {
    return "No response from server. Please check your network.";
  }

  // 3️⃣ Any other unexpected error
  if (err.message) return err.message;

  return "Something went wrong";
};

export default getErrorMessage;