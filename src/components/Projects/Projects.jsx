import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import { projects } from '../../utils/data';
import './Projects.css';

const Projects = () => {
    const [filter, setFilter] = useState('All');
    const categories = ['All', 'Machine Learning', 'Cybersecurity'];

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(project => project.category === filter);

    return (
        <section id="projects" className="projects-section grid-pattern">
            <div className="projects-container">
                <div className="projects-header">
                    <div>
                        <div className="mono section-label" style={{ color: 'var(--color-lime)' }}>PORTFOLIO</div>
                        <h2 className="projects-title">Featured Projects</h2>
                        <p className="projects-subtitle">
                            A showcase of machine learning and cybersecurity solutions
                        </p>
                    </div>

                    {/* Filter buttons */}
                    <div className="projects-filter">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`filter-btn ${filter === category ? 'active' : ''}`}
                                onClick={() => setFilter(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
