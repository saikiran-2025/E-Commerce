import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Carousal from "./Carousal";

const Home = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRecentProducts();
  }, []);

  const fetchRecentProducts = async () => {
    try {
      const res = await axios.get("https://e-commerce-backend-eikx.onrender.com/products");
      const allProducts = res.data.products || [];
      setProducts(allProducts.slice(0, 5));
    } catch (err) {
      console.log(err);
    }
  };

  const handleViewDetails = (id) => {
    navigate(`/book/${id}`);
  };

  return (
    <div className="home-page">

      {/* Banner Carousel */}
      <Carousal />

      {/* Hero Section */}

      <section className="hero-section">

        <div className="hero-content">

          <h1>iStore</h1>

          <h2>Discover the Future of Smartphones</h2>

          <p>
            Explore the latest Apple devices with premium quality,
            incredible performance, and the best prices.
          </p>

          <Link to="/allproducts" className="shop-btn">
            Shop Now
          </Link>

        </div>

      </section>

      {/* Recent Products */}

      <section className="recent-products">

        <h2 className="section-title">
          Recent Products
        </h2>

        <div className="product-grid">

          {products.map((product) => (

            <div className="product-card" key={product._id}>

              <img
                src={product.featuredImage}
                alt={product.productname}
                className="product-img"
              />

              <div className="product-info">

                <h3>{product.productname}</h3>

                <p className="product-color">
                  {product.color}
                </p>

                <h4 className="product-price">
                  ₹{product.price}
                </h4>

                <button
                  className="view-details-btn"
                  onClick={() => handleViewDetails(product._id)}
                >
                  View Details
                </button>

              </div>

            </div>

          ))}

        </div>

        <div className="view-more-wrap">

          <Link
            to="/allproducts"
            className="view-more-btn"
          >
            View More
          </Link>

        </div>

      </section>

    </div>
  );
};

export default Home;
