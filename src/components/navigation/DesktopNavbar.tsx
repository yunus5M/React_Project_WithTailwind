import React, { useState } from 'react';
import { Home, Settings, User, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const DesktopNavbar: React.FC = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const userName = "Ahmet Yılmaz";

    return (
        <nav className="hidden md:flex items-center justify-between justify-center bg-gray-100 p-4 ">
            <div className="flex items-center gap-6  w-[90%] justify-center">
                <NavLink to="/" className="flex items-center gap-1 hover:text-blue-500">
                    <Home size={20} /> Anasayfa
                </NavLink>
                <NavLink to="/profile" className="flex items-center gap-1 hover:text-blue-500">
                    <User size={20} /> Profil
                </NavLink>
                <NavLink to="/settings" className="flex items-center gap-1 hover:text-blue-500">
                    <Settings size={20} /> Ayarlar
                </NavLink>
            </div>

            <div className="relative">
                <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-2 hover:text-blue-500 focus:outline-none"
                >
                    <User size={20} /> {userName}
                </button>

                {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-32 bg-white border rounded-md shadow-lg z-10">
                        <NavLink
                            to="/logout"
                            className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-red-500"
                        >
                            <LogOut size={16} /> Çıkış
                        </NavLink>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default DesktopNavbar;
