const mongoose = require('mongoose');
const { Schema } = mongoose;
const eventDetailSchema = new Schema({
    event_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    host: {
        type: String,
        ref: 'User',
        required: true
    },
    event_title_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'EventTitle',
        required: true
    },
    event_date: {
        type: Date,
        required: true
    },
    place: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const EventDetail = mongoose.model('EventDetail', eventDetailSchema);
module.exports = EventDetail;