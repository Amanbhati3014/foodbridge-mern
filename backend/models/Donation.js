const mongoose =
require("mongoose");

const donationSchema =
new mongoose.Schema(

{

foodName:{

type:String,

required:true,

trim:true

},

quantity:{

type:Number,

required:true,

min:1

},

description:{

type:String,

required:true,

trim:true

},

location:{

type:String,

required:true,

trim:true

},

expiryTime:{

type:String,

required:true

},

image:{

type:String,

default:""

},

status:{

type:String,

enum:[

"available",

"accepted",

"picked",

"delivered"

],

default:

"available"

},

donor:{

type:

mongoose
.Schema
.Types
.ObjectId,

ref:

"User",

required:true

},

receiver:{

type:

mongoose
.Schema
.Types
.ObjectId,

ref:

"User",

default:null

}

},

{

timestamps:true

}

);

module.exports=

mongoose.model(

"Donation",

donationSchema

);
