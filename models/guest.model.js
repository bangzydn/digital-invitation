const mongoose = require('mongoose');
const { Schema } = mongoose;
const guestSchema = new Schema({
    guest_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    guest_type: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'GuestType',
        required: true
    },
    deleted_at: {
        type: Date,
        default: null
    }
 },       
    {
       timestamps: true
    }   
);

const Guest = mongoose.model('Guest', guestSchema);
module.exports = Guest;
