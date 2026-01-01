import React from 'react';
import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';
import WhatsAppButton from '../UI/WhatsAppButton/WhatsAppButton';
import ScrollToTop from '../UI/ScrollToTop/ScrollToTop';
import SkipLinks from '../UI/SkipLinks/SkipLinks';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <SkipLinks />
            <Navbar />
            <main id="main-content" className="main-content" role="main" tabIndex={-1}>
                {children}
            </main>
            <Footer />
            <WhatsAppButton />
            <ScrollToTop />
        </div>
    );
};

export default Layout; 