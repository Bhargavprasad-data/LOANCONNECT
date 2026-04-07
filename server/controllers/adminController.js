const Bank = require('../models/Bank');
const LoanApplication = require('../models/LoanApplication');

exports.addBank = async (req, res) => {
    try {
        const bank = await Bank.create(req.body);
        res.status(201).json({ success: true, data: bank });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateBank = async (req, res) => {
    try {
        const bank = await Bank.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, data: bank });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteBank = async (req, res) => {
    try {
        await Bank.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Bank removed' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getApplications = async (req, res) => {
    try {
        const applications = await LoanApplication.find({}).populate('userId', 'name email').populate('bankId', 'bankName');
        res.json({ success: true, data: applications });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
