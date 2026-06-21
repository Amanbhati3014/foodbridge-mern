const mongoose =
require("mongoose");

const connectDB =
async()=>{

try{

await mongoose.connect(

process.env.MONGO_URI

);

console.log(
"Mongo Connected"
);

}

catch(err){

console.log(
err.message
);

process.exit();

}

};

module.exports=
connectDB;
