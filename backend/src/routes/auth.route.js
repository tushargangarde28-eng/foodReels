const express = require('express');
const authcontroller = require("../controllers/auth.controllers")


const router = express.Router();

router.post("/user/register",authcontroller.registerUser);
router.post("/user/login",authcontroller.LoginUser);
router.get("/user/logout",authcontroller.LogoutUser);


router.post("/food-partner/register",authcontroller.FoodParterRegister);
router.post("/food-partner/login",authcontroller.FoodpartnerLogin);
router.post("/food-partner/logout",authcontroller.LogoutFoodPartner);





module.exports = router;