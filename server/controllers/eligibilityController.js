const Bank = require('../models/Bank');
const User = require('../models/User');

exports.checkEligibility = async (req, res) => {
    try {
        // Typically reads from req.user if authenticated, but can also accept direct input for guests
        const { age, employmentType, monthlyIncome, cibilScore, existingLoans = [], city } = req.body;
        
        // Sum total existing EMI
        const totalExistingEmi = existingLoans.reduce((acc, loan) => acc + (loan.emi || 0), 0);
        
        // Fetch all banks
        const banks = await Bank.find({});
        
        const eligibleBanks = [];

        for (const bank of banks) {
            // 1. Basic matching rules
            if (cibilScore < bank.minCibil) continue;
            if (monthlyIncome < bank.minIncome) continue;
            if (age < 21 || age > 60) continue;
            if (existingLoans.length > 2) continue;

            // 2. Max Loan Calculation
            const maxLoan = Math.min(monthlyIncome * 60, bank.maxLoanAmount);

            // Cannot offer loan if Max Loan <= 0
            if (maxLoan <= 0) continue;

            // 3. EMI Calculation
            // EMI = P × r × (1+r)^n / ((1+r)^n − 1)
            const P = maxLoan;
            const r = (bank.interestRate / 12) / 100;
            const n = bank.tenureMonths;
            const emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);

            // 4. Eligibility Score Calculation
            let matches = 4; // base match (cibil, income, age, loans length passed)
            let score = 100 * (matches / 4);

            // Penalties
            score -= (existingLoans.length * 5);
            
            // City bonus matching
            if (bank.cityBonus && bank.cityBonus.length > 0) {
                const cityMatch = bank.cityBonus.some(c => c.toLowerCase() === city?.toLowerCase());
                if (!cityMatch) {
                    score -= 10;
                } else {
                    score += 5; // Slight bonus for city match if not penalized
                }
            }

            eligibleBanks.push({
                bankId: bank._id,
                bankName: bank.bankName,
                loanType: bank.loanType,
                maxLoanAmount: maxLoan,
                interestRate: bank.interestRate,
                processingFee: bank.processingFee,
                tenureMonths: bank.tenureMonths,
                emiEstimate: Math.round(emi),
                score: score
            });
        }

        // 5. Sort by eligibility score and return Top 5
        eligibleBanks.sort((a, b) => b.score - a.score);
        const top5 = eligibleBanks.slice(0, 5);

        res.json({
            success: true,
            totalEligible: eligibleBanks.length,
            data: top5
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
