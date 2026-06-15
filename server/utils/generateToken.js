const jwt = require("jsonwebtoken");

/**
 * Generate a JWT for the given user.
 * Payload contains user ID and role — never put sensitive data (password, email) in JWT.
 *
 * @param {Object} user - Mongoose user document
 * @returns {string} Signed JWT string
 */
const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || "7d" }
    );
};

module.exports = generateToken;
