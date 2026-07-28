import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Ct from "./Ct";

const All_product = () => {
  const [products, setProducts] = useState([]);
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();
  const { token } = useContext(Ct);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setMsg("");

      const res = await axios.get("https://e-commerce-backend-eikx.onrender.com/products");

      setProducts(res.data.products || []);
    } catch (error) {
      setMsg(error.response?.data?.message || "Error fetching products.");
    }
  };

  const handleViewDetails = (id) => {
    navigate(`/book/${id}`);
  };

  const handleAddToCart = async (id) => {
    try {
      setMsg("");

      await axios.post(
        "https://e-commerce-backend-eikx.onrender.com/cart/add",
        { productId: id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/mycart");
    } catch (error) {
      setMsg(error.response?.data?.message || "Error adding product to cart.");
    }
  };

  return (
    <div className="all-products">

      <h2 className="all-products-title">
        All Products
      </h2>

      {msg && <p className="all-products-msg">{msg}</p>}

      <div className="all-products-grid">

        {products.map((product) => (

          <div className="all-product-card" key={product._id}>

            <img
              src={product.featuredImage}
              alt={product.productname}
              className="all-product-img"
            />

            <div className="all-product-info">

              <h3>{product.productname}</h3>

              <p className="all-product-color">
                {product.color}
              </p>

              <h4 className="all-product-price">
                ₹{product.price}
              </h4>

              <div className="all-product-actions">

                <button
                  className="details-btn"
                  onClick={() => handleViewDetails(product._id)}
                >
                  View Details
                </button>

                <button
                  className="cart-btn"
                  onClick={() => handleAddToCart(product._id)}
                >
                  +
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default All_product;
