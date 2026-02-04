import React from 'react';
import { skills, achievements } from '../../utils/data';
import { Trophy, Award, Star } from 'lucide-react';
import './Skills.css';

const Skills = () => {
    const getIcon = (iconName) => {
        const icons = { Trophy, Award, Star };
        const Icon = icons[iconName] || Star;
        return <Icon size={24} />;
    };

    return (
        <section id="skills" className="skills-section">
            <div className="skills-container">
                <div className="skills-header">
                    <div className="mono section-label" style={{ color: 'var(--color-lime)' }}>EXPERTISE</div>
                    <h2 className="skills-title">Skills & Technologies</h2>
                </div>

                <div className="skills-content">
                    {/* Programming Languages */}
                    <div className="skill-category">
                        <h3 className="category-title">Programming Languages</h3>
                        <div className="skills-grid">
                            {skills.languages.map((skill, index) => (
                                <div key={index} className="skill-card glass float-anim" style={{ animationDelay: `${index * 0.1}s` }}>
                                    <div className="skill-orb"></div>
                                    <div className="skill-info">
                                        <h4 className="skill-name">{skill.name}</h4>
                                        <div className="skill-bar">
                                            <div
                                                className="skill-progress"
                                                style={{ width: `${skill.proficiency}%` }}
                                            ></div>
                                        </div>
                                        <span className="mono skill-percentage">{skill.proficiency}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Domains */}
                    <div className="skill-category">
                        <h3 className="category-title">Domains & Specializations</h3>
                        <div className="skills-grid">
                            {skills.domains.map((skill, index) => (
                                <div key={index} className="skill-card glass float-slow" style={{ animationDelay: `${index * 0.15}s` }}>
                                    <div className="skill-orb emerald"></div>
                                    <div className="skill-info">
                                        <h4 className="skill-name">{skill.name}</h4>
                                        <div className="skill-bar">
                                            <div
                                                className="skill-progress emerald-progress"
                                                style={{ width: `${skill.proficiency}%` }}
                                            ></div>
                                        </div>
                                        <span className="mono skill-percentage">{skill.proficiency}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tools */}
                    <div className="skill-category">
                        <h3 className="category-title">Tools & Frameworks</h3>
                        <div className="tools-grid">
                            {skills.tools.map((tool, index) => (
                                <div key={index} className="tool-badge glass">
                                    <span>{tool.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Achievements */}
                    <div className="skill-category">
                        <h3 className="category-title">Achievements & Recognition</h3>
                        <div className="achievements-grid">
                            {achievements.map((achievement, index) => (
                                <div key={index} className="achievement-card glass-card">
                                    <div className="achievement-icon">
                                        {getIcon(achievement.icon)}
                                    </div>
                                    <div className="achievement-content">
                                        <h4 className="achievement-title">{achievement.title}</h4>
                                        <div className="achievement-position">{achievement.position}</div>
                                        {achievement.description && (
                                            <p className="achievement-desc">{achievement.description}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
