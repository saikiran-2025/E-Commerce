const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    // One unique cart per user
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
      unique: true // Ensures a user can only have ONE active cart document
    },
    
    // An array containing all the products currently in the cart
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: [true, "Product ID is required"]
        },
        productname: {
          type: String,
          required: [true, "Product name is required"],
          trim: true
        },
        featuredImage: {
          type: String,
          required: [true, "Product image is required"]
        },
        color: {
          type: String,
          required: [true, "Product color is required"]
        },
        price: {
          type: Number,
          required: [true, "Product price is required"],
          min: [0, "Price cannot be negative"]
        },
        quantity: {
          type: Number,
          required: [true, "Quantity is required"],
          default: 1,
          min: [1, "Quantity must be at least 1"]
        }
      }
    ],
    
    // Optional but highly recommended: tracks total price of items in the cart
    cartTotal: {
      type: Number,
      default: 0,
      min: [0, "Total cannot be negative"]
    }
  },
  {
    timestamps: true
  }
);

const cartModel = mongoose.model("Cart", cartSchema);
module.exports = cartModel;