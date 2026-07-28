import React, { useContext, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Ct from "./Ct";

const Payment = () => {
  const { token } = useContext(Ct);
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state?.product || null;
  const cart = location.state?.cart || null;

  const orderItem = product || (cart?.items?.[0] ? cart.items[0] : null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const quantity = useMemo(() => {
    if (product) return 1;
    if (cart?.items?.length) return cart.items[0].quantity || 1;
    return 1;
  }, [product, cart]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    try {
      setMsg("");
      setLoading(true);

      if (!orderItem) {
        setMsg("No product found to place order.");
        return;
      }

      const res = await axios.post(
        "https://e-commerce-backend-eikx.onrender.com/payment",
        {
          productId: orderItem._id || orderItem.productId,
          ...formData,
          quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        navigate("/myorders");
      } else {
        setMsg(res.data.message || "Order could not be placed.");
      }

    } catch (error) {
      setMsg(
        error.response?.data?.message ||
        "Error placing order."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!orderItem) {
    return (
      <h3 className="payment-msg">
        No product selected for checkout.
      </h3>
    );
  }

  const subtotal = Number(orderItem.price) * Number(quantity);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="payment">

      <h2 className="payment-title">
        Buy Now
      </h2>

      {msg && (
        <h3 className="payment-msg">
          {msg}
        </h3>
      )}

      <form
        className="payment-form"
        onSubmit={handlePlaceOrder}
      >

        <div className="payment-container">

          {/* Left Side */}

          <div className="payment-left">

            <h3 className="payment-heading">
              Delivery Details
            </h3>

            <div className="payment-input-group">

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                required
              />

            </div>

            <div className="payment-input-group">

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
              />

            </div>

            <div className="payment-input-group">

              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address"
                required
              />

            </div>

            <div className="payment-input-group">

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                required
              />

            </div>

            <div className="payment-input-group">

              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="State"
                required
              />

            </div>

            <div className="payment-input-group">

              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Pincode"
                required
              />

            </div>

            <h3 className="payment-heading">
              Payment Method
            </h3>

            <div className="payment-method">

              <label>

                <input
                  type="radio"
                  checked
                  readOnly
                />

                Cash on Delivery

              </label>

            </div>

          </div>

          {/* Right Side */}

          <div className="payment-right">

            <h3 className="payment-heading">
              Order Summary
            </h3>

            <div className="payment-summary">

              <img
                src={orderItem.featuredImage || orderItem.image}
                alt={orderItem.productname || orderItem.productName}
                className="payment-img"
              />

              <h4 className="payment-product-name">
                {orderItem.productname || orderItem.productName}
              </h4>

              <p className="payment-color">
                {orderItem.color}
              </p>

              <p className="payment-price">
                Price : ₹{orderItem.price}
              </p>

              <p className="payment-subtotal">
                Subtotal : ₹{subtotal}
              </p>

              <p className="payment-shipping">
                Shipping : ₹{shipping}
              </p>

              <h3 className="payment-total">
                Total : ₹{total}
              </h3>

            </div>

            <button
              type="submit"
              className="payment-place-order-btn"
              disabled={loading}
            >
              {loading
                ? "Placing Order..."
                : "Place Order"}
            </button>

          </div>

        </div>

      </form>

    </div>
  );
};

export default Payment;
