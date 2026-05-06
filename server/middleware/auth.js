export const protect = async (req, res, next) => {
    let token = req.headers.authorization;
    
    if (!token) {
        return res.json({ success: false, message: "No token provided, authorization denied." });
    }
    
    // Handle "Bearer " prefix
    if (token.startsWith('Bearer ')) {
        token = token.slice(7);
    }
    
    try {
        const userId = jwt.verify(token, process.env.JWT_SECRET);
        if (!userId) {
            return res.json({ success: false, message: "Invalid token." });
        }
        req.user = await User.findById(userId).select('-password');
        next();
    } catch (error) {
        return res.json({ success: false, message: "No token provided, authorization denied." });
    }
}