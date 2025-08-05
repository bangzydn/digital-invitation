const User = require('../models/user.model.js');
const bcrypt = require('bcrypt');
const { body, validationResult } = require('express-validator');

// Validation middleware
const validateUser = [
    body('username')
        .trim()
        .isLength({ min: 3, max: 30 })
        .withMessage('Username must be between 3-30 characters')
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username can only contain letters, numbers, and underscores'),
    
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please provide a valid email'),
    
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage('Password must contain at least one lowercase, one uppercase, and one number'),
    
    body('role_id')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Role ID must be a positive integer')
];

const postUser = async (req, res) => {
    try {
        // Check if req.body exists and is not empty
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Request body is missing or empty. Make sure to send JSON data and check if body-parser middleware is configured.'
            });
        }

        // Destructure with default values to prevent undefined errors
        const { 
            username = null, 
            email = null, 
            password = null, 
            role_id = null 
        } = req.body;

        // Validate required fields
        const requiredFields = { username, email, password };
        const missingFields = Object.entries(requiredFields)
            .filter(([key, value]) => !value)
            .map(([key]) => key);

        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields',
                missingFields: missingFields
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        // Validate password strength (minimum 6 characters)
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 6 characters long'
            });
        }

        // Hash password with salt rounds
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user data object with hashed password
        const userData = {
            username,
            email,
            password: hashedPassword,
            role_id: role_id 
        };

        // Create user with processed data
        const user = await User.create(userData);

        // Remove password from response
        const userResponse = user.toObject();
        delete userResponse.password;

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: userResponse
        });

    } catch (error) {
        console.error('Error creating user:', error);

        // Handle MongoDB duplicate key error
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern)[0];
            return res.status(409).json({
                success: false,
                message: `${field} already exists`
            });
        }

        // Handle Mongoose validation errors
        if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(err => ({
                field: err.path,
                message: err.message
            }));
            
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validationErrors
            });
        }

        // Handle bcrypt errors
        if (error.message && error.message.includes('bcrypt')) {
            return res.status(500).json({
                success: false,
                message: 'Error processing password'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Internal server error while creating user',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}



const getUser = async (req, res) => {
    try {
        // Add pagination and limit to prevent performance issues with large datasets
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Get users with pagination
        const users = await User.find({deleted_at: { $exists: false }})
            .select('username email role_id createdAt updatedAt') // Only select needed fields
            .limit(limit)
            .skip(skip)
            .sort({ createdAt: -1 }); // Sort by newest first

        // Get total count for pagination info
        const totalUsers = await User.countDocuments({});
        const totalPages = Math.ceil(totalUsers / limit);

        res.status(200).json({
            success: true,
            data: users.map(user => ({
                id: user._id,
                username: user.username,
                email: user.email,
                role_id: user.role_id,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            })),
            pagination: {
                currentPage: page,
                totalPages,
                totalUsers,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            }
        });
    }
    catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching users',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id).select('username email role_id createdAt updatedAt');
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        res.status(200).json({
            success: true,
            data: {
                id: user._id,
                username: user.username,
                email: user.email,
                role_id: user.role_id,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        });
    } catch (error) {
        console.error('Error fetching user by ID:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching user by ID',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, email, password, role_id } = req.body;

        // Validate required fields
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username, email, and password are required'
            });
        }

        // Hash new password if provided
        const hashedPassword = await bcrypt.hash(password, 12);

        // Update user data
        const updatedUser = await User.findByIdAndUpdate(id, {
            username,
            email,
            password: hashedPassword,
            role_id
        }, { new: true });

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: updatedUser
        });
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while updating user',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedUser = await User.findByIdAndUpdate(id);

        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Optionally, you can also set a deleted_at field instead of actually deleting
        deletedUser.deleted_at = new Date();
        await deletedUser.save();

        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while deleting user',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}
module.exports = { postUser, validateUser, getUser, getUserById , updateUser, deleteUser };
