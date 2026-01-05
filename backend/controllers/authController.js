const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const generateToken = (userid) => {
    return jwt.sign({ id:userid }, process.env.JWT_SECRET,{ expiresIn:process.env.JWT_EXPIRES });
}

const registerUser = async(req,res) => {
    try{
        const { username,email,password } = req.body;
        if(!username || !email || !password){
            return res.status(400).json({message:"All Fields are required"});
        }
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.status(400).json({message:"User Already Exists"});
        }

        const user = new User({ username, email, password });
        await user.save();
        res.status(201).json({message:"user created successfully"});
    }
    catch(error){
        console.log(error.message);
        res.status(500).json({ message:"Internal Error Found" });
    }
}

const loginUser = async(req,res) => {
    try{
        const { email, password } = req.body;
        if(!email || !password){
            return res.status(400).json({message:"All Fields are Required"});
        }
        const user = await User.findOne({ email });
        if(!user){
            return res.status(400).json({ message:"Invalid Credentials" });
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = generateToken(user._id);
        res.status(200).json({message:"User Logged in Successfully", token });
    }
    catch(error){
        console.log(error.message);
        res.status(500).json({ message:"Internal error Found" });
    }
}

module.exports = { registerUser, loginUser };