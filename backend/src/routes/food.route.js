const express = require("express");
const foodcontroller = require("../controllers/food.controller");
const authmiddleware = require("../middlewares/auth.middleware");
const multer = require("multer");

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage()

})
router.post("/",authmiddleware.authfoodpartnermiddleware, upload.single("video"), foodcontroller.CreateFood);

router.get("/",authmiddleware.usermiddleware, foodcontroller.GetFoodItem);

router.post("/like",authmiddleware.usermiddleware,foodcontroller.LikeFood);
router.post("/save",authmiddleware.usermiddleware,foodcontroller.SaveFood);


module.exports = router;