import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { Database, Users, Briefcase } from 'lucide-react';

const AdminPanel = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('applications');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const appRes = await api.get('/admin/applications');
                setApplications(appRes.data.data);
            } catch (err) {
                console.error("Failed to fetch admin data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const StatusBadge = ({ status }) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800'
        };
        return <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${colors[status]}`}>{status}</span>;
    };

    return (
        <div className="space-y-8 pb-10">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                    <Database className="w-8 h-8 text-fintech-primary" /> 
                    Admin Infrastructure
                </h1>
                <p className="text-slate-500 mt-2">Manage bank records and user loan applications.</p>
            </header>

            <div className="flex space-x-4 border-b border-slate-200">
                <button 
                    onClick={() => setActiveTab('applications')}
                    className={`pb-4 px-2 font-semibold transition-colors ${activeTab === 'applications' ? 'border-b-2 border-fintech-primary text-fintech-primary' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    <div className="flex items-center gap-2"><Briefcase className="w-4 h-4"/> Application Queue</div>
                </button>
                <button 
                    onClick={() => setActiveTab('banks')}
                    className={`pb-4 px-2 font-semibold transition-colors ${activeTab === 'banks' ? 'border-b-2 border-fintech-primary text-fintech-primary' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    <div className="flex items-center gap-2"><Users className="w-4 h-4"/> Bank Partners (Coming Soon)</div>
                </button>
            </div>

            {activeTab === 'applications' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glassmorphism rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead className="bg-slate-50 text-slate-700 uppercase font-bold border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-4">Applicant</th>
                                    <th className="px-6 py-4">Bank</th>
                                    <th className="px-6 py-4">Amount</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Applied Date</th>
                                    <th className="px-6 py-4">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="6" className="text-center py-8">Loading data...</td></tr>
                                ) : applications.length === 0 ? (
                                    <tr><td colSpan="6" className="text-center py-8">No applications found.</td></tr>
                                ) : (
                                    applications.map((app) => (
                                        <tr key={app._id} className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                                            <td className="px-6 py-4">
                                                <p className="font-semibold text-slate-800">{app.userId?.name}</p>
                                                <p className="text-xs text-slate-500">{app.userId?.email}</p>
                                            </td>
                                            <td className="px-6 py-4 font-semibold">{app.bankId?.bankName}</td>
                                            <td className="px-6 py-4 font-bold text-slate-800">₹{app.loanAmount.toLocaleString()}</td>
                                            <td className="px-6 py-4"><StatusBadge status={app.status}/></td>
                                            <td className="px-6 py-4">{new Date(app.appliedAt).toLocaleDateString()}</td>
                                            <td className="px-6 py-4">
                                                <button className="text-fintech-primary hover:text-fintech-light font-medium text-xs border border-fintech-primary px-3 py-1 rounded">View Docs</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            )}

            {activeTab === 'banks' && (
                <div className="p-10 text-center glassmorphism rounded-2xl">
                    <p className="text-slate-500">Bank CRUD Interface - View & Modify Seeded Bank Data.</p>
                    <p className="text-sm text-slate-400 mt-2">(Architecture is ready in backend `/api/admin/banks`)</p>
                </div>
            )}
        </div>
    );
};

export default AdminPanel;
