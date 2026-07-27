const Order = require("../models/order");

const myOrders = async (req, res) => {
  try {
    const userId = req.user._id;

    const orders = await Order.find({ userId })
      .populate("productId", "productname featuredImage color price")
      .sort({ createdAt: -1 });

    const formattedOrders = orders.map((order) => {
      const deliveredDate = order.deliveredOn
        ? new Date(order.deliveredOn).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "";

      return {
        _id: order._id,
        productId: order.productId,
        productName: order.productName,
        image: order.image,
        color: order.color,
        price: order.price,
        quantity: order.quantity,
        fullName: order.fullName,
        phone: order.phone,
        address: order.address,
        city: order.city,
        state: order.state,
        pincode: order.pincode,
        paymentMethod: order.paymentMethod,
        status: order.status,
        deliveredOn: deliveredDate,
        createdAt: order.createdAt,
      };
    });

    return res.status(200).json({
      success: true,
      count: formattedOrders.length,
      orders: formattedOrders,
    });
  } catch (error) {
    console.error("My orders error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching orders.",
    });
  }
};

module.exports = { myOrders };