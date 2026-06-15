const User = require("../models/User");
const generateToken = require("../utils/generateToken");

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        // Validate required fields
        if (!name || !email || !password) {
            res.status(400);
            return next(new Error("Please provide name, email, and password"));
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            res.status(400);
            return next(new Error("A user with this email already exists"));
        }

        // Create user (password is auto-hashed by pre-save hook)
        const user = await User.create({
            name,
            email,
            password,
            role: role || "member",
        });

        // Generate JWT and return user data
        const token = generateToken(user);

        res.status(201).json({
            success: true,
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatar: user.avatar,
                createdAt: user.createdAt,
            },
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate required fields
        if (!email || !password) {
            res.status(400);
            return next(new Error("Please provide email and password"));
        }

        // Find user by email and explicitly select password field
        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            res.status(401);
            return next(new Error("Invalid email or password"));
        }

        // Compare passwords
        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            res.status(401);
            return next(new Error("Invalid email or password"));
        }

        // Generate JWT and return user data
        const token = generateToken(user);

        res.status(200).json({
            success: true,
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatar: user.avatar,
                createdAt: user.createdAt,
            },
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get current logged-in user
 * @route   GET /api/auth/me
 * @access  Protected
 */
const getMe = async (req, res, next) => {
    try {
        // req.user is already set by protect middleware
        const user = await User.findById(req.user._id);

        if (!user) {
            res.status(404);
            return next(new Error("User not found"));
        }

        res.status(200).json({
            success: true,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatar: user.avatar,
                createdAt: user.createdAt,
            },
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { register, login, getMe };
