const mongoose = require('mongoose');
const { Schema } = mongoose;
const eventSchema = new Schema({
    id_title: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'EventTitle',
        required: true
    },
    description: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required
    },
    location: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});
const Event = mongoose.model('Event', eventSchema);
module.exports = Event; 