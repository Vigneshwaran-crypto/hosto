export const fieldValidator = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    console.log("Next method called");
    next();
  } catch (err) {
    console.log("Validator error :", err.issues);
    return res.status(400).json({
      message: err.issues?.[0]?.message || "Validation failed",
      field: err.issues?.[0]?.path?.join(".") || null,
      status: 0,
      data: null,
    });
  }
};
