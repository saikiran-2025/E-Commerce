let express = require("express");
let rt = express.Router();

let { lgcont } = require("../controllers/login");
let { regcont } = require("../controllers/register");
let { reset } = require("../controllers/resetpwd");
let { addProduct } = require("../controllers/addproduct");

let adminOnly = require("../uploads/adminonly");
let authMiddleware = require("../uploads/authmiddleware");
let upload = require("../uploads/uploadsimg");

let { allProducts }=require("../controllers/allproducts")

let { bookProduct }=require("../controllers/bookproduct")

let { paymentPage }=require("../controllers/paymentpage")

let { myOrders }=require("../controllers/myorders")

let {addToCart,getMyCart,updateCartItem,removeCartItem,} = require("../controllers/mycart");

let { logoutUser }=require("../controllers/logout")

rt.post("/register", regcont);
rt.post("/login", lgcont);
rt.post("/reset", reset);

rt.post("/addproducts",authMiddleware,adminOnly,upload.single("featuredImage"),addProduct);

rt.get("/products",allProducts)

rt.get("/products/:id", authMiddleware, bookProduct);

rt.post("/payment",authMiddleware, paymentPage)

rt.get("/myorders", authMiddleware, myOrders);

rt.post("/cart/add", authMiddleware, addToCart);
rt.get("/cart", authMiddleware, getMyCart);
rt.patch("/cart/item", authMiddleware, updateCartItem);
rt.delete("/cart/item", authMiddleware, removeCartItem);

rt.post("logout/:email",logoutUser)
module.exports = rt;