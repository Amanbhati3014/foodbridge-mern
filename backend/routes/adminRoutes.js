const express=
require("express");

const router=
express.Router();

const auth=
require("../middleware/authMiddleware");

const admin=
require("../middleware/adminMiddleware");

const {

getDashboard,

getUsers,

deleteUser,

getAllDonations,

deleteDonation

}

=

require(

"../controllers/adminController"

);



router.get(

"/dashboard",

auth,

admin,

getDashboard

);

router.get(

"/users",

auth,

admin,

getUsers

);

router.delete(

"/users/:id",

auth,

admin,

deleteUser

);

router.get(

"/donations",

auth,

admin,

getAllDonations

);

router.delete(

"/donations/:id",

auth,

admin,

deleteDonation

);



module.exports=

router;