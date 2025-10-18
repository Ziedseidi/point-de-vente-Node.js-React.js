import React, { useState } from 'react';
import ProductCard from './productCard'; // Vérifiez que le chemin d'importation est correct
import SaleOperation from './saleOperation'; // Vérifiez que le chemin d'importation est correct

interface Product {
  image: string;
  price: string;
  quantity: string;
  name: string;
  description: string;
}

interface SaleProduct extends Product {
  qty: number;
  subTotal: string;
}

const ProductSection: React.FC = () => {
  // Liste des produits à afficher
  const products: Product[] = [
    {
      image: "https://images.pexels.com/photos/18105/pexels-photo.jpg",
      price: "$7000.00",
      quantity: "2773.9 pieces",
      name: "Laptop",
      description: "12345600",
    },
    {
      image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg",
      price: "$250.00",
      quantity: "6136.02 pieces",
      name: "Sunglass",
      description: "12332100",
    },
    // Ajoutez plus de produits si nécessaire
  ];

  const [saleProducts, setSaleProducts] = useState<SaleProduct[]>([]);

  // Ajouter un produit à la liste des ventes
  const handleAddProduct = (product: Product) => {
    const existingProduct = saleProducts.find(p => p.name === product.name);

    if (existingProduct) {
      setSaleProducts(saleProducts.map(p =>
        p.name === product.name
          ? {
              ...p,
              qty: p.qty + 1,
              subTotal: (parseFloat(product.price.replace('$', '')) * (p.qty + 1)).toFixed(2),
            }
          : p
      ));
    } else {
      setSaleProducts([
        ...saleProducts,
        {
          ...product,
          qty: 1,
          subTotal: parseFloat(product.price.replace('$', '')).toFixed(2),
        },
      ]);
    }
  };

  // Supprimer un produit de la liste des ventes
  const handleDeleteProduct = (index: number) => {
    setSaleProducts(saleProducts.filter((_, i) => i !== index));
  };

  return (
    <div className="flex h-screen bg-gray-200">
      {/* Section des opérations */}
      <div className="w-1/3 p-4">
        <SaleOperation products={saleProducts} onDeleteProduct={handleDeleteProduct} />
      </div>

      {/* Section des produits */}
      <div className="w-2/3 p-4 bg-white rounded-lg shadow-md overflow-y-auto">
        <div className="flex justify-between mb-4">
          <select className="bg-blue-500 text-white p-2 border rounded w-1/2 mr-2">
            <option>All Categories</option>
            {/* Ajoutez d'autres catégories si nécessaire */}
          </select>
          <select className="bg-blue-500 text-white p-2 border rounded w-1/2">
            <option>All Brands</option>
            {/* Ajoutez d'autres marques si nécessaire */}
          </select>
        </div>

        {/* Affichage des cartes produit */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              image={product.image}
              price={product.price}
              quantity={product.quantity}
              name={product.name}
              description={product.description}
              onClick={() => handleAddProduct(product)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductSection;
