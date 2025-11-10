import React from 'react';
import { projects, contact, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from './constants';
import { Project } from './types';
import ProjectCard from './ProjectCard';

const App: React.FC = () => {
  return (
    <div className="bg-[#191919] text-gray-200 min-h-screen font-sans antialiased">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* Header Section */}
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-lime-300 to-green-400">
              {contact.name}
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            A passionate developer building innovative and impactful web applications. Below is a selection of my hosted projects.
          </p>
          <div className="flex justify-center items-center space-x-6">
            <a href={`mailto:${contact.email}`} className="text-gray-400 hover:text-lime-400 transition-colors duration-300 flex items-center space-x-2">
              <MailIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Email</span>
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-lime-400 transition-colors duration-300 flex items-center space-x-2">
              <GithubIcon className="w-5 h-5" />
               <span className="hidden sm:inline">GitHub</span>
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-lime-400 transition-colors duration-300 flex items-center space-x-2">
              <LinkedinIcon className="w-5 h-5" />
               <span className="hidden sm:inline">LinkedIn</span>
            </a>
             <div className="text-gray-400 flex items-center space-x-2">
                <PhoneIcon className="w-5 h-5 text-lime-400" />
                <span className="hidden sm:inline">{contact.phone}</span>
            </div>
          </div>
        </header>

        {/* Projects Grid Section */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12 relative inline-block left-1/2 -translate-x-1/2">
            Hosted Projects
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-lime-400 rounded-full"></span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project: Project, index: number) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="text-center py-8 border-t border-gray-800">
        <p className="text-gray-500">&copy; {new Date().getFullYear()} {contact.name}. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;