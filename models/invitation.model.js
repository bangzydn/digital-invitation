const mongoose = require('mongoose');
const { Schema } = mongoose;

const invitationSchema = new Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    guest: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    email: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'declined'],
        default: 'pending'
    },
    deleted_at: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

const Invitation = mongoose.model('Invitation', invitationSchema);
module.exports = Invitation;
