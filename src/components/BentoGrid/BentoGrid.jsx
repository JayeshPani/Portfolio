import React from 'react';
import { stats } from '../../utils/data';
import { Code2, Database, Palette, Zap } from 'lucide-react';
import './BentoGrid.css';

const BentoGrid = () => {
    return (
        <section className="bento-section">
            <div className="bento-container">
                <div className="bento-grid">
                    {/* Large card - 2x2 with data visualization */}
                    <div className="bento-card bento-large glass-card noise-texture">
                        <h3 className="bento-card-title">Performance Metrics</h3>
                        <div className="data-viz">
                            {stats.map((stat, index) => (
                                <div key={index} className="viz-bar-container">
                                    <div
                                        className="viz-bar"
                                        style={{
                                            height: `${(stat.value.replace('+', '').replace(/\D/g, '') / 10) * 100}%`,
                                            animationDelay: `${index * 0.1}s`
                                        }}
                                    ></div>
                                    <div className="viz-label mono">{stat.label}</div>
                                    <div className="viz-value">{stat.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tall card - 1x2 with Current Focus */}
                    <div className="bento-card bento-tall glass-card">
                        <h3 className="bento-card-title">Current Focus</h3>
                        <div className="focus-content">
                            <div className="mono" style={{ fontSize: '0.625rem', color: 'var(--color-lime)', marginBottom: '1rem' }}>
                                ACTIVELY LEARNING
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div className="focus-item" style={{ padding: '0.75rem', background: 'rgba(204, 255, 0, 0.05)', borderRadius: '0.75rem', border: '1px solid rgba(204, 255, 0, 0.15)' }}>
                                    <div style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.25rem' }}>Deep Learning</div>
                                    <div className="mono" style={{ fontSize: '0.625rem', color: 'var(--color-text-muted)' }}>NEURAL NETWORKS • TRANSFORMERS</div>
                                </div>

                                <div className="focus-item" style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '0.75rem', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
                                    <div style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.25rem' }}>AI Security</div>
                                    <div className="mono" style={{ fontSize: '0.625rem', color: 'var(--color-text-muted)' }}>THREAT DETECTION • ANOMALY ANALYSIS</div>
                                </div>

                                <div className="focus-item" style={{ padding: '0.75rem', background: 'rgba(204, 255, 0, 0.05)', borderRadius: '0.75rem', border: '1px solid rgba(204, 255, 0, 0.15)' }}>
                                    <div style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.25rem' }}>Blockchain Dev</div>
                                    <div className="mono" style={{ fontSize: '0.625rem', color: 'var(--color-text-muted)' }}>SMART CONTRACTS • WEB3</div>
                                </div>
                            </div>

                            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)' }}>
                                <div className="mono" style={{ fontSize: '0.625rem', color: 'var(--color-emerald)', marginBottom: '0.75rem' }}>
                                    TECH STACK
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    <span style={{ padding: '0.375rem 0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>Python</span>
                                    <span style={{ padding: '0.375rem 0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>TensorFlow</span>
                                    <span style={{ padding: '0.375rem 0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>PyTorch</span>
                                    <span style={{ padding: '0.375rem 0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>Solidity</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Accent card - Lime background with black text */}
                    <div className="bento-card bento-accent noise-texture">
                        <Zap size={48} strokeWidth={2} />
                        <h3 className="accent-title">Fast & Efficient</h3>
                        <p className="accent-text">
                            Optimized algorithms delivering real-time insights and predictions
                        </p>
                    </div>

                    {/* Tech stack cards */}
                    <div className="bento-card bento-tech glass-card">
                        <Code2 size={32} color="#ccff00" />
                        <h4 className="tech-title">Full Stack</h4>
                        <p className="tech-desc">Python, Java, JavaScript</p>
                    </div>

                    <div className="bento-card bento-tech glass-card">
                        <Database size={32} color="#10b981" />
                        <h4 className="tech-title">Data Science</h4>
                        <p className="tech-desc">ML, AI, Analytics</p>
                    </div>

                    <div className="bento-card bento-tech glass-card">
                        <Palette size={32} color="#ccff00" />
                        <h4 className="tech-title">Design</h4>
                        <p className="tech-desc">UI/UX, Interfaces</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BentoGrid;
