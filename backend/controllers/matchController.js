const User = require('../models/User');
const mongoose = require('mongoose');

exports.getRandomMatch = async (req, res) => {
  try {
    // 1. Extract ID (Checks every common location in the JWT payload)
    const currentUserIdRaw = req.user?.id || req.user?._id || req.user?.user?.id;
    
    console.log("--------------------------------");
    console.log("Controller Received ID:", currentUserIdRaw);

    if (!currentUserIdRaw) {
      return res.status(401).json({ 
        success: false, 
        message: "Auth error: User ID missing from token. Please log out and log in again." 
      });
    }

    // 2. Convert to ObjectId for MongoDB Comparison
    const currentUserId = new mongoose.Types.ObjectId(currentUserIdRaw);

    // 3. The Match Logic
    const matchedUsers = await User.aggregate([
      // Stage 1: Exclude the Logged-in User
      { $match: { _id: { $ne: currentUserId } } },
      
      // Stage 2: Pick 1 random teammate
      { $sample: { size: 1 } },

      // Stage 3: Security - only send what is needed
      { $project: { name: 1, role: 1, _id: 0 } }
    ]);

    // 4. Response
    if (!matchedUsers || matchedUsers.length === 0) {
      return res.status(200).json({ 
        success: false, 
        message: "No other teammates found. Test with another account in Incognito!" 
      });
    }

    const matchedUser = matchedUsers[0];
    console.log("SUCCESS: Matched with", matchedUser.name);
    console.log("--------------------------------");

    res.status(200).json({
      success: true,
      name: matchedUser.name,
      role: matchedUser.role || "Team Member"
    });

  } catch (error) {
    console.error("MATCHING ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};