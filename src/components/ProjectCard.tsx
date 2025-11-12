import type { Project } from '../types';
import './ProjectCard.css';

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

export const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
  return (
    <div className="project-card" onClick={onClick}>
      <div 
        className="project-card-image" 
        style={{ background: project.imageGradient }}
      >
        <div className="project-card-overlay">
          <span className="view-details">View Details</span>
        </div>
      </div>
      <div className="project-card-content">
        <h3 className="project-name">{project.name}</h3>
        <div className="project-info">
          <span className="project-config">{project.configuration}</span>
          <span className="project-divider">•</span>
          <span className="project-location">{project.location}</span>
        </div>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-description">{project.description}</p>
      </div>
    </div>
  );
};
