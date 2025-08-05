const mongoose = require('mongoose');
const { Schema } = mongoose;
const eventCategorySchema = new Schema({
    name: {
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

const EventCategory = mongoose.model('EventCategory', eventCategorySchema);
module.exports = EventCategory;