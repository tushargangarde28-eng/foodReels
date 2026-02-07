// const foodPartnerModel = require("../middlewares/auth.middleware");

// async function GetFoodItemById(req,res) {
//     const foodPartnerId = req.params.id;

//     const foodPartner= await foodPartnerModel.findById(foodPartnerId);
//     if(!foodPartner){
//         return res.status(404).json({
//             message:"Foodpartner Not Found"
//         })
//     }
//     res.status(200).json({
//         foodPartner
//     })
    
// }

const mongoose = require("mongoose");
const foodpartnermodel = require("../modules/foodpartner.model");
const foodModel = require("../modules/food.model");

async function GetFoodItemById(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid food partner ID",
      });
    }
    const foodPartner = await foodpartnermodel.findById(id);
    const foodItemsByfoodPartner = await foodModel.find({ foodParter: id });

    if (!foodPartner) {
      return res.status(404).json({
        message: "foodpartner not found",
      });
    }

    return res.status(200).json({
      message: "foodpartner found successfully",
      foodPartner:{
        ...foodPartner.toObject(),
        foodItems : foodItemsByfoodPartner

      }

    });

  } catch (err) {
    console.error("GetFoodItemById ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

module.exports = { GetFoodItemById };

