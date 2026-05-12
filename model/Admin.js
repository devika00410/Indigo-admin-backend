const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    passwordHash: {
        type: String,
        required: true
    }
}, { timestamps: true })

// Hash password before saving
adminSchema.pre('save', async function (next) {
    if (!this.isModified('passwordHash'))
         return next()
        
    this.passwordHash = await bcrypt.hash(this.passwordHash, 10)
    next()
})

// Compare password on login
adminSchema.methods.matchPassword = async function (password) {
    return await bcrypt.compare(password, this.passwordHash)
}

module.exports = mongoose.model('Admin', adminSchema)