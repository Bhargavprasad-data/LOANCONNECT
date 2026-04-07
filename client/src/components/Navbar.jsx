import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Wallet, Menu, User, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <Wallet className="w-8 h-8 text-fintech-primary" />
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-fintech-primary to-fintech-light">
                                LoanConnect
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/eligibility" className="text-slate-600 hover:text-fintech-primary font-medium transition-colors">
                            Check Eligibility
                        </Link>
                        
                        {user ? (
                            <div className="flex items-center space-x-4">
                                <Link to="/dashboard" className="flex items-center gap-1 text-slate-600 hover:text-fintech-primary transition-colors">
                                    <User className="w-5 h-5"/>
                                    <span>Dashboard</span>
                                </Link>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="text-fintech-accent font-medium hover:text-fintech-primary transition-colors">
                                        Admin Panel
                                    </Link>
                                )}
                                <button 
                                    onClick={handleLogout}
                                    className="flex items-center gap-1 text-slate-500 hover:text-red-500 transition-colors"
                                >
                                    <LogOut className="w-5 h-5"/>
                                    <span>Logout</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-slate-600 hover:text-fintech-primary font-medium transition-colors">
                                    Login
                                </Link>
                                <Link to="/register" className="bg-fintech-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-fintech-light transition-colors shadow-md hover:shadow-lg">
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center md:hidden">
                        <button className="text-slate-600 hover:text-fintech-primary focus:outline-none">
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
