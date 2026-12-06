
import multer from "multer";

const errorMiddleware = (err, req, res, next) => {
  console.error("API Error:", err.message);

  // Handle Multer errors
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "Resume size cannot exceed 5 MB.",
      });
    }

    if (err.code === "LIMIT_FILE_COUNT") {
      return res.status(400).json({
        success: false,
        message: "Only one resume can be uploaded at a time.",
      });
    }

    return res.status(400).json({
      success: false,
      message: "File upload failed. Please try again.",
    });
  }

  // Handle invalid file type
  if (err.message === "Only PDF files are allowed.") {
    return res.status(400).json({
      success: false,
      message: "Only PDF files are allowed.",
    });
  }

  // Handle other errors
  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.statusCode
      ? err.message
      : "Something went wrong on the server.",
  });
};

export default errorMiddleware;
