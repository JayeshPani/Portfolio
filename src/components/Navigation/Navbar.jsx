import React, { useState, useEffect } from 'react';
import { personalInfo } from '../../utils/data';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMobileMenuOpen(false);
        }
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                {/* Logo - Lime box with black initial */}
                <div className="navbar-logo">
                    <div className="logo-box">J</div>
                </div>

                {/* Desktop Navigation - Pill-shaped glassmorphism bar */}
                <div className="navbar-links-wrapper">
                    <div className="navbar-links">
                        <a onClick={() => scrollToSection('about')} className="nav-link">About</a>
                        <a onClick={() => scrollToSection('projects')} className="nav-link">Projects</a>
                        <a onClick={() => scrollToSection('skills')} className="nav-link">Skills</a>
                        <a onClick={() => scrollToSection('contact')} className="nav-link">Contact</a>
                    </div>
                </div>

                {/* Right side - System status + CTA button */}
                <div className="navbar-actions">
                    <div className="system-status">
                        <div className="status-dot"></div>
                        <span>{personalInfo.status}</span>
                    </div>
                    <button className="white-button" onClick={() => scrollToSection('contact')}>
                        Get In Touch
                    </button>
                </div>

                {/* Mobile hamburger menu */}
                <button
                    className="mobile-menu-button"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="mobile-menu glass">
                    <a onClick={() => scrollToSection('about')} className="mobile-nav-link">About</a>
                    <a onClick={() => scrollToSection('projects')} className="mobile-nav-link">Projects</a>
                    <a onClick={() => scrollToSection('skills')} className="mobile-nav-link">Skills</a>
                    <a onClick={() => scrollToSection('contact')} className="mobile-nav-link">Contact</a>
                    <button className="neon-button" onClick={() => scrollToSection('contact')}>
                        Get In Touch
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
