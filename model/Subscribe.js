const mongoose = require('mongoose')

const subscribeSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
        trim:true
    }
},{timestamps:true})

module.exports = mongoose.model('Subscribe', subscribeSchema)