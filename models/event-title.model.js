const mongoose = require('mongoose');
const { Schema } = mongoose;
const eventTitleSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    id_event_category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'EventCategory',
        required: true
    }
    }, {
    timestamps: true
});
const EventTitle = mongoose.model('EventTitle', eventTitleSchema);
module.exports = EventTitle;