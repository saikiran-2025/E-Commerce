const Product = require("../models/product");

const addProduct = async (req, res) => {
  try {
    const { productname, color, processor, price } = req.body;

    if (!productname || !color || !processor || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Product image is required.",
      });
    }

    const featuredImage = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    const product = await Product.create({
      productname: productname.trim(),
      color: color.trim(),
      processor: processor.trim(),
      price: Number(price),
      featuredImage,
    });

    return res.status(201).json({
      success: true,
      message: "Product added successfully.",
      product,
    });
  } catch (error) {
    console.error("Add product error:", error);
    return res.status(500).json({
      success: false,
      message: "Error adding product.",
    });
  }
};

module.exports = { addProduct };