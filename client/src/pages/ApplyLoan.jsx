import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { UploadCloud, CheckCircle, ShieldCheck } from 'lucide-react';

const ApplyLoan = () => {
    const { bankId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const bankData = location.state?.bank;

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    
    // In a real app we'd upload these to Cloudinary, linking URLs.
    const [files, setFiles] = useState({ pan: null, aadhar: null, salary: null });

    const handleFileChange = (e, type) => {
        setFiles({ ...files, [type]: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            // Mock file upload completion
            setTimeout(async () => {
                try {
                    await api.post('/apply', {
                        bankId: bankId,
                        loanAmount: bankData.maxLoanAmount,
                        emi: bankData.emiEstimate,
                        docsUrl: ['cloudinary_url_mock'] // Mocked URL
                    });
                    setSuccess(true);
                    setLoading(false);
                } catch (err) {
                    setError('Failed to submit application. Try again.');
                    setLoading(false);
                }
            }, 1000);
        } catch (error) {
            setError('Submission failed.');
            setLoading(false);
        }
    };

    if (!bankData) {
        return <div className="p-10 text-center">Invalid application link. Please check your eligibility first.</div>;
    }

    if (success) {
        return (
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="max-w-xl mx-auto mt-16 glassmorphism rounded-3xl p-10 text-center space-y-6">
                <CheckCircle className="w-20 h-20 text-fintech-accent mx-auto" />
                <h1 className="text-3xl font-bold text-slate-800">Application Submitted!</h1>
                <p className="text-slate-600">Your loan application for ₹{bankData.maxLoanAmount.toLocaleString()} at {bankData.bankName} has been successfully submitted to our processing queue.</p>
                <button onClick={() => navigate('/dashboard')} className="btn-primary mt-4">Go to Dashboard</button>
            </motion.div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto py-8">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Complete Your Application</h1>
            <p className="text-slate-500 mb-8 flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-green-500"/> 256-bit encrypted secure submission</p>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Summary Card */}
                <div className="glassmorphism rounded-3xl p-6 bg-gradient-to-br from-fintech-primary to-fintech-dark text-white h-max">
                    <h2 className="text-xl font-bold mb-4 border-b border-white/20 pb-2">Loan Summary: {bankData.bankName}</h2>
                    <div className="space-y-4">
                        <div>
                            <p className="text-blue-200 text-sm">Approved Loan Amount</p>
                            <p className="text-3xl font-bold">₹{bankData.maxLoanAmount.toLocaleString()}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <div>
                                <p className="text-blue-200 text-xs uppercase tracking-wider">Interest Rate</p>
                                <p className="font-semibold text-lg">{bankData.interestRate}%</p>
                            </div>
                            <div>
                                <p className="text-blue-200 text-xs uppercase tracking-wider">Tenure</p>
                                <p className="font-semibold text-lg">{bankData.tenureMonths} Months</p>
                            </div>
                            <div className="col-span-2 bg-white/10 p-4 rounded-xl mt-2">
                                <p className="text-blue-200 text-xs uppercase tracking-wider">Estimated EMI</p>
                                <p className="font-bold text-2xl text-fintech-accent">₹{bankData.emiEstimate.toLocaleString()}/mo</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Docs Upload Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm">{error}</div>}
                    
                    <div className="space-y-4">
                        <h3 className="font-bold text-lg border-b pb-2">Required Documents</h3>
                        
                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 hover:bg-slate-50 transition cursor-pointer">
                            <label className="flex flex-col items-center justify-center cursor-pointer">
                                <UploadCloud className="w-8 h-8 text-slate-400 mb-2"/>
                                <span className="font-medium text-slate-700">Upload PAN Card</span>
                                <span className="text-xs text-slate-500 mt-1">{files.pan ? files.pan.name : "PDF/JPG up to 5MB"}</span>
                                <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'pan')} required />
                            </label>
                        </div>

                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 hover:bg-slate-50 transition cursor-pointer">
                            <label className="flex flex-col items-center justify-center cursor-pointer">
                                <UploadCloud className="w-8 h-8 text-slate-400 mb-2"/>
                                <span className="font-medium text-slate-700">Upload Aadhar Card</span>
                                <span className="text-xs text-slate-500 mt-1">{files.aadhar ? files.aadhar.name : "PDF/JPG up to 5MB"}</span>
                                <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'aadhar')} required />
                            </label>
                        </div>

                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 hover:bg-slate-50 transition cursor-pointer">
                            <label className="flex flex-col items-center justify-center cursor-pointer">
                                <UploadCloud className="w-8 h-8 text-slate-400 mb-2"/>
                                <span className="font-medium text-slate-700">Upload Last 3 Months Salary Slip</span>
                                <span className="text-xs text-slate-500 mt-1">{files.salary ? files.salary.name : "PDF up to 5MB"}</span>
                                <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'salary')} required />
                            </label>
                        </div>
                    </div>

                    <button type="submit" disabled={loading} className="btn-primary w-full text-lg shadow-fintech-primary/40 text-center flex justify-center py-4">
                        {loading ? 'Uploading & Processing...' : 'Submit Application'}
                    </button>
                    <p className="text-xs text-slate-400 text-center mt-4">By submitting, you agree to the Terms & Conditions.</p>
                </form>
            </div>
        </motion.div>
    );
};

export default ApplyLoan;
