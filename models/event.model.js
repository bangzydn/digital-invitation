const mongoose = require('mongoose');
const { Schema } = mongoose;
const eventSchema = new Schema({
    event_name: {
         type: String,
        required: true
    },
    event_category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'EventCategory',
        required: true
    },
    description: {
        type: String,
        required: true
    },
      host: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    event_date: {
        type: Date,
        required: true
    },
    place: {
        type: String,
        required: true
    },
    qr_rsvp: {
         type: String,
        required: true
    },
     deleted_at: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

const Event = mongoose.model('Event', eventSchema);

module.exports = Event; 