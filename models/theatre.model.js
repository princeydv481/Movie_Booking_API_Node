const mongoose = require('mongoose');

/**
 * Defines theatre schema of the theatre resource to be stored in the DB
 */

const theatreSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minLength: 5
    },
    description: String,

    city:{
        type: String,
        required: true
    },

    pincode:{
        type: Number,
        required: true
    },
    address: String,
/**
 *     
    movie:{
        type: [mongoose.Schema.Type.ObjectId],
        ref: 'Movie'
    }
 */
}, {timestamps:true});

const Theatre = mongoose.model('Theatre', theatreSchema);

module.exports = Theatre;