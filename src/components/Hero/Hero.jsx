import React from 'react';
import Scene3D from './Scene3D';
import { personalInfo } from '../../utils/data';
import './Hero.css';

const Hero = () => {
    const scrollToContact = () => {
        const element = document.getElementById('contact');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const scrollToProjects = () => {
        const element = document.getElementById('projects');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero-section grid-pattern">
            <div className="hero-container">
                {/* Left side - Giant typography */}
                <div className="hero-content">
                    <div className="mono hero-label">{personalInfo.title}</div>

                    <h1 className="hero-title">
                        <span className="gradient-text italic">Jayesh Pani</span>
                    </h1>

                    <p className="hero-subtitle">
                        M.Tech Student specializing in Machine Learning, Data Science, and AI-driven solutions.
                        Transforming data into actionable insights and building the future of intelligent applications.
                    </p>

                    <div className="hero-cta">
                        <button className="neon-button" onClick={scrollToContact}>
                            Let's Connect
                        </button>
                        <button className="white-button" onClick={scrollToProjects}>
                            View Projects
                        </button>
                    </div>
                </div>

                {/* Right side - Interactive 3D scene */}
                <div className="hero-3d-container">
                    <Scene3D />

                    {/* Floating glassmorphism mockup shell */}
                    <div className="hero-mockup">
                        <div className="mockup-card float-anim glass" style={{ animationDelay: '0s' }}>
                            <div className="mockup-text">
                                <div className="mono" style={{ fontSize: '0.5rem', marginBottom: '0.25rem', color: 'var(--color-lime)' }}>AVAILABLE FOR</div>
                                <div style={{ fontSize: '0.75rem', fontWeight: '600' }}>Internships & Projects</div>
                            </div>
                        </div>

                        <div className="mockup-card float-anim glass" style={{ animationDelay: '1s' }}>
                            <div className="mockup-text">
                                <div className="mono" style={{ fontSize: '0.5rem', marginBottom: '0.25rem', color: 'var(--color-emerald)' }}>STUDYING AT</div>
                                <div style={{ fontSize: '0.75rem', fontWeight: '600' }}>VIT M.Tech CSE</div>
                            </div>
                        </div>

                        {/* AI Cursor label */}
                        <div className="ai-cursor-label">
                            <div className="cursor-dot"></div>
                            <span className="mono">AI ACTIVE</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
