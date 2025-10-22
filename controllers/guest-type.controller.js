const GuestType = require('../models/guest-type.model');

const postGuestType = async (req, res) => {
    try {
        const { guest_type_name } = req.body;

        // Validate required fields
        if (!guest_type_name || typeof guest_type_name !== 'string' || guest_type_name.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Invalid guest type name'
            });
        }

        const guestType = new GuestType({ guest_type_name });
        await guestType.save();

        res.status(201).json({
            success: true,
            message: 'Guest type created successfully',
            data: guestType
        });
    } catch (error) {
        console.error('Error creating guest type:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while creating guest type',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}
const getGuestTypes = async (req, res) => {
    try {
        const guestTypes = await GuestType.find({ deleted_at: null }).select('guest_type_name createdAt updatedAt');
        res.status(200).json({
            success: true,
            message: 'Guest types retrieved successfully',
            data: guestTypes
        });
    } catch (error) {
        console.error('Error fetching guest types:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching guest types',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}
const getGuestTypeById = async (req, res) => {
    try {
        const { id } = req.params;
        const guestType = await GuestType.findOne({ _id: id, deleted_at: null }).select('guest_type_name createdAt updatedAt');
        if (!guestType) {
            return res.status(404).json({
                success: false,
                message: 'Guest type not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Guest type retrieved successfully',
            data: guestType
        });
    } catch (error) {
        console.error('Error fetching guest type by ID:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching guest type by ID',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}
const updateGuestType = async (req, res) => {
    try {
        const { id } = req.params;
        const { guest_type_name } = req.body;

        // Validate required fields
        if (!guest_type_name || typeof guest_type_name !== 'string' || guest_type_name.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Invalid guest type name'
            });
        }

        const updatedGuestType = await GuestType.findByIdAndUpdate(id, { guest_type_name }, { new: true });
        if (!updatedGuestType) {
            return res.status(404).json({
                success: false,
                message: 'Guest type not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Guest type updated successfully',
            data: updatedGuestType
        });
    } catch (error) {
        console.error('Error updating guest type:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while updating guest type',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

const deleteGuestType = async (req, res) => {
    try {
        const { id } = req.params;
        const guestType = await GuestType.findByIdAndUpdate
            (id, { deleted_at: new Date() }, { new: true });
        if (!guestType) {
            return res.status(404).json({
                success: false,
                message: 'Guest type not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Guest type deleted successfully',
            data: guestType
        });
    } catch (error) {
        console.error('Error deleting guest type:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while deleting guest type',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

module.exports = {
    postGuestType,      // ✅ ini sesuai dengan function di atas
    getGuestTypes,
    getGuestTypeById,
    updateGuestType,
    deleteGuestType
};
