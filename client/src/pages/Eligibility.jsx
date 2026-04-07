import React, { useState, useContext } from 'react';
import { useForm as useHookForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { Briefcase, Building, CreditCard, User, IndianRupee, Calculator, ChevronRight } from 'lucide-react';

const Eligibility = () => {
    const { user } = useContext(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useHookForm({
        defaultValues: user ? {
            age: user.age,
            employmentType: user.employmentType,
            monthlyIncome: user.monthlyIncome,
            cibilScore: user.cibilScore,
            city: user.city
        } : {}
    });
    
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        setLoading(true);
        setError('');
        try {
            const res = await api.post('/eligibility', {
                ...data,
                existingLoans: [] // Keeping simple for UI form
            });
            setResults(res.data.data);
        } catch (err) {
            setError('Failed to check eligibility. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-slate-800">Loan Eligibility Calculator</h1>
                <p className="text-slate-500 mt-2 text-lg">Find the best loan offers based on your profile instantly</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
                {/* Form Section */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-5 glassmorphism rounded-3xl p-8 shadow-xl border border-slate-100 h-max"
                >
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                <User className="w-4 h-4 text-fintech-primary"/> Age
                            </label>
                            <input 
                                type="number" 
                                {...register('age', { required: true, min: 21, max: 60 })} 
                                className="input-field" 
                                placeholder="E.g. 28" 
                            />
                            {errors.age && <span className="text-xs text-red-500">Age must be between 21-60</span>}
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                <Briefcase className="w-4 h-4 text-fintech-primary"/> Employment Type
                            </label>
                            <select {...register('employmentType')} className="input-field">
                                <option value="Salaried">Salaried</option>
                                <option value="Self-employed">Self-employed</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                <IndianRupee className="w-4 h-4 text-fintech-primary"/> Monthly Income
                            </label>
                            <input 
                                type="number" 
                                {...register('monthlyIncome', { required: true, min: 10000 })} 
                                className="input-field" 
                                placeholder="E.g. 50000" 
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                <CreditCard className="w-4 h-4 text-fintech-primary"/> CIBIL Score
                            </label>
                            <input 
                                type="number" 
                                {...register('cibilScore', { required: true, min: 300, max: 900 })} 
                                className="input-field" 
                                placeholder="E.g. 750" 
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                <Building className="w-4 h-4 text-fintech-primary"/> City
                            </label>
                            <input 
                                type="text" 
                                {...register('city', { required: true })} 
                                className="input-field" 
                                placeholder="E.g. Mumbai" 
                            />
                        </div>

                        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

                        <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 text-lg mt-4">
                            <Calculator className="w-5 h-5"/>
                            {loading ? 'Calculating...' : 'Check My Offers'}
                        </button>
                    </form>
                </motion.div>

                {/* Results Section */}
                <div className="lg:col-span-7">
                    {!results && !loading && (
                        <div className="h-full flex flex-col items-center justify-center text-center p-10 glassmorphism rounded-3xl opacity-60">
                            <Calculator className="w-16 h-16 text-slate-300 mb-4"/>
                            <h3 className="text-xl font-semibold text-slate-600">Awaiting Profile Details</h3>
                            <p className="text-slate-400 max-w-sm mt-2">Fill out the eligibility form to discover precisely matched loan offers from our banking partners.</p>
                        </div>
                    )}
                    
                    {loading && (
                        <div className="h-full flex items-center justify-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-fintech-primary"></div>
                        </div>
                    )}

                    {results && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                            <h2 className="text-2xl font-bold border-b pb-2">Your Top {results.length} Offers</h2>
                            {results.length === 0 ? (
                                <div className="bg-red-50 p-6 rounded-xl border border-red-100 text-center">
                                    <p className="text-red-600 font-medium">Sorry, no banks currently match your exact profile. Try improving your CIBIL score or adjusting your income.</p>
                                </div>
                            ) : (
                                results.map((bank, idx) => (
                                    <motion.div 
                                        key={bank.bankId}
                                        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}
                                        className="bg-white rounded-2xl p-6 shadow-sm border hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row gap-6 items-center border-l-4 border-l-fintech-primary relative overflow-hidden"
                                    >
                                        {idx === 0 && <div className="absolute top-0 right-0 bg-yellow-400 text-xs font-bold px-3 py-1 rounded-bl-lg text-yellow-900">BEST MATCH</div>}
                                        
                                        <div className="flex-grow space-y-3 w-full">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-xl font-bold text-slate-800">{bank.bankName} <span className="text-sm font-normal text-slate-500">[{bank.loanType} Loan]</span></h3>
                                                    <p className="text-sm text-green-600 font-semibold mt-1">Match Score: {bank.score}%</p>
                                                </div>
                                            </div>
                                            
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl">
                                                <div>
                                                    <p className="text-xs tracking-wider text-slate-500 uppercase">Max Amount</p>
                                                    <p className="font-bold text-slate-800">₹{bank.maxLoanAmount.toLocaleString()}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs tracking-wider text-slate-500 uppercase">Interest</p>
                                                    <p className="font-bold text-slate-800">{bank.interestRate}% <span className="text-xs font-normal">p.a.</span></p>
                                                </div>
                                                <div>
                                                    <p className="text-xs tracking-wider text-slate-500 uppercase">Tenure</p>
                                                    <p className="font-bold text-slate-800">{bank.tenureMonths} mo</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs tracking-wider text-slate-500 uppercase">Est. EMI</p>
                                                    <p className="font-bold text-fintech-primary">₹{bank.emiEstimate.toLocaleString()}</p>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="w-full md:w-auto pt-4 md:pt-0">
                                            <button 
                                                onClick={() => navigate(`/apply/${bank.bankId}`, { state: { bank } })}
                                                className="w-full btn-primary bg-fintech-accent hover:bg-emerald-500 flex items-center justify-center gap-1 shadow-emerald-500/30 whitespace-nowrap"
                                            >
                                                Apply Now <ChevronRight className="w-4 h-4"/>
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Eligibility;
