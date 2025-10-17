import React, { useState } from 'react';
import { Home, Settings, User, LogOut, Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const MobileNavbar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
    const userName = "Ahmet Yılmaz";

    return (
        <div className="md:hidden bg-gray-100 p-4">
            <div className="flex justify-between items-center">
                <span className="font-bold">{userName}</span>
                <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {isMenuOpen && (
                <nav className="flex flex-col gap-2 mt-2">
                    <NavLink to="/" className="flex items-center gap-2 px-2 py-1 hover:text-blue-500">
                        <Home size={20} /> Anasayfa
                    </NavLink>
                    <NavLink to="/profile" className="flex items-center gap-2 px-2 py-1 hover:text-blue-500">
                        <User size={20} /> Profil
                    </NavLink>
                    <NavLink to="/settings" className="flex items-center gap-2 px-2 py-1 hover:text-blue-500">
                        <Settings size={20} /> Ayarlar
                    </NavLink>

                    <div className="relative">
                        <button
                            onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                            className="flex items-center  w-full px-2 py-1 hover:bg-gray-200 rounded"
                        >
                            <User size={20} />  {userName}
                        </button>
                        {isUserDropdownOpen && (
                            <NavLink
                                to="/logout"
                                className="flex items-center gap-2 px-4 py-2 mt-1 bg-white border rounded shadow hover:bg-gray-100 text-red-500"
                            >
                                <LogOut size={16} /> Çıkış
                            </NavLink>
                        )}
                    </div>
                </nav>
            )}
        </div>
    );
};

export default MobileNavbar;
