import React from 'react';
import { personalInfo, education, methodology } from '../../utils/data';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                {/* Left side - Methodology with numbered list */}
                <div className="methodology-content">
                    <div className="mono section-label">MY APPROACH</div>
                    <h2 className="methodology-title">How I Build Solutions</h2>

                    <div className="methodology-list">
                        {methodology.map((item) => (
                            <div key={item.number} className="methodology-item">
                                <div className="methodology-number">
                                    <span className="mono">{item.number}</span>
                                </div>
                                <div className="methodology-text">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right side - Portrait with glassmorphism overlay */}
                <div className="about-content">
                    <div className="portrait-container">
                        {/* Placeholder portrait - circular */}
                        <div className="portrait-circle">
                            <div className="portrait-initials">JP</div>
                        </div>

                        {/* Glassmorphism testimonial card overlay */}
                        <div className="testimonial-card glass">
                            <div className="mono" style={{ fontSize: '0.625rem', marginBottom: '0.5rem', color: 'var(--color-lime)' }}>
                                EDUCATION
                            </div>
                            <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem', fontWeight: '600' }}>
                                {education.degree}
                            </h4>
                            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                                {education.institution}
                            </p>
                            <div className="mono" style={{ fontSize: '0.625rem', color: 'var(--color-text-muted)' }}>
                                {education.duration}
                            </div>
                        </div>
                    </div>

                    {/* Bio section */}
                    <div className="bio-section">
                        <h3 className="bio-title">About Me</h3>
                        <p className="bio-text">{personalInfo.bio}</p>

                        <div className="contact-tags">
                            <div className="contact-tag glass">
                                <span className="mono">LOCATION</span>
                                <span>{personalInfo.location}</span>
                            </div>
                            <div className="contact-tag glass">
                                <span className="mono">STATUS</span>
                                <span className="status-badge">{personalInfo.status}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
