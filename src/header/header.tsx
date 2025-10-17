import React from 'react';
import DesktopNavbar from '../components/navigation/DesktopNavbar';
import MobileNavbar from '../components/navigation/MobileNavbar';

const Header: React.FC = () => {
    return (
        <header className="w-full shadow-md">
            <DesktopNavbar />
            <MobileNavbar />
        </header>
    );
};

export default Header;
