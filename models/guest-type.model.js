const mongoose = require('mongoose');
const { Schema } = mongoose;

const guestTypeSchema = new Schema({
    guest_type_name: {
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

const GuestType = mongoose.model('GuestType', guestTypeSchema);
module.exports = GuestType;
