import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface CustomSelectProps {
    label: string;
    options: { value: string; label: string }[];
    selectedValues: { value: string; label: string }[];
    onSelectionChange: (selected: { value: string; label: string }[]) => void;
    placeholder: string;
    disabled?: boolean;
    required?: boolean;
    error?: string;
}

const CustomMultiSelect: React.FC<CustomSelectProps> = ({
    label,
    options,
    selectedValues,
    onSelectionChange,
    placeholder,
    disabled = false,
    required = false,
    error
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const handleToggle = (option: { value: string; label: string }) => {
        const isSelected = selectedValues.some(item => item.value === option.value);
        if (isSelected) {
            const filtered = selectedValues.filter(item => item.value !== option.value);
            onSelectionChange(filtered);
        } else {
            onSelectionChange([...selectedValues, option]);
        }
    };

    const filteredOptions = options.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="relative">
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
                className={`w-full px-4 py-3 border rounded-xl shadow-sm bg-white text-left cursor-pointer focus:outline-none transition-colors ${disabled
                    ? 'bg-gray-100 border-gray-300 cursor-not-allowed'
                    : error
                        ? 'border-red-300 focus:ring-2 focus:ring-red-500 focus:border-red-300'
                        : 'border-green-200 focus:ring-2 focus:ring-green-500 focus:border-green-300 hover:border-green-300'
                    }`}
                onClick={() => {
                    if (!disabled) {
                        if (!isOpen) {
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
                    <span className={`block truncate ${selectedValues.length === 0 ? 'text-gray-500' : 'text-gray-900'
                        }`}>
                        {selectedValues.length === 0
                            ? placeholder
                            : `${selectedValues.length} öğe seçildi`
                        }
                    </span>

                    <div className="flex items-center gap-1">
                        <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ChevronDown className={`w-5 h-5 ${disabled ? 'text-gray-400' : 'text-green-600'}`} />
                        </motion.div>

                        {/* Clear selections */}
                        {selectedValues.length > 0 && !disabled && (
                            <div
                                role="button"
                                tabIndex={0}
                                aria-label="Seçimleri temizle"
                                className="text-gray-400 hover:text-red-500 focus:outline-none transition-colors cursor-pointer"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectionChange([]);
                                    setIsOpen(false);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        onSelectionChange([]);
                                        setIsOpen(false);
                                    }
                                }}
                            >
                                ✕
                            </div>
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
                        <div className="px-4 py-2 border-b border-green-100">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="🔍 Ara..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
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
                                    const isSelected = selectedValues.some(item => item.value === option.value);
                                    return (
                                        <motion.label
                                            key={option.value}
                                            className="flex items-center px-4 py-2 hover:bg-green-50 cursor-pointer group"
                                            whileHover={{ x: 4 }}
                                            transition={{ duration: 0.15 }}
                                        >
                                            <input
                                                type="checkbox"
                                                className="mr-3 h-4 w-4 text-green-600 focus:ring-green-500 border-green-300 rounded transition-colors"
                                                checked={isSelected}
                                                onChange={() => handleToggle(option)}
                                            />
                                            <span className="text-sm text-gray-700 group-hover:text-green-700 transition-colors">
                                                {option.label}
                                            </span>
                                        </motion.label>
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

export default CustomMultiSelect; 