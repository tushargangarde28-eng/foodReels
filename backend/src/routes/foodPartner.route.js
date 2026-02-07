const foodcontroller = require("../controllers/food-partner.controller");
const express = require("express");
const { usermiddleware } = require("../middlewares/auth.middleware");


const router = express.Router();

router.get("/:id", usermiddleware, foodcontroller.GetFoodItemById);


module.exports = router;
