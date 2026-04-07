import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Register = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', password: '', 
        age: '', employmentType: 'Salaried', monthlyIncome: '', 
        cibilScore: '', city: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = e => setFormData({...formData, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await register(formData);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please check inputs.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto mt-8 glassmorphism rounded-3xl p-8"
        >
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Create an Account</h1>
                <p className="text-slate-500 mt-2">Join LoanConnect to secure the best rates</p>
            </div>

            {error && <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 text-sm">{error}</div>}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                    <input type="text" name="name" required className="input-field" onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                    <input type="email" name="email" required className="input-field" onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                    <input type="tel" name="phone" required className="input-field" onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                    <input type="password" name="password" required className="input-field" onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Age</label>
                    <input type="number" name="age" required min="21" max="60" className="input-field" onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Employment Type</label>
                    <select name="employmentType" className="input-field" onChange={handleChange} value={formData.employmentType}>
                        <option value="Salaried">Salaried</option>
                        <option value="Self-employed">Self-employed</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Monthly Income (₹)</label>
                    <input type="number" name="monthlyIncome" required min="10000" className="input-field" onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">CIBIL Score</label>
                    <input type="number" name="cibilScore" required min="300" max="900" className="input-field" onChange={handleChange} />
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-2">City</label>
                    <input type="text" name="city" required className="input-field" onChange={handleChange} />
                </div>

                <div className="md:col-span-2 pt-4">
                    <button type="submit" disabled={loading} className="btn-primary w-full">
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>
                </div>
            </form>

            <p className="mt-8 text-center text-slate-600 text-sm">
                Already have an account? <Link to="/login" className="text-fintech-primary font-bold hover:underline">Sign in</Link>
            </p>
        </motion.div>
    );
};

export default Register;
