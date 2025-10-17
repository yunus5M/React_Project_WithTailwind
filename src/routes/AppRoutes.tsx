import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from '../header/header';
import Login from '../pages/Login';


const RoutesWithLayout: React.FC = () => {
    const location = useLocation();
    const hideHeader = location.pathname === '/login';

    return (
        <>
            {!hideHeader && <Header />}
            <Routes>
                <Route path="/login" element={<Login />} />
            </Routes>
        </>
    );
}

const AppRoutes: React.FC = () => {
    return (
        <Router>
            <RoutesWithLayout />
        </Router>
    );
};

export default AppRoutes;
