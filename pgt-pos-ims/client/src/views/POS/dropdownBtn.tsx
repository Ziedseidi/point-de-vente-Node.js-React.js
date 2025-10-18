import React, { useState, useEffect, useRef } from 'react';
import { MdKeyboardArrowDown } from 'react-icons/md';

export interface Option {
    label: string;
    value: string;
}

interface DropdownButtonProps {
    options: Option[];
    headerPlaceholder?: React.ReactNode | string;
    onChange: (newValue: string) => void;
    value: React.ReactNode | string;
    buttonStyle?: string; // Style passed as props for the button
    logo?: React.ReactNode; // Logo prop for the icon
    children?: React.ReactNode; // Additional elements like buttons
}

export const DropdownButton: React.FC<DropdownButtonProps> = ({ 
    options, 
    onChange, 
    headerPlaceholder, 
    value, 
    buttonStyle, 
    logo,
    children
}) => {
    const [isOpen, setIsOpen] = useState<null | boolean>(null);
    const navRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsOpen(null);
            }
        };
        document.addEventListener('keydown', handler);
        return () => {
            document.removeEventListener('keydown', handler);
        };
    }, []);

    return (
        <div className="relative inline-block text-left w-full mb-2">
            <div className="flex items-center">
                <button
                    type="button"
                    tabIndex={0}
                    className={`
                        ${buttonStyle} 
                        flex 
                        items-center 
                        justify-between 
                        p-2 
                        rounded-[15px] 
                        border 
                        border-gray-300 
                        hover:bg-gray-300 
                        relative
                    `}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {logo && (
                        <span className="text-xl text-gray-700 px-1 basis-1/4 w-full text-center">
                            {logo}
                        </span>
                    )}
                    <span className="px-2 flex-1">
                        {value ? value : headerPlaceholder}
                    </span>
                    <MdKeyboardArrowDown className={`text-base text-orange-500 transition-all ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
                </button>
                {children && (
                    <div className="absolute top-0 right-0 h-full flex items-center">
                        {children}
                    </div>
                )}
            </div>

            {isOpen && (
                <div className="my-2 w-full z-10 absolute max-h-[36rem] overflow-y-auto">
                    <div 
                        ref={navRef} 
                        className="bg-white divide-y divide-gray-100 rounded-lg shadow w-full dark:bg-gray-700" 
                        role="menu" 
                        aria-orientation="vertical" 
                        aria-labelledby="options-menu"
                    >
                        <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                            {
                                options.map((p) =>
                                    <li key={p.value}>
                                        <a onClick={() => {
                                            onChange(p.label);
                                            setIsOpen(false);
                                        }}
                                        className={`block px-4 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white ${p.label === value ? 'bg-gray-200 dark:bg-gray-600' : 'bg-transparent'}`}>
                                            {p.label}
                                        </a>
                                    </li>
                                )
                            }
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};
