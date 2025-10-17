import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface CustomSingleSelectProps {
    label: string;
    options: any[];
    selectedValue: any;
    onSelectionChange: (selected: any) => void;
    placeholder: string;
    disabled?: boolean;
    required?: boolean;
    error?: string;
}

const CustomSingleSelect: React.FC<CustomSingleSelectProps> = ({
    label,
    options,
    selectedValue,
    onSelectionChange,
    placeholder,
    disabled = false,
    required = false,
    error
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const handleSelect = (option: any) => {
        onSelectionChange(option);
        setIsOpen(false);
    };

    const selectedOption = selectedValue ?
        (typeof selectedValue === 'object' ? selectedValue : options.find(opt => opt.value === selectedValue))
        : null;

    // Arama terimi ile seçenekleri filtrele
    const filteredOptions = options.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="relative w-full">
            {/* Field label */}
            {label && (
                <label className="block text-xs font-medium text-emerald-700 mb-1 select-none">
                    {label}
                    {required && !label.includes('*') && (
                        <span className="text-red-500 ml-0.5">*</span>
                    )}
                </label>
            )}
            <motion.button
                type="button"
                className={`w-full px-3 py-2 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-200 transition-all bg-white/80 backdrop-blur-sm text-left cursor-pointer ${disabled
                    ? 'bg-gray-100 border-gray-300 cursor-not-allowed'
                    : error
                        ? 'border-red-300 focus:ring-2 focus:ring-red-500 focus:border-red-300'
                        : 'hover:border-green-300'
                    }`}
                onClick={() => {
                    if (!disabled) {
                        if (!isOpen) {
                            // Dropdown açılırken arama terimini temizle
                            setSearchTerm('');
                        }
                        setIsOpen(!isOpen);
                    }
                }}
                disabled={disabled}
                whileHover={!disabled ? { scale: 1.01 } : {}}
                whileTap={!disabled ? { scale: 0.99 } : {}}
            >
                <div className="flex items-center justify-between gap-2">
                    <span className={`block truncate ${!selectedOption ? 'text-gray-500' : 'text-gray-900'
                        }`}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>

                    <div className="flex items-center gap-1">
                        <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ChevronDown className={`w-5 h-5 ${disabled ? 'text-gray-400' : 'text-green-600'}`} />
                        </motion.div>

                        {/* Clear selection */}
                        {selectedOption && !disabled && (
                            <button
                                type="button"
                                aria-label="Seçimi temizle"
                                className="text-gray-400 hover:text-red-500 focus:outline-none transition-colors"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectionChange(null);
                                    setIsOpen(false);
                                }}
                            >
                                ✕
                            </button>
                        )}
                    </div>
                </div>
            </motion.button>

            <AnimatePresence>
                {isOpen && !disabled && (
                    <motion.div
                        className="absolute z-10 top-full mt-1 w-full bg-white shadow-xl max-h-64 rounded-xl py-2 text-base ring-1 ring-green-200 overflow-hidden focus:outline-none border border-green-100"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* Arama Input'u */}
                        <div className="px-4 py-2 border-b border-green-100">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="🔍 Ara..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Escape') {
                                            setIsOpen(false);
                                            setSearchTerm('');
                                        }
                                        e.stopPropagation();
                                    }}
                                    className="w-full px-3 py-2 text-sm border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-300 bg-green-50/50 placeholder-green-400"
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                />
                                {searchTerm && (
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSearchTerm('');
                                        }}
                                        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-green-400 hover:text-green-600 transition-colors"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                            {searchTerm && (
                                <div className="text-xs text-green-600 mt-1">
                                    {filteredOptions.length} sonuç bulundu
                                </div>
                            )}
                        </div>

                        <div className="py-1 max-h-48 overflow-y-auto overflow-x-hidden">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map(option => {
                                    const isSelected = selectedOption && selectedOption.value === option.value;

                                    return (
                                        <motion.div
                                            key={option.value}
                                            className={`px-4 py-2 hover:bg-green-50 cursor-pointer group flex items-center ${isSelected ? 'bg-green-50 text-green-700' : 'text-gray-700'
                                                }`}
                                            onClick={() => handleSelect(option)}
                                            whileHover={{ x: 4 }}
                                            transition={{ duration: 0.15 }}
                                        >
                                            {isSelected && (
                                                <span className="mr-2 text-green-600">✓</span>
                                            )}
                                            <span className="text-sm group-hover:text-green-700 transition-colors">
                                                {option.label}
                                            </span>
                                        </motion.div>
                                    );
                                })
                            ) : (
                                <div className="px-4 py-3 text-center text-sm text-gray-500">
                                    🚫 Sonuç bulunamadı
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {error && (
                <motion.p
                    className="text-red-500 text-sm mt-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    {error}
                </motion.p>
            )}
        </div>
    );
};

export default CustomSingleSelect; 