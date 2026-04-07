const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    age: {
        type: Number
    },
    employmentType: {
        type: String,
        enum: ['Salaried', 'Self-employed']
    },
    monthlyIncome: {
        type: Number
    },
    cibilScore: {
        type: Number
    },
    existingLoans: [{
        amount: Number,
        emi: Number
    }],
    city: {
        type: String
    },
    verified: {
        type: Boolean,
        default: false
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    applications: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'LoanApplication'
    }]
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);
module.exports = User;
