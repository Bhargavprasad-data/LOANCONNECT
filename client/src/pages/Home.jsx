import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, BarChart3, ArrowRight } from 'lucide-react';
import BankCarousel from '../components/BankCarousel';

const Home = () => {
    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative rounded-3xl overflow-hidden glassmorphism-dark text-white py-20 px-8 text-center mt-8">
                <div className="absolute inset-0 bg-gradient-to-br from-fintech-primary to-fintech-light opacity-90 z-0 text-amber-500"></div>
                <div className="relative z-10 max-w-3xl mx-auto space-y-6 text-white">
                    <motion.h1 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-5xl md:text-6xl font-extrabold tracking-tight"
                    >
                        India's #1 Loan Comparison Platform
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-blue-100"
                    >
                        Find the perfect loan instantly. Compare top banks, calculate your precise EMI, and get approved within 24 hours.
                    </motion.p>
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="pt-4 flex justify-center gap-4"
                    >
                        <Link to="/eligibility" className="bg-white text-fintech-primary px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition hover:scale-105 flex items-center gap-2">
                            Check Eligibility <ArrowRight className="w-5 h-5"/>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
                <FeatureCard 
                    icon={<Zap className="w-10 h-10 text-fintech-accent" />}
                    title="Instant Approvals"
                    description="Our AI eligibility engine matches your CIBIL and income with top banks instantly."
                    delay={0.1}
                />
                <FeatureCard 
                    icon={<ShieldCheck className="w-10 h-10 text-fintech-light" />}
                    title="100% Secure"
                    description="Bank-level encryption ensures your financial data is completely protected."
                    delay={0.2}
                />
                <FeatureCard 
                    icon={<BarChart3 className="w-10 h-10 text-fintech-primary" />}
                    title="Lowest EMI Rates"
                    description="Compare rates across 15+ Indian banks to ensure you get the best deal."
                    delay={0.3}
                />
            </section>

            {/* Bank Logos Carousel */}
            <section className="text-center space-y-8">
                <h2 className="text-3xl font-bold text-slate-800">Trusted by Top Banks</h2>
                <BankCarousel />
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description, delay }) => (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="glassmorphism p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300"
    >
        <div className="bg-slate-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
        <p className="text-slate-600 leading-relaxed">{description}</p>
    </motion.div>
);

export default Home;
