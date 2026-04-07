import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle, XCircle } from 'lucide-react';
import BankCarousel from '../components/BankCarousel';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApps = async () => {
            try {
                const res = await api.get('/apply/my-applications');
                setApplications(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchApps();
    }, []);

    const StatusBadge = ({ status }) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            approved: 'bg-green-100 text-green-800 border-green-200',
            rejected: 'bg-red-100 text-red-800 border-red-200'
        };
        const icons = {
            pending: <Clock className="w-4 h-4 mr-1"/>,
            approved: <CheckCircle className="w-4 h-4 mr-1"/>,
            rejected: <XCircle className="w-4 h-4 mr-1"/>
        };

        return (
            <span className={`px-3 py-1 flex items-center w-max rounded-full text-sm font-medium border ${colors[status]}`}>
                {icons[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    return (
        <div className="space-y-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Welcome, {user?.name}</h1>
                <p className="text-slate-500">Manage your profile and track active applications.</p>
            </header>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Profile Summary Card */}
                <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="md:col-span-1 glassmorphism rounded-2xl p-6"
                >
                    <h2 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Financial Profile</h2>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                            <span className="text-slate-500">CIBIL Score</span>
                            <span className="font-semibold text-slate-800">{user?.cibilScore}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                            <span className="text-slate-500">Income</span>
                            <span className="font-semibold text-slate-800">₹{user?.monthlyIncome?.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                            <span className="text-slate-500">Employment</span>
                            <span className="font-semibold text-slate-800">{user?.employmentType}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">City</span>
                            <span className="font-semibold text-slate-800">{user?.city}</span>
                        </div>
                    </div>
                </motion.div>

                {/* Applications List */}
                <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="md:col-span-2 glassmorphism rounded-2xl p-6"
                >
                    <h2 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-fintech-primary"/> Your Applications
                    </h2>
                    
                    {loading ? (
                        <p className="text-slate-500">Loading applications...</p>
                    ) : applications.length === 0 ? (
                        <div className="text-center py-8 text-slate-500">
                            <p>You haven't applied for any loans yet.</p>
                            <a href="/eligibility" className="text-fintech-primary font-medium hover:underline mt-2 inline-block">Check Eligibility Now</a>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {applications.map((app) => (
                                <div key={app._id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition bg-white/50">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="font-bold text-lg text-slate-800">{app.bankId?.bankName}</h3>
                                            <p className="text-sm text-slate-500">Applied: {new Date(app.appliedAt).toLocaleDateString()}</p>
                                        </div>
                                        <StatusBadge status={app.status} />
                                    </div>
                                    <div className="flex gap-6 mt-4 pt-4 border-t border-slate-100">
                                        <div>
                                            <p className="text-xs text-slate-500">Loan Amount</p>
                                            <p className="font-semibold text-slate-800">₹{app.loanAmount.toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500">Est. EMI</p>
                                            <p className="font-semibold pl-2 text-fintech-primary">₹{Math.round(app.emi).toLocaleString()}/mo</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Bank Logos Carousel */}
            <div className="pt-8 mt-12 mb-8">
                <p className="text-center text-slate-500 font-medium mb-6 uppercase tracking-wider text-sm">Our Lending Partners</p>
                <div className="glassmorphism py-6 rounded-3xl">
                    <BankCarousel />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
