import React from 'react';

interface ProductCardProps {
  image: string;
  price: string;
  quantity: string;
  name: string;
  description: string;
  onClick: () => void; // Ajoutez cette ligne
}

const ProductCard: React.FC<ProductCardProps> = ({ image, price, quantity, name, description, onClick }) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden relative p-2 cursor-pointer" onClick={onClick}>
      <img src={image}  className="h-32 w-full object-cover" />
      <div className="absolute top-2 left-2 bg-blue-500 text-white p-1 rounded text-xs">{price}</div>
      <div className="absolute top-2 right-2 bg-blue-500 text-white p-1 rounded text-xs">{quantity}</div>
      <div className="p-2">
        <h3 className="text-gray-700 font-bold">{name}</h3>
        <p className="text-gray-500 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
