import React from 'react';
import { Project } from './types';

interface ProjectCardProps {
  project: Project;
}

const ArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
);

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 flex flex-col group hover:border-lime-400/50 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-lime-400/10">
      <div className="flex-grow">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="bg-lime-400/10 text-lime-300 text-xs font-semibold px-2.5 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-gray-100 mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
      </div>
      <div className="mt-6">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-lime-400 font-semibold group"
        >
          View Project
          <ArrowIcon />
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;