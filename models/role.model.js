const mongoose = require('mongoose');
const { Schema } = mongoose;
const roleSchema = new Schema({
        role_name: {
                type: String,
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
const Role = mongoose.model('Role', roleSchema);

module.exports = Role; 
    