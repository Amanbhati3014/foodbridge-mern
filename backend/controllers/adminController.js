const User =
require("../models/User");

const Donation =
require("../models/Donation");



// DASHBOARD

const getDashboard =
async (req,res)=>{

try{

const users =

await User.countDocuments();


const donations =

await Donation.countDocuments();


const available =

await Donation.countDocuments({

status:"available"

});


const accepted =

await Donation.countDocuments({

status:"accepted"

});


res.status(200).json({

users,

donations,

available,

accepted

});

}

catch(err){

res.status(500).json({

message:

err.message

});

}

};



// GET USERS

const getUsers =
async(req,res)=>{

try{

const users =

await User
.find()

.select("-password");

res.status(200).json({

count:

users.length,

users

});

}

catch(err){

res.status(500).json({

message:

err.message

});

}

};



// DELETE USER

const deleteUser =
async(req,res)=>{

try{

const user =

await User.findByIdAndDelete(

req.params.id

);


if(!user){

return res
.status(404)
.json({

message:

"User not found"

});

}


res.status(200).json({

message:

"User Deleted"

});

}

catch(err){

res.status(500).json({

message:

err.message

});

}

};



// GET ALL DONATIONS

const getAllDonations =
async(req,res)=>{

try{

const donations =

await Donation

.find()

.populate(

"donor",

"name email"

)

.populate(

"receiver",

"name email"

)

.sort({

createdAt:-1

});


res.status(200).json({

count:

donations.length,

donations

});

}

catch(err){

res.status(500).json({

message:

err.message

});

}

};



// DELETE DONATION

const deleteDonation =
async(req,res)=>{

try{

const donation =

await Donation.findByIdAndDelete(

req.params.id

);


if(!donation){

return res
.status(404)
.json({

message:

"Donation not found"

});

}


res.status(200).json({

message:

"Donation Deleted"

});

}

catch(err){

res.status(500).json({

message:

err.message

});

}

};




module.exports={

getDashboard,

getUsers,

deleteUser,

getAllDonations,

deleteDonation

};