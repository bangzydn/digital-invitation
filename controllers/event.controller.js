const Event = require('../models/event.model.js');

const postEvent = async (req, res) => {
    // Validate request body
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Request body is missing or empty. Make sure to send JSON data and check if body-parser middleware is configured.'
        });
    }
    // Destructure with default values to prevent undefined errors
    const { 
        event_id = null, 
        host = null, 
        event_title_id = null, 
        event_date = null, 
        place = null 
    } = req.body;
    // Validate required fields
    const requiredFields = { event_id, host, event_title_id, event_date, place };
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
    // Validate event date format
    if (isNaN(new Date(event_date).getTime())) {
        return res.status(400).json({
            success: false,
            message: 'Invalid event date format'
        });
    }

    try {
        const event = new Event(req.body);
        await event.save();
        res.status(201).json({
            success: true,
            message: 'Event created successfully',
            data: event
        });
    }
    catch (error) {
        console.error('Error creating event:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while creating event',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};


module.exports = { postEvent };