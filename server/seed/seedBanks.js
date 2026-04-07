const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Bank = require('../models/Bank');

dotenv.config({ path: '../.env' });

const seedBanks = [
    { bankName: "SBI", loanType: "Personal", minCibil: 700, minIncome: 25000, maxLoanAmount: 2000000, interestRate: 10.5, processingFee: 1, tenureMonths: 60, cityBonus: ["Delhi", "Mumbai"] },
    { bankName: "ICICI", loanType: "Personal", minCibil: 750, minIncome: 30000, maxLoanAmount: 5000000, interestRate: 11.25, processingFee: 0.99, tenureMonths: 60 },
    { bankName: "HDFC", loanType: "Home", minCibil: 720, minIncome: 50000, maxLoanAmount: 10000000, interestRate: 8.75, processingFee: 0.5, tenureMonths: 240 },
    { bankName: "Axis", loanType: "Education", minCibil: 680, minIncome: 20000, maxLoanAmount: 750000, interestRate: 12.0, processingFee: 1.5, tenureMonths: 84 },
    { bankName: "Kotak", loanType: "Personal", minCibil: 710, minIncome: 35000, maxLoanAmount: 3000000, interestRate: 10.99, processingFee: 1.2, tenureMonths: 60 },
    { bankName: "PNB", loanType: "Home", minCibil: 650, minIncome: 25000, maxLoanAmount: 5000000, interestRate: 8.5, processingFee: 0.5, tenureMonths: 240 },
    { bankName: "Bank of Baroda", loanType: "Auto", minCibil: 700, minIncome: 40000, maxLoanAmount: 1500000, interestRate: 9.0, processingFee: 1.0, tenureMonths: 84 },
    { bankName: "Canara Bank", loanType: "Education", minCibil: 680, minIncome: 15000, maxLoanAmount: 1000000, interestRate: 11.5, processingFee: 0, tenureMonths: 120 },
    { bankName: "IDFC First", loanType: "Personal", minCibil: 750, minIncome: 50000, maxLoanAmount: 4000000, interestRate: 10.49, processingFee: 2.0, tenureMonths: 72 },
    { bankName: "IndusInd", loanType: "Personal", minCibil: 730, minIncome: 45000, maxLoanAmount: 2500000, interestRate: 11.0, processingFee: 1.5, tenureMonths: 60 },
    { bankName: "Yes Bank", loanType: "Business", minCibil: 740, minIncome: 100000, maxLoanAmount: 10000000, interestRate: 14.0, processingFee: 2.0, tenureMonths: 60 },
    { bankName: "Federal Bank", loanType: "Home", minCibil: 720, minIncome: 30000, maxLoanAmount: 8000000, interestRate: 8.8, processingFee: 0.5, tenureMonths: 240 },
    { bankName: "Union Bank", loanType: "Education", minCibil: 650, minIncome: 20000, maxLoanAmount: 2000000, interestRate: 10.5, processingFee: 0.5, tenureMonths: 180 },
    { bankName: "Standard Chartered", loanType: "Personal", minCibil: 760, minIncome: 60000, maxLoanAmount: 5000000, interestRate: 10.99, processingFee: 1.0, tenureMonths: 60 },
    { bankName: "Tata Capital", loanType: "Business", minCibil: 700, minIncome: 50000, maxLoanAmount: 3000000, interestRate: 15.0, processingFee: 2.5, tenureMonths: 48 }
];

const importData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        await Bank.deleteMany();
        await Bank.insertMany(seedBanks);
        
        console.log('Data Imported successfully');
        process.exit();
    } catch (error) {
        console.error(`Error with seed data: ${error.message}`);
        process.exit(1);
    }
};

importData();
