const Donation = require("../models/Donation");

// CREATE DONATION
const createDonation = async (req, res) => {
  try {
    const donation = await Donation.create({
      foodName: req.body.foodName,
      quantity: Number(req.body.quantity),
      description: req.body.description,
      location: req.body.location,
      expiryTime: req.body.expiryTime,
      image: req.file ? `/uploads/${req.file.filename}` : "",
      donor: req.user?.userId
    });

    res.status(201).json({
      message: "Donation Created",
      donation
    });
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// GET DONATIONS + FILTERS
const getDonations = async (req, res) => {
  try {
    const { search, status, minQty } = req.query;
    const filter = {};

    if (search) {
      filter.foodName = { $regex: search, $options: "i" };
    }

    if (status) {
      filter.status = status;
    }

    if (minQty) {
      filter.quantity = { $gte: Number(minQty) };
    }

    const donations = await Donation.find(filter)
      .populate("donor", "name email")
      .populate("receiver", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: donations.length,
      donations
    });
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// ACCEPT DONATION
const acceptDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found"
      });
    }

    if (donation.donor.toString() === req.user.id) {
      return res.status(400).json({
        message: "You cannot accept your own donation"
      });
    }

    if (donation.status !== "available") {
      return res.status(400).json({
        message: "Already accepted"
      });
    }

    donation.status = "accepted";
    donation.receiver = req.user.id;

    await donation.save();

    res.status(200).json({
      message: "Donation Accepted",
      donation
    });
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// UPDATE DONATION
const updateDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found"
      });
    }

    const isOwner = donation.donor?.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You are not allowed to update this donation"
      });
    }

    donation.foodName = req.body.foodName ?? donation.foodName;
    donation.quantity = req.body.quantity ? Number(req.body.quantity) : donation.quantity;
    donation.description = req.body.description ?? donation.description;
    donation.location = req.body.location ?? donation.location;
    donation.expiryTime = req.body.expiryTime ?? donation.expiryTime;

    if (req.file) {
      donation.image = `/uploads/${req.file.filename}`;
    }

    await donation.save();

    const populatedDonation = await Donation.findById(donation._id)
      .populate("donor", "name email")
      .populate("receiver", "name email");

    res.status(200).json({
      message: "Donation Updated",
      donation: populatedDonation
    });
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// MY DONATIONS
const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({
      donor: req.user.id
    })
      .populate("receiver", "name email")
      .sort({ createdAt: -1 });

    res.json(donations);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// RECEIVED DONATIONS
const getReceivedDonations = async (req, res) => {
  try {
    const donations = await Donation.find({
      receiver: req.user.id
    })
      .populate("donor", "name email")
      .sort({ createdAt: -1 });

    res.json(donations);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

module.exports = {
  createDonation,
  getDonations,
  acceptDonation,
  updateDonation,
  getMyDonations,
  getReceivedDonations
};
