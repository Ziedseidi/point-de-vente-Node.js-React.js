import React from 'react';
import Header from './posHeader';
import ProductSection from './productSection';

const POS: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-200">
      <Header />
      <div className="flex min-h-screen mt-12">
        {/* Assurez-vous que la largeur est ajustée ici */}
        <div className="w-full pt-4 bg-white rounded-[15px] shadow-md mt-6">
          <ProductSection />
        </div>
      </div>
    </div>
  );
};

export default POS;
