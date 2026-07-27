const Product = require("../models/product");

const bookProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Product id is required.",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("Book product error:", error);

    return res.status(500).json({
      success: false,
      message: "Error fetching product details.",
    });
  }
};

module.exports = { bookProduct };