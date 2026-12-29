const User=require("../models/user")
const bcrypt=require("bcryptjs")
const jwt = require("jsonwebtoken")

const registerUser= async (req,res) =>{

try{
    const {name,email,password}=req.body;

    // Check if user already exists
    const existingUser=await User.findOne({email});
    
    if(existingUser){
        return res.status(400).json({message: "User already exists"});
    }

    // Hash the password

    const salt=await bcrypt.genSalt(10);
    const hashedPassword=await bcrypt.hash(password,salt);

    // Create a new user
    const user=await User.create({
        name,
        email,
        password:hashedPassword
    })

    res.status(201).json({
        message:"User registered Successfully",
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role
        }
    })

} catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
}


const loginUser=async(req,res)=>{
    try{

    const {email,password}=req.body;

    // Find the user by email
    const user=await User.findOne({email});

    if(!user){
        return res.status(400).json({
            message: "Invalid credentials"
        });
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({
            message:"Invalid credentials"
        })
    }

    // Generate JWT token
    const token=jwt.sign(
        {id:user._id,
        role:user.role
        },
        process.env.JWT_SECRET,
        {
        expiresIn:"7d"
    })

    res.status(200).json({
        message:"Login successful",
        token,
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role
        }
    })


    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"Server Error"
        })
}
}

const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      user
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

module.exports={
    registerUser,
    loginUser,
    getMyProfile
}