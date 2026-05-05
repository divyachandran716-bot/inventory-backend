module.exports = (req, res, next) => {
  const { name, category, quantity } = req.body;

  if (!name || !category || quantity === undefined) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  if (typeof quantity !== "number" || quantity < 0) {
    return res.status(400).json({
      success: false,
      message: "Quantity must be a positive number"
    });
  }

  next();
};