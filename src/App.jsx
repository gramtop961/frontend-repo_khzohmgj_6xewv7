import React from 'react';
import Hero from './components/Hero';
import ProductOverview from './components/ProductOverview';
import CustomersMarket from './components/CustomersMarket';
import TractionCTA from './components/TractionCTA';

export default function App() {
  return (
    <div className="min-h-screen w-full scroll-smooth bg-black font-sans text-white">
      <Hero />
      <ProductOverview />
      <CustomersMarket />
      <TractionCTA />
    </div>
  );
}
