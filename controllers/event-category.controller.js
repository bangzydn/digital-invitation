const EventCategory = require('../models/event-category.model.js');

const postEventCategory = async (req, res) => {
    // Validate request body
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Request body is missing or empty. Make sure to send JSON data and check if body-parser middleware is configured.'
        });
    }

    // Destructure with default values to prevent undefined errors
    const { name = null } = req.body;

    // Validate required fields
    const requiredFields = { name };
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

    // Validate event category name
    if (typeof ecat_name !== 'string' || ecat_name.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Invalid event category name'
        });
    }

    try {
        const eventCategory = new EventCategory(req.body);
        await eventCategory.save();
        res.status(201).json({
            success: true,
            message: 'Event category created successfully',
            data: eventCategory
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while creating event category',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

const getEventCategories = async (req, res) => {
    try {
        const eventCategories = await EventCategory.find({ deleted_at: null }).select('name createdAt updatedAt');
        res.status(200).json({
            success: true,
            message: 'Event categories retrieved successfully',
            data: eventCategories.map(category => ({
                id: category._id,
                ecat_name: category.ecat_name,
                createdAt: category.createdAt,
                updatedAt: category.updatedAt
            }))
        });
    } catch (error) {
        console.error('Error fetching event categories:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching event categories',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}


const getEventCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const eventCategory = await EventCategory.findById(id).select('name createdAt updatedAt');
        if (!eventCategory) {
            return res.status(404).json({
                success: false,
                message: 'Event category not found'
            });
        }
        res.status(200).json({
            success: true,
            data: {
                id: eventCategory._id,
                ecat_name: eventCategory.ecat_name,
                createdAt: eventCategory.createdAt,
                updatedAt: eventCategory.updatedAt
            }
        });
    } catch (error) {
        console.error('Error fetching event category by ID:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching event category by ID',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

const updateEventCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: 'Name is required'
            });
        }

        const eventCategory = await EventCategory.findByIdAndUpdate(id, { ecat_name: ecat_name }, { new: true });

        if (!eventCategory) {
            return res.status(404).json({
                success: false,
                message: 'Event category not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Event category updated successfully',
            data: eventCategory
        });
    } catch (error) {
        console.error('Error updating event category:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while updating event category',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

const deleteEventCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedEventCategory = await EventCategory.findByIdAndUpdate(id, { deleted_at: new Date() }, { new: true });

        if (!deletedEventCategory) {
            return res.status(404).json({
                success: false,
                message: 'Event category not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Event category deleted successfully',
            data: deletedEventCategory
        });
    } catch (error) {
        console.error('Error deleting event category:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while deleting event category',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}



module.exports = { postEventCategory, getEventCategories, getEventCategoryById, updateEventCategory, deleteEventCategory };