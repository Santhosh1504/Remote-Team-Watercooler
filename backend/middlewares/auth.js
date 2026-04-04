const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    // 1. Get header and check format
    const authHeader = req.header('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ 
            success: false, 
            message: 'Access Denied: No token provided or wrong format' 
        });
    }

    // 2. Extract token
    const token = authHeader.split(' ')[1];

    try {
        // 3. Verify token using your secret
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        /* 4. Attach decoded payload to req.user.
           If your login/register logic used: jwt.sign({ id: user._id }, ...)
           Then req.user.id will be available in the controller.
        */
        req.user = decoded; 
        
        // Debugging: Check your VS Code terminal to see the ID
        console.log("--------------------------------");
        console.log("Middleware Decoded User Payload:", req.user); 
        console.log("--------------------------------");

        next();
    } catch (err) {
        console.error("Token Verification Error:", err.message);
        res.status(401).json({ 
            success: false, 
            message: 'Invalid or Expired Token' 
        });
    }
};

module.exports = auth;