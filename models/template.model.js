const mongoose = require('mongoose');
const { Schema } = mongoose;

const templateSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    image: {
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

const Template = mongoose.model('Template', templateSchema);
module.exports = Template;
