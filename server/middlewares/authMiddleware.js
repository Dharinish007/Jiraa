const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * Protect Middleware — JWT Verification
 *
 * Extracts token from "Authorization: Bearer <token>" header,
 * verifies it, and attaches the decoded user to req.user.
 */
const protect = async (req, res, next) => {
    let token;

    // Check for Bearer token in Authorization header
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        res.status(401);
        return next(new Error("Not authorized — no token provided"));
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user to request (exclude password)
        req.user = await User.findById(decoded.id).select("-password");

        if (!req.user) {
            res.status(401);
            return next(new Error("Not authorized — user not found"));
        }

        next();
    } catch (error) {
        res.status(401);
        return next(new Error("Not authorized — token invalid or expired"));
    }
};

/**
 * Authorize Middleware — Role-Based Guard
 *
 * Usage: authorize('admin', 'manager')
 * Checks if the authenticated user's role is in the allowed list.
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            res.status(401);
            return next(new Error("Not authorized"));
        }

        if (!roles.includes(req.user.role)) {
            res.status(403);
            return next(
                new Error(
                    `Role '${req.user.role}' is not authorized to access this route`
                )
            );
        }

        next();
    };
};

module.exports = { protect, authorize };
