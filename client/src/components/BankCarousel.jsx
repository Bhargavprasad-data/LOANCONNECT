import React from 'react';
import { Banknote } from 'lucide-react';

const banks = [
  { name: 'HDFC Bank' },
  { name: 'SBI' },
  { name: 'ICICI Bank' },
  { name: 'Axis Bank' },
  { name: 'Kotak Mahindra' },
  { name: 'Punjab National Bank' },
  { name: 'Bank of Baroda' },
  { name: 'Yes Bank' },
];

const BankCarousel = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 px-4">
      {banks.map((bank) => (
        <div key={bank.name} className="glassmorphism p-5 rounded-3xl flex flex-col items-center justify-center text-center border border-slate-200 shadow-sm">
          <div className="bg-fintech-primary/10 text-fintech-primary p-3 rounded-2xl mb-4">
            <Banknote className="w-7 h-7" />
          </div>
          <p className="font-semibold text-slate-900">{bank.name}</p>
          <p className="text-xs text-slate-500 mt-2">Trusted lending partner</p>
        </div>
      ))}
    </div>
  );
};

export default BankCarousel;
