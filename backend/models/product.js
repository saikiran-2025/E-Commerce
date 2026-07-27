const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productname: {
        type: String,
        required: [true, "Product title is required"],
        trim: true,
        maxlength: [150, "Title cannot exceed 150 characters."]
    },
    featuredImage: {
        type: String, // Stores the URL or file path of the uploaded image
        default: ""
    },
    color: {
        type: String,
        required: [true, "Product color is required"],
        trim: true,
        maxlength: [50, "Color cannot exceed 50 characters."] // Fixed message & tightened length
    },
    processor: {
        type: String,
        required: [true, "Product processor is required"],
        trim: true,
        maxlength: [300, "Processor cannot exceed 300 characters."]
    },
    price: {
        type: Number,
        required: [true, "Product price is required"], // Added required validation
        min: [0, "Price cannot be negative"]           // Prevents accidental negative numbers
    }
}, { 
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

const productModel = mongoose.model("Product", productSchema);
module.exports = productModel;