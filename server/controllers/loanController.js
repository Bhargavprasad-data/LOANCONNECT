const LoanApplication = require('../models/LoanApplication');
const nodemailer = require('nodemailer');

exports.applyForLoan = async (req, res) => {
    try {
        const { bankId, loanAmount, emi, docsUrl } = req.body;
        const userId = req.user._id;

        const application = await LoanApplication.create({
            userId,
            bankId,
            loanAmount,
            emi,
            docsUrl
        });

        // Mock notify admin
        console.log(`Email notification: New Loan application stored for User ${userId}`);

        res.status(201).json({ success: true, data: application });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getUserApplications = async (req, res) => {
    try {
        const applications = await LoanApplication.find({ userId: req.user._id }).populate('bankId');
        res.json({ success: true, data: applications });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
