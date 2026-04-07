const mongoose = require('mongoose');

const bankSchema = new mongoose.Schema({
    bankName: {
        type: String,
        required: true
    },
    loanType: {
        type: String,
        required: true
    },
    minCibil: {
        type: Number,
        required: true
    },
    minIncome: {
        type: Number,
        required: true
    },
    maxLoanAmount: {
        type: Number,
        required: true
    },
    interestRate: {
        type: Number,
        required: true
    },
    processingFee: {
        type: Number,
        required: true
    },
    tenureMonths: {
        type: Number,
        required: true
    },
    cityBonus: [{
        type: String
    }]
}, {
    timestamps: true
});

const Bank = mongoose.model('Bank', bankSchema);
module.exports = Bank;
