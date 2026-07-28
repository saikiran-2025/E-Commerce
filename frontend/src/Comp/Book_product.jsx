import React, { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Ct from "./Ct";

const Book_product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useContext(Ct);

  const [product, setProduct] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setMsg("");

        const res = await axios.get(
          `https://e-commerce-backend-eikx.onrender.com/products/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setProduct(res.data.product);
      } catch (error) {
        setMsg(
          error.response?.data?.message ||
          "Error fetching product details."
        );
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id, token]);

  const handleAddToCart = async () => {
    try {
      await axios.post(
        "https://e-commerce-backend-eikx.onrender.com/cart/add",
        { productId: product._id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/mycart");
    } catch (error) {
      setMsg(
        error.response?.data?.message ||
        "Error adding product to cart."
      );
    }
  };

  const handleBuyNow = () => {
    navigate("/payment", {
      state: { product },
    });
  };

  if (msg) {
    return <h3 className="book-product-msg">{msg}</h3>;
  }

  if (!product) {
    return <h3 className="book-product-loading">Loading...</h3>;
  }

  return (
    <div className="book-product">

      <div className="book-product-container">

        {/* Left */}

        <div className="book-product-left">

          <img
            src={product.featuredImage}
            alt={product.productname}
            className="book-product-img"
          />

        </div>

        {/* Right */}

        <div className="book-product-right">

          <h2 className="book-product-title">
            {product.productname}
          </h2>

          <p className="book-product-color">
            <strong>Color :</strong> {product.color}
          </p>

          <h3 className="book-product-price">
            ₹{product.price}
          </h3>

          <p className="book-product-strike-price">
            ₹{Number(product.price) + 5000}
          </p>

          <div className="book-product-feature">

            <h3>
              <i className="fa-solid fa-microchip"></i>
              {" "}Processor
            </h3>

            <p>{product.processor}</p>

          </div>

          <div className="book-product-feature">

            <h3>
              <i className="fa-solid fa-camera"></i>
              {" "}Camera
            </h3>

            <p>
              Advanced camera setup for crisp photos
              and clear videos.
            </p>

          </div>

          <div className="book-product-feature">

            <h3>
              <i className="fa-solid fa-battery-full"></i>
              {" "}Battery Life
            </h3>

            <p>
              Long-lasting battery backup for
              all-day use.
            </p>

          </div>

          <div className="book-product-actions">

            <button
              className="book-product-buy-btn"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>

            <button
              className="book-product-cart-btn"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Book_product;
