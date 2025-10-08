const mongoose = require('mongoose');
const User = require('../models/User');
const Bus = require('../models/Bus');
const Booking = require('../models/Booking');


exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || user.password !== password)
      return res.status(400).json({ message: 'Invalid credentials' });

   
    return res.json({ token: 'dummy-jwt-token', userId: user._id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};


exports.getBuses = async (req, res) => {
  try {
    const buses = await Bus.find().lean();
    res.json(buses);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};


exports.getWallet = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).json({ message: 'Invalid userId' });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ balance: user.walletBalance });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};


exports.bookBus = async (req, res) => {
  try {
    const { userId, busId } = req.body;

    
    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).json({ message: 'Invalid userId' });

    const user = await User.findById(userId);
    if (!user) return res.status(400).json({ message: 'Invalid user' });

    const bus = await Bus.findOne({ busId });
    if (!bus) return res.status(400).json({ message: 'Invalid busId' });

    if (user.walletBalance < bus.fare)
      return res.status(400).json({ message: 'Insufficient balance' });

    // Deduct wallet
    user.walletBalance -= bus.fare;
    await user.save();

    // Save booking
    const booking = new Booking({
      userId: user._id,
      bookingId: 'BK' + Math.floor(Math.random() * 1000000),
      busId: bus.busId,
      busName: bus.name,
      amount: bus.fare,
      status: 'Success',
      createdAt: new Date(),
    });

    await booking.save();
    res.json({ message: 'Booked successfully', booking });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};

// Booking History
exports.getBookings = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).json({ message: 'Invalid userId' });

    const bookings = await Booking.find({ userId }).sort({ createdAt: -1 }).lean();
    res.json({ bookings });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};

