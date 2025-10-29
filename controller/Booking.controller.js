import Booking from "../models/Booking.models.js";
import Bus from "../models/Bus.model.js";
import User from "../models/User.model.js";

export const busBook = async (req, res) => {
  try {
    const { busId, amount, status } = req.body;
    const userId = req.user.id;

    const findBus = await Bus.findById(busId);
    if (!findBus) {
      return res.status(404).json({ message: "Bus ID not available" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.walletBalance < amount) {
      return res
        .status(400)
        .json({ message: "Insufficient wallet balance to book this bus" });
    }

    user.walletBalance -= amount;
    await user.save();

    const bookedBus = await Booking.create({
      userId,
      busId,
      amount,
      status: status || "Confirmed", 
    });

    res.json({
      message: "Bus booked successfully and amount deducted from wallet",
      bookedBus,
      updatedBalance: user.walletBalance,
    });
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const userBus = async (req, res) => {
    try {
        const findBookedBus = await Booking.find({ userId: req.user.id })
            .populate("busId", "name from to fare")
            .sort({ createdAt: -1 });

        res.json({
            message: "Your Bookings",
            findBookedBus,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching booking history" });
    }
};