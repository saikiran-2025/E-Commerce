import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import Ct from "./Ct";

const My_orders = () => {
  const { token } = useContext(Ct);

  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setMsg("");
        setLoading(true);

        const res = await axios.get(
          "https://e-commerce-backend-eikx.onrender.com/myorders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setOrders(res.data.orders || []);
      } catch (error) {
        setMsg(
          error.response?.data?.message ||
          "Error fetching orders."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [token]);

  if (loading) {
    return (
      <h3 className="my-orders-loading">
        Loading orders...
      </h3>
    );
  }

  if (msg) {
    return (
      <h3 className="my-orders-msg">
        {msg}
      </h3>
    );
  }

  return (
    <div className="my-orders">

      <div className="my-orders-container">

        <h2 className="my-orders-title">
          My Orders
        </h2>

        <p className="my-orders-subtitle">
          My Orders History
        </p>

        {orders.length === 0 ? (

          <h3 className="my-orders-empty">
            No orders found.
          </h3>

        ) : (

          <div className="my-orders-list">

            {orders.map((order) => (

              <div
                className="my-orders-card"
                key={order._id}
              >

                <img
                  src={order.image}
                  alt={order.productName}
                  className="my-orders-img"
                />

                <div className="my-orders-info">

                  <h3 className="my-orders-product-name">
                    {order.productName}
                  </h3>

                  <p className="my-orders-color">
                    {order.color}
                  </p>

                  <p className="my-orders-price">
                    ₹{order.price}
                  </p>

                  <div className="my-orders-status">

                    <span className="my-orders-green-dot"></span>

                    <span className="my-orders-delivery">
                      Delivered on {order.deliveredOn}
                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default My_orders;
