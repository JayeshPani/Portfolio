import React, { useState } from 'react';
import { personalInfo } from '../../utils/data';
import { Linkedin, Github, Mail, ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer = () => {

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer id="contact" className="footer-section">
            {/* Massive watermark text */}
            <div className="footer-watermark">PANI</div>

            <div className="footer-container">
                {/* CTA Section */}
                <div className="footer-cta">
                    <h2 className="footer-cta-title">Let's Build Something Amazing</h2>
                    <p className="footer-cta-subtitle">
                        Available for internships, projects, and collaborations
                    </p>

                    {/* Contact Form */}
                    <form
                        className="contact-form glass"
                        action="https://formsubmit.co/jayeshpani14@gmail.com"
                        method="POST"
                    >
                        {/* FormSubmit Configuration */}
                        <input type="hidden" name="_subject" value="New Portfolio Contact!" />
                        <input type="hidden" name="_captcha" value="false" />
                        <input type="hidden" name="_template" value="table" />
                        <input type="text" name="_honey" style={{ display: 'none' }} />

                        <div className="form-row">
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                required
                                className="form-input"
                            />
                        </div>
                        <textarea
                            name="message"
                            placeholder="Your Message"
                            required
                            className="form-textarea"
                            rows="4"
                        ></textarea>
                        <button type="submit" className="neon-button footer-submit">
                            Send Message
                        </button>
                    </form>

                    {/* OR Divider */}
                    <div className="footer-divider">
                        <span className="mono">OR REACH OUT DIRECTLY</span>
                    </div>

                    {/* Contact info */}
                    <div className="contact-info">
                        <a href={`mailto:${personalInfo.email}`} className="contact-link glass">
                            <Mail size={20} />
                            <span>{personalInfo.email}</span>
                        </a>
                        <div className="contact-link glass">
                            <span className="mono">PHONE</span>
                            <span>{personalInfo.phone}</span>
                        </div>
                    </div>
                </div>

                {/* Footer bottom - 3 columns */}
                <div className="footer-bottom">
                    <div className="footer-column">
                        <h4 className="footer-column-title">Quick Links</h4>
                        <div className="footer-links">
                            <a onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="footer-link">About</a>
                            <a onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="footer-link">Projects</a>
                            <a onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })} className="footer-link">Skills</a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-column-title">Connect</h4>
                        <div className="social-icons">
                            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon">
                                <Linkedin size={20} />
                            </a>
                            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-icon">
                                <Github size={20} />
                            </a>
                            <a href={`mailto:${personalInfo.email}`} className="social-icon">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <div className="footer-copyright mono">
                            © 2026 JAYESH PANI
                            <br />
                            ALL RIGHTS RESERVED
                        </div>
                    </div>
                </div>

                {/* Back to top button */}
                <button className="back-to-top glass" onClick={scrollToTop} aria-label="Back to top">
                    <ArrowUp size={24} />
                </button>
            </div>
        </footer>
    );
};

export default Footer;
