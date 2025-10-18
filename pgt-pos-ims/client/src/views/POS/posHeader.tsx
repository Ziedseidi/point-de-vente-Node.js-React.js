import React, { useState } from 'react';
import { FaUserCircle, FaWarehouse, FaList, FaShoppingCart, FaCalculator, FaTachometerAlt, FaUserPlus } from 'react-icons/fa';
import { HiOutlineSearch } from 'react-icons/hi';
import { FiMaximize2 } from 'react-icons/fi';
import { DropdownButton, Option } from './dropdownBtn'; // Ensure the import path is correct


const Header: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState('Seidi zied');
  const [selectedWarehouse, setSelectedWarehouse] = useState('warehouse1');
  const [listCount, setListCount] = useState(0); // Counter for List button
  const [isModalOpen, setIsModalOpen] = useState(false); // State to manage modal visibility

  
  const userOptions: Option[] = [
    { label: 'Firas Moulahi', value: 'firas-moulahi' },
    { label: 'Zied Seidi', value: 'zied-seidi' },
    { label: 'Marwen Slimani', value: 'marwen-slimani' },
  ];

  
  const warehouseOptions: Option[] = [
    { label: 'Warehouse 1', value: 'warehouse1' },
    { label: 'Warehouse 2', value: 'warehouse2' },
    { label: 'Warehouse 3', value: 'warehouse3' },
  ];

  // full Screen function
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error("Failed to enter fullscreen mode:", err);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(err => {
          console.error("Failed to exit fullscreen mode:", err);
        });
      }
    }
  };

  const handleAddUserClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="w-full bg-gray-200 p-4 flex items-center justify-between fixed top-0 left-0 shadow-md z-50">
     
      <div className="flex items-center space-x-4">
        <DropdownButton
          options={userOptions}
          value={selectedUser}
          onChange={(newValue) => setSelectedUser(newValue)}
          headerPlaceholder="Select User"
          buttonStyle="h-[50px] w-64 px-2 flex flex-row gap-2 items-center justify-between content-center border border-gray-300 rounded-[15px] bg-white hover:bg-gray-300 hover:cursor-pointer"
          logo={<FaUserCircle />}
        >
          <button
            onClick={handleAddUserClick}
            className="h-[50px] w-14 bg-blue-500 text-white rounded-r-[15px] flex items-center justify-center"
          >
            <FaUserPlus className="text-xl" />
          </button>
        </DropdownButton>

        <DropdownButton
          options={warehouseOptions}
          value={selectedWarehouse}
          onChange={(newValue) => setSelectedWarehouse(newValue)}
          headerPlaceholder="Select Warehouse"
          buttonStyle="h-[50px] w-64 px-2 flex flex-row gap-2 items-center justify-start content-center border border-gray-300 rounded-[15px] bg-white hover:bg-gray-300 hover:cursor-pointer"
          logo={<FaWarehouse />}
        />
      </div>

      {/* Search bar */}
      <div className="flex items-center relative" style={{ width: '600px' }}>
        <HiOutlineSearch className="absolute left-3 text-xl text-gray-500" />
        <input
          type="text"
          placeholder="Scan/Search Product by Code Name"
          className="w-full pl-10 p-3 border border-gray-300 rounded-[15px] text-lg"
          style={{ height: '50px', borderRadius: '15px' }}
        />
      </div>

      {/* Right section: Icons as buttons */}
      <div className="flex items-center space-x-4">
        <div className="relative">
          <button className="flex items-center justify-center p-2 rounded-[15px] bg-pink-500" style={{ height: '50px', width: '50px' }}>
            <FaList className="text-2xl text-white" /> {/* List icon with pink background */}
          </button>
          {/* Counter circle */}
          <span className="absolute top-[-10px] right-[-10px] bg-blue-500 text-white text-xs rounded-full h-7 w-7 flex items-center justify-center">
            {listCount}
          </span>
        </div>
        <button className="flex items-center justify-center p-2 rounded-[15px] bg-green-500" style={{ height: '50px', width: '50px' }}>
          <FaShoppingCart className="text-2xl text-white" /> {/* Cart icon with green background */}
        </button>
        <button
          onClick={toggleFullScreen}
          className="flex items-center justify-center p-2 rounded-[15px] bg-blue-500"
          style={{ height: '50px', width: '50px' }}
        >
          <FiMaximize2 className="text-2xl text-white" /> {/* Fullscreen icon with blue background */}
        </button>
        <button className="flex items-center justify-center p-2 rounded-[15px] bg-blue-500" style={{ height: '50px', width: '50px' }}>
          <FaCalculator className="text-2xl text-white" /> {/* Calculator icon with blue background */}
        </button>
        <button className="flex items-center justify-center p-2 rounded-[15px] bg-blue-500" style={{ height: '50px', width: '50px' }}>
          <FaTachometerAlt className="text-2xl text-white" /> {/* Dashboard icon with blue background */}
        </button>
      </div>

      
      
    </div>
  );
};

export default Header;
