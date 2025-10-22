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
        event_name = null,
        event_category = null,
        description = null,
        host = null,
        event_date = null,
        place = null,
        qr_rsvp = null
    } = req.body;
    // Validate required fields
    const requiredFields = { event_name, event_category, description, host, event_date, place };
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
    // Validate event_date
    if (isNaN(Date.parse(event_date))) {
        return res.status(400).json({
            success: false,
            message: 'Invalid event_date format. Please use a valid date string.'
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
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while creating event',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

const getEvents = async (req, res) => {
    try {
        const events = await Event.find({ deleted_at: null }).select('event_name event_category description host event_date place createdAt updatedAt');
        res.status(200).json({
            success: true,
            message: 'Events retrieved successfully',
            data: events
        });
    }
    catch (error) {
        console.error('Error fetching events:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

const getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id)
      .select('event_name event_category description host event_date place qr_rsvp createdAt updatedAt deleted_at');

    // Pastikan event ada & belum dihapus
    if (!event || event.deleted_at !== null) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    console.error('Error fetching event by ID:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while fetching event by ID',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};


const updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const event = await Event.findByIdAndUpdate(id, updates, { new: true });
        if (!event || event.deleted_at) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Event updated successfully',
            data: event
        });
    } catch (error) {
        console.error('Error updating event:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while updating event',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findByIdAndUpdate(
      id,
      { deleted_at: new Date() },
      { new: true }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully',
      data: event
    });
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while deleting event',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = { 
  postEvent,
  getEvents,       // perbaikan nama, route kamu pakai getEvent → samain
  getEventById,
  updateEvent,
  deleteEvent
};