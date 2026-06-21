const express = require('express');
const router = express.Router();
const auth= require('../middleware/authMiddleware');
const admin= require('../middleware/adminMiddleware');
const upload = require('../middleware/uploadMiddleware');

const { createDonation,getDonations,acceptDonation,updateDonation,getMyDonations,getReceivedDonations } = require('../controllers/donationController');
// Donation routes
router.post("/donate",auth,upload.single("image"),createDonation);

router.post("/accept/:id", auth, acceptDonation);
router.patch("/donations/:id", auth, upload.single("image"), updateDonation);

router.get('/mydonations', auth, getMyDonations);
router.get('/alldonations', getDonations);

router.get('/received', auth, getReceivedDonations);




module.exports = router;
