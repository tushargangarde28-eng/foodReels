const userModel = require('../modules/user.module');
const bcrypt = require('bcrypt');
const FoodPartnermodel = require("../modules/foodpartner.model")
const jwt = require("jsonwebtoken");

async function registerUser(req,res) {

    const { fullName, email, password } = req.body;
    
    const isuserisalreadyexist = await userModel.findOne({  
         email
        })

    if(isuserisalreadyexist){
        return res.status(400).json({
            message: "User is already exist"
        });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    });

    const token = jwt.sign({
        id: user._id,   
    },process.env.JWT_SECRET)

    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
    });

    return res.status(201).json({
        message:"user Register Successfully",
        user:{
            id : user._id,
            email: user.email,
            fullName : user.fullName,
        }
    })

}

async function LoginUser(req,res) {
    const { email, password} = req.body;

    const user = await userModel.findOne({
        email
    })

    if(!user){
        res.status(404).json({
            message : "Invaild Email And Password"
        })
    }

    const ispassword = await bcrypt.compare(password, user.password)

        if(!ispassword){
        res.status(404).json({
            message : "Invaild Email And Password"
        })
    }

    const token = jwt.sign({
        id: user._id,
    },process.env.JWT_SECRET)

    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
    });

    return res.status(200).json({
        message:"User Login Succesfully",
        user:{
            id : user._id,
            fullName : user.fullName,
            email : user.email
        }
    })
  
}

async function LogoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"User Logout successfully"
    })
    
}

async function FoodParterRegister(req,res) {

    const { business_name, email, password, phone_number, address, contact_person_name} = req.body;

    const IsfoodparterAlreadyExit = await FoodPartnermodel.findOne({  
         email
    })

    if(IsfoodparterAlreadyExit){
        return res.status(400).json({
            message: "foodpartner is already exist"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodparter = await FoodPartnermodel.create({
        business_name,
        contact_person_name,
        email,
        password: hashedPassword,
        phone_number,
        address,
    });

    const token = jwt.sign({
        id: foodparter._id,   
    },process.env.JWT_SECRET)

    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
    });

    return res.status(201).json({
        message:"Foodpartner Register Successfully",
        user:{
            id : foodparter._id,
            email: foodparter.email,
            name : foodparter.name,
            phone : foodparter.phone,
            address : foodparter.address,
            contactName : foodparter.contactName
        }
    })
    
}

// async function FoodpartnerLogin(req,res) {
//     const { email, password} = req.body;

//     const foodparter = await FoodPartnermodel.findOne({
//         email
//     })

//     if(!foodparter){
//         return res.status(404).json({
//             message : "Invaild Email And Password"
//         })
//     }

//     const ispassword = await bcrypt.compare(password, foodparter.password)

//         if(!ispassword){
//          return res.status(404).json({
//             message : "Invaild Email And Password"
//         })
//     }

//     const token = jwt.sign({
//         id: foodparter._id,
//     },process.env.JWT_SECRET)

//     res.cookie("token",token)

//     res.status(200).json({
//         message:"FoodPartner  Login Succesfully",
//         foodparter:{
//             id : foodparter._id,
//             name : foodparter.business_name,
//             email : foodparter.email
//         }
//     })
  
// }
async function FoodpartnerLogin(req, res) {
  try {
    const { email, password } = req.body;

    const foodparter = await FoodPartnermodel.findOne({ email });

    if (!foodparter) {
      return res.status(401).json({
        message: "Invalid Email Or Password",
      });
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      foodparter.password
    );

    if (!isPasswordMatch) {
      return res.status(401).json({
        message: "Invalid Email Or Password",
      });
    }

    const token = jwt.sign(
      { id: foodparter._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
    });

    return res.status(200).json({
      message: "Food Partner Login Successfully",
      foodparter: {
        id: foodparter._id,
        business_name: foodparter.business_name,
        email: foodparter.email,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
}


async function LogoutFoodPartner(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"Foodpartner Logout successfully"
    })
    
}


module.exports = {
    registerUser,
    LoginUser,
    LogoutUser,
    FoodParterRegister,
    FoodpartnerLogin,
    LogoutFoodPartner
}