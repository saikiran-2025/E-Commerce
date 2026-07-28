import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Ct from "./Ct";

const My_cart = () => {
  const { token } = useContext(Ct);
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [msg, setMsg] = useState("");

  const fetchCart = async () => {
    try {
      setMsg("");

      const res = await axios.get("https://e-commerce-backend-eikx.onrender.com/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCart(res.data.cart);
    } catch (error) {
      setMsg(error.response?.data?.message || "Error fetching cart.");
    }
  };

  useEffect(() => {
    if (token) {
      fetchCart();
    }
  }, [token]);

  const updateQuantity = async (productId, action) => {
    try {
      setMsg("");

      await axios.patch(
        "https://e-commerce-backend-eikx.onrender.com/cart/item",
        { productId, action },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchCart();
    } catch (error) {
      setMsg(error.response?.data?.message || "Error updating cart item.");
    }
  };

  const deleteItem = async (productId) => {
    try {
      setMsg("");

      await axios.delete("https://e-commerce-backend-eikx.onrender.com/cart/item", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: { productId },
      });

      fetchCart();
    } catch (error) {
      setMsg(error.response?.data?.message || "Error deleting cart item.");
    }
  };

  const handleCheckout = () => {
    navigate("/payment", {
      state: { cart },
    });
  };

  if (msg) {
    return <h3 className="my-cart-msg">{msg}</h3>;
  }

  return (
    <div className="my-cart">

      <h2 className="my-cart-title">
        Your Cart
      </h2>

      {!cart || cart.items.length === 0 ? (

        <h3 className="my-cart-empty">
          Your cart is empty.
        </h3>

      ) : (

        <>

          <table className="my-cart-table">

            <thead>

              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {cart.items.map((item) => (

                <tr key={item.productId}>

                  <td>

                    <div className="my-cart-product">

                      <img
                        src={item.featuredImage}
                        alt={item.productname}
                        className="my-cart-img"
                      />

                      <div>

                        <h4>{item.productname}</h4>

                        <p>{item.color}</p>

                      </div>

                    </div>

                  </td>

                  <td>₹{item.price}</td>

                  <td>

                    <div className="my-cart-qty">

                      <button
                        onClick={() =>
                          updateQuantity(item.productId, "dec")
                        }
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.productId, "inc")
                        }
                      >
                        +
                      </button>

                    </div>

                  </td>

                  <td>
                    ₹{Number(item.price) * Number(item.quantity)}
                  </td>

                  <td>

                    <button
                      className="my-cart-delete-btn"
                      onClick={() => deleteItem(item.productId)}
                    >
                      <i className="fa-solid fa-trash-can"></i>
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          <div className="my-cart-summary">

            <Link
              to="/allproducts"
              className="my-cart-continue-btn"
            >
              Continue Shopping
            </Link>

            <h3>
              Total Items :
              {" "}
              {cart.items.reduce(
                (sum, item) => sum + item.quantity,
                0
              )}
            </h3>

            <h2>
              Grand Total : ₹{cart.cartTotal}
            </h2>

            <button
              className="my-cart-checkout-btn"
              onClick={handleCheckout}
            >
              Checkout
            </button>

          </div>

        </>

      )}

    </div>
  );
};

export default My_cart;
