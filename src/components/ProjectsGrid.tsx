import { useState } from 'react';
import type { Project } from '../types';
import { ProjectCard } from './ProjectCard';
import './ProjectsGrid.css';

interface ProjectsGridProps {
  projects: Project[];
}

export const ProjectsGrid = ({ projects }: ProjectsGridProps) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const locations = ['all', ...new Set(projects.map(p => p.location))];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.location === filter);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Premium Projects</h2>
          <p className="section-subtitle">
            Unmissable Stature, Incomparable Living
          </p>
        </div>

        <div className="filter-bar">
          {locations.map(location => (
            <button
              key={location}
              className={`filter-btn ${filter === location ? 'active' : ''}`}
              onClick={() => setFilter(location)}
            >
              {location === 'all' ? 'All Projects' : location}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => handleProjectClick(project)}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div 
              className="modal-image"
              style={{ background: selectedProject.imageGradient }}
            />
            <div className="modal-body">
              <h2>{selectedProject.name}</h2>
              <div className="modal-info">
                <span className="modal-config">{selectedProject.configuration}</span>
                <span>•</span>
                <span className="modal-location">{selectedProject.location}</span>
              </div>
              <p className="modal-tagline">{selectedProject.tagline}</p>
              <p className="modal-description">{selectedProject.description}</p>
              <div className="modal-features">
                <h3>Key Features</h3>
                <ul>
                  {selectedProject.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
              <button className="btn-primary">Contact Us</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
