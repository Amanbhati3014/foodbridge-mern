const User = require('../models/User');
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken');

// Register a new user
exports.register = async (req, res) => {
    try{
        const name = (req.body.name || "").trim();
        const email = (req.body.email || "").trim().toLowerCase();
        const password = req.body.password || "";
        const role = ["donor", "receiver", "admin"].includes(req.body.role) ? req.body.role : "donor";

        if (!name || !email || !password) {
            return res.status(400).json({message:"Name, email, and password are required"});
        }

        const exist = await User.findOne({email});
        if(exist){
            return res.status(400).json({message:"User already exists"});
        }

        // Hash the password before saving
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({name, email, password: hashedPassword, role});  

        res.status(201).json({message:"User registered successfully", user});
        console.log("User registered successfully");


    }
    catch(err){
        res.status(500).json({message:err.message});
        console.log(err.message);
    }
};


//login user
exports.login = async (req, res) => {
    try{
        const email = (req.body.email || "").trim().toLowerCase();
        const password = req.body.password || "";
         // Check if user exists
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Invalid credentials"});
        }

        // Check if password is correct
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid credentials"});

        }

        // Generate JWT token
        const token =jwt.sign({
            userId: user._id,
            role: user.role
        }, 
        process.env.JWT_SECRET, 
        {expiresIn: '7d'}

        );

        res.status(200).json({message:"Login successful", user, token});
        console.log("Login successful");
    }
    catch(err){
        res.status(500).json({message:err.message});
        console.log(err.message);
    }
};
