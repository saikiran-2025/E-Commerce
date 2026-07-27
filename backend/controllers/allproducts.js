const Product = require("../models/product");

const allProducts = async (req, res) => {
  try {
    const { search = "", sort = "latest" } = req.query;

    const query = {};

    if (search.trim()) {
      query.$or = [
        { productname: { $regex: search, $options: "i" } },
        { color: { $regex: search, $options: "i" } },
        { processor: { $regex: search, $options: "i" } },
      ];
    }

    let sortOption = { createdAt: -1 };

    if (sort === "price_asc") sortOption = { price: 1 };
    if (sort === "price_desc") sortOption = { price: -1 };
    if (sort === "name_asc") sortOption = { productname: 1 };
    if (sort === "name_desc") sortOption = { productname: -1 };

    const products = await Product.find(query).sort(sortOption);

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("All products error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching products.",
    });
  }
};

module.exports = { allProducts };