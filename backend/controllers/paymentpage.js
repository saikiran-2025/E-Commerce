const Order = require("../models/order");
const Product = require("../models/product");

const paymentPage = async (req, res) => {
  try {
    const {
      productId,
      fullName,
      phone,
      address,
      city,
      state,
      pincode,
      quantity = 1,
    } = req.body;

    if (
      !productId ||
      !fullName ||
      !phone ||
      !address ||
      !city ||
      !state ||
      !pincode
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    const expectedDelivery = new Date();
    expectedDelivery.setDate(expectedDelivery.getDate() + 5);

    const order = await Order.create({
      userId: req.user._id,
      productId: product._id,
      productName: product.productname,
      image: product.featuredImage,
      color: product.color,
      price: product.price,
      quantity: Number(quantity),
      fullName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      paymentMethod: "Cash on Delivery",
      status: "Delivered",
      deliveredOn: expectedDelivery,
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      order,
    });
  } catch (error) {
    console.error("Payment page error:", error);
    return res.status(500).json({
      success: false,
      message: "Error placing order.",
    });
  }
};

module.exports = { paymentPage };