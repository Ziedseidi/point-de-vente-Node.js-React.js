import React, { useState } from 'react';
import { FaTrash, FaSave, FaUndo, FaMoneyCheck } from 'react-icons/fa';

interface Product {
  name: string;
  qty: number;
  price: string;
  subTotal: string;
}

interface SaleOperationProps {
  products: Product[];
  onDeleteProduct: (index: number) => void; // Fonction pour gérer la suppression
}

const SaleOperation: React.FC<SaleOperationProps> = ({ products, onDeleteProduct }) => {
  const [tax, setTax] = useState<number>(0);
  const [discount, setDiscount] = useState<number>(0);
  const [discountType, setDiscountType] = useState<'fixed' | 'percentage'>('fixed');
  const [shipping, setShipping] = useState<number>(0);

  const totalQty = products.reduce((acc, product) => acc + product.qty, 0);
  const subTotal = products.reduce((acc, product) => acc + parseFloat(product.subTotal), 0);

  const handleTaxChange = (value: string) => {
    const numericValue = Math.min(parseFloat(value) || 0, 100);
    setTax(numericValue);
  };

  const handleDiscountChange = (value: string) => {
    const numericValue = discountType === 'percentage'
      ? Math.min(parseFloat(value) || 0, 100)
      : parseFloat(value) || 0;
    setDiscount(numericValue);
  };

  const handleShippingChange = (value: string) => {
    setShipping(parseFloat(value) || 0);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<number>>) => {
    const inputValue = e.target.value;
    if (/^\d*\.?\d*$/.test(inputValue)) {
      setter(parseFloat(inputValue) || 0);
    }
  };

  const taxValue = Math.min(tax, 100);
  const discountValue = discount;
  const shippingValue = shipping || 0;

  const taxAmount = (subTotal * (taxValue / 100)).toFixed(2);
  const discountAmount = discountType === 'fixed'
    ? Math.min(discountValue, subTotal)
    : (subTotal * (discountValue / 100)).toFixed(2);

  const totalAfterDiscount = subTotal - parseFloat(discountAmount);
  const totalAfterTax = totalAfterDiscount + parseFloat(taxAmount);
  const finalTotal = totalAfterTax + shippingValue;

  return (
    <div className="h-screen p-4 bg-white rounded-lg shadow-md flex flex-col">
      <div className="flex-grow">
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              <th className="py-2">PRODUCT</th>
              <th className="py-2">QTY</th>
              <th className="py-2">PRICE</th>
              <th className="py-2">SUB TOTAL</th>
              <th className="py-2"></th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product, index) => (
                <tr key={index}>
                  <td className="py-2">{product.name}</td>
                  <td className="py-2">{product.qty}</td>
                  <td className="py-2">{product.price}</td>
                  <td className="py-2">{product.subTotal}</td>
                  <td className="py-2 text-center">
                    <button
                      onClick={() => onDeleteProduct(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-4">
                  No Data Available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 space-y-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={tax || ''}
            onChange={(e) => handleTaxChange(e.target.value)}
            placeholder="Tax"
            className="w-1/2 px-4 py-2 border rounded"
          />
          <span>%</span>
        </div>

        <div className="flex space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-gray-700">Discount</label>
            <input
              type="radio"
              name="discountType"
              id="fixed"
              checked={discountType === 'fixed'}
              onChange={() => setDiscountType('fixed')}
              className="ml-2"
            />
            <label htmlFor="fixed">Fixed</label>
            <input
              type="radio"
              name="discountType"
              id="percentage"
              checked={discountType === 'percentage'}
              onChange={() => setDiscountType('percentage')}
              className="ml-2"
            />
            <label htmlFor="percentage">Percentage</label>
          </div>
        </div>

        <div className="relative flex space-x-2">
          <input
            type="text"
            value={discount || ''}
            onChange={(e) => handleDiscountChange(e.target.value)}
            placeholder={discountType === 'fixed' ? 'Discount' : 'Discount %'}
            className="w-full px-4 py-2 border rounded pr-10"
          />
          <span className="absolute inset-y-0 right-0 flex items-center pr-3">
            {discountType === 'fixed' ? (
              <span className="text-gray-500">$</span>
            ) : (
              <span className="text-gray-500">%</span>
            )}
          </span>
        </div>

        <div className="relative flex space-x-2">
          <input
            type="text"
            value={shipping || ''}
            onChange={(e) => handleShippingChange(e.target.value)}
            placeholder="Shipping"
            className="w-full px-4 py-2 border rounded pr-10"
          />
          <span className="absolute inset-y-0 right-0 flex items-center pr-3">
            <span className="text-gray-500">$</span>
          </span>
        </div>

        <div className="text-right">
          <p>Total QTY: {totalQty}</p>
          <p>Sub Total: $ {subTotal.toFixed(2)}</p>
          <p className="font-bold text-lg">Total: $ {finalTotal.toFixed(2)}</p>
        </div>

        <div className="flex justify-between space-x-2">
          <button className="bg-pink-500 text-white px-6 py-2 rounded-[15px] flex items-center">
            <FaSave className="mr-2" />
            <span>Hold</span>
          </button>
          <button className="bg-red-500 text-white px-6 py-2 rounded-[15px] flex items-center">
            <FaUndo className="mr-2" />
            <span>Reset</span>
          </button>
          <button className="bg-green-500 text-white px-6 py-2 rounded-[15px] flex items-center">
            <FaMoneyCheck className="mr-2" />
            <span>Pay Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SaleOperation;
