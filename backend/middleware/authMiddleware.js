const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
    try{
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if(!token){
            return res.status(401).json({message:"No token, authorization denied"});
        }

        const decoded = jwt.verify
        (token, 
        process.env.JWT_SECRET);

        req.user = {
            id: decoded.userId,
            userId: decoded.userId,
            role: decoded.role
        };

        next();

    }
    catch(err){
        res.status(401).json({message:"Unauthorized"});
        console.log("Unauthorized");
    }
};

module.exports = auth;
