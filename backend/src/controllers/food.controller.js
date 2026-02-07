const foodmodel = require("../modules/food.model");
const storageservices = require("../services/storage.services");
const LikeModel = require("../modules/like.model")
const SaveModel = require("../modules/save.model")
const {v4:uuid} = require("uuid")

async function CreateFood(req, res) {

    const fileuploadresult = await storageservices.uploadfile(req.file.buffer, uuid());

    const fooditem = await foodmodel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileuploadresult.url,
        foodParter: req.foodPartner._id
    });

    res.status(201).json({
        message: "food created",
        food: fooditem,
    });

}

async function GetFoodItem(req,res) {
    const foodItme = await foodmodel.find({});

    res.status(201).json({
        message: "food item fetach succesfully",
        food: foodItme,
    });
    
}

// async function LikeFood(req,res) {
//     const {foodId} = req.body;
//     const user = req.user._id;
//     const isalreawdylike = await LikeModel.findOne({
//         user: user,
//         food: foodId
//     })

//     if(isalreawdylike){
//         await LikeModel.deleteOne({
//             user: user,
//             food: foodId
//         })
//         return res.status(200).json({
//             message:"food unliked successfully"
//         });
//     }
//     await foodmodel.findByIdAndUpdate(foodId,{$inc: {likeCount: -1}})

//     const like = await foodmodel.create({
//         user: user,
//         food: foodId
//     })
//     res.status(200).json({
//         message:"food liked successfully",
//         like
//     })
//     await foodmodel.findByIdAndUpdate(foodId,{$inc: {likeCount: 1}})

// }

async function LikeFood(req, res) {

  try {
    const { foodId } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.user._id;
    if (!foodId) {
      return res.status(400).json({ message: "Food ID required" });
    }

    const food = await foodmodel.findById(foodId);
    if (!food) {
      return res.status(404).json({ message: "Food not found" });
    }

    const alreadyLiked = await LikeModel.findOne({
      user: userId,
      food: foodId,
    });

    if (alreadyLiked) {
      await LikeModel.deleteOne({
        user: userId,
        food: foodId,
      });

      await foodmodel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: -1 },
      });

      return res.status(200).json({
        message: "Food unliked successfully",
      });
    }

    const like = await LikeModel.create({
      user: userId,
      food: foodId,
    });

    await foodmodel.findByIdAndUpdate(foodId, {
      $inc: { likeCount: 1 },
    });

    res.status(200).json({
      message: "Food liked successfully",
      like,
    });
    
  } catch (error) {
    console.error("LikeFood error:", error);
    res.status(500).json({ message: "Server error" });
  }
}


// async function SaveFood(req, res) {

//     const {foodId} = req.body;
//     const user = req.user._id;

//     const isalreawdysave = await SaveModel.findOne({
//         user: user,
//         food: foodId
//     })

//     if(isalreawdysave){
//         await SaveModel.deleteOne({
//             user: user,
//             food: foodId
//         })

//         return res.status(200).json({
//             message:"food unsaved successfully"
//         });

//         await foodmodel.findByIdAndUpdate(foodId,{$inc: {saveCount: -1}})

//     }

//     const save = await foodmodel.create({
//         user: user,
//         food: foodId
//     })
//     await foodmodel.findByIdAndUpdate(foodId,{$inc: {saveCount: 1}})

//     res.status(200).json({
//         message:"food saved successfully",
//         save
//     })

    
// }

async function SaveFood(req, res) {
  try {
    const { foodId } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const userId = req.user._id;

    if (!foodId) {
      return res.status(400).json({ message: "Food ID required" });
    }

    const food = await foodmodel.findById(foodId);
    if (!food) {
      return res.status(404).json({ message: "Food not found" });
    }

    const alreadySaved = await SaveModel.findOne({
      user: userId,
      food: foodId,
    });

    // 🔄 UNSAVE
    if (alreadySaved) {
      await SaveModel.deleteOne({
        user: userId,
        food: foodId,
      });

      await foodmodel.findByIdAndUpdate(foodId, {
        $inc: { saveCount: -1 },
      });

      return res.status(200).json({
        message: "Food unsaved successfully",
      });
    }

    // 💾 SAVE
    const save = await SaveModel.create({
      user: userId,
      food: foodId,
    });

    await foodmodel.findByIdAndUpdate(foodId, {
      $inc: { saveCount: 1 },
    });

    return res.status(200).json({
      message: "Food saved successfully",
      save,
    });

  } catch (error) {
    console.error("SaveFood error:", error);
    res.status(500).json({ message: "Server error" });
  }
}


module.exports = {
    CreateFood,
    GetFoodItem,
    LikeFood,
    SaveFood
};

    
  