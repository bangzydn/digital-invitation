const Guest = require('../models/guest.model.js');

// Create a new guest
const postGuest = async (req, res) => {
    try {
        const { guest_name, email, phone, guest_type } = req.body;

        // Validate required fields
        if (!guest_name || !email || !phone || !guest_type) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const newGuest = new Guest({
            guest_name,
            email,
            phone,
            guest_type
        });

        await newGuest.save();

        res.status(201).json({
            success: true,
            message: 'Guest created successfully',
            data: newGuest
        });
    } catch (error) {
        console.error('Error creating guest:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while creating guest',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// Get all guests
const getGuests = async (req, res) => {
    try {
        const guests = await Guest.find({ deleted_at: null })
            .select('guest_name email phone guest_type createdAt updatedAt')
            .populate('guest_type', 'guest_type_name');

        res.status(200).json({
            success: true,
            message: 'Guests retrieved successfully',
            data: guests
        });
    } catch (error) {
        console.error('Error fetching guests:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching guests',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// Get a single guest by ID
const getGuestById = async (req, res) => {
    try {
        const { id } = req.params;
        const guest = await Guest.findOne({ _id: id, deleted_at: null })
            .select('guest_name email phone guest_type createdAt updatedAt')
            .populate('guest_type', 'guest_type_name');

        if (!guest) {
            return res.status(404).json({
                success: false,
                message: 'Guest not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Guest retrieved successfully',
            data: guest
        });
    } catch (error) {
        console.error('Error fetching guest by ID:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching guest by ID',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// Update a guest by ID
const updateGuest = async (req, res) => {
    try {
        const { id } = req.params;
        const { guest_name, email, phone, guest_type } = req.body;

        // Validate required fields
        if (!guest_name || !email || !phone || !guest_type) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const updatedGuest = await Guest.findOneAndUpdate(
            { _id: id, deleted_at: null },   // ✅ hanya update kalau belum dihapus
            { guest_name, email, phone, guest_type },
            { new: true }
        ).populate('guest_type', 'guest_type_name');

        if (!updatedGuest) {
            return res.status(404).json({
                success: false,
                message: 'Guest not found or already deleted'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Guest updated successfully',
            data: updatedGuest
        });
    } catch (error) {
        console.error('Error updating guest:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while updating guest',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// Soft delete a guest by ID
const deleteGuest = async (req, res) => {
    try {
        const { id } = req.params;
        const guest = await Guest.findOneAndUpdate(
            { _id: id, deleted_at: null },   // ✅ hanya delete kalau belum dihapus
            { deleted_at: new Date() },
            { new: true }
        );

        if (!guest) {
            return res.status(404).json({
                success: false,
                message: 'Guest not found or already deleted'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Guest deleted successfully',
            data: guest
        });
    } catch (error) {
        console.error('Error deleting guest:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while deleting guest',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

module.exports = {
    postGuest,
    getGuests,
    getGuestById,
    updateGuest,
    deleteGuest
};
