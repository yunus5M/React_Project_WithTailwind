import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '../header/header';

const AppRoutes: React.FC = () => {
    return (
        <Router>
            {/* Header her sayfada görünür */}
            <Header />

            <main className="p-4">
                <Routes>
                    /// TODO: Add routes
                </Routes>
            </main>
        </Router>
    );
};

export default AppRoutes;
