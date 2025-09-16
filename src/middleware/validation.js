// Simple JOI wrapper (optional)
const validate = (schema, property = "body") => (req, res, next) => {
  if (!schema) return next();
  const { error, value } = schema.validate(req[property], { abortEarly: false, stripUnknown: true });
  if (error) {
    return res.status(400).json({ success: false, message: "Validation failed", details: error.details });
  }
  req[property] = value;
  next();
};

module.exports = { validate };
