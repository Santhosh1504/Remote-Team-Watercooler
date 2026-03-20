const User = require('../models/User');

exports.getRandomMatch = async (req, res) => {
  try {
    const currentUserId = req.user.id;

 
    const users = await User.find({ _id: { $ne: currentUserId } });

    if (!users || users.length === 0) {
      return res.status(200).json({ 
        success: false, 
        message: "No other teammates found. Test with another account in Incognito!" 
      });
    }

    const randomIndex = Math.floor(Math.random() * users.length);
    const matchedUser = users[randomIndex];

    res.status(200).json({
      success: true,
      name: matchedUser.name,
      role: matchedUser.role || "Team Member"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};