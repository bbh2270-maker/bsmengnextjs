'use client';

import { useState } from 'react';
import { MapPin, Users, Clock, Briefcase, Filter } from 'lucide-react';
import { PROJECTS } from '@/lib/constants';

const SECTORS = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.sector)))];

export default function ProjectsGrid() {
  const [activeSector, setActiveSector] = useState('All');

  const filteredProjects = activeSector === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.sector === activeSector);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Filter Buttons */}
        <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-hide">
          <Filter className="w-4 h-4 text-gray-400 shrink-0 mr-1" />
          {SECTORS.map((sector) => (
            <button
              key={sector}
              onClick={() => setActiveSector(sector)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeSector === sector
                  ? 'bg-accent text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {sector}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article key={project.id} className="card overflow-hidden group">
              <div className="h-3 bg-gradient-to-r from-accent to-accent-light" />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                    {project.sector}
                  </span>
                  <span className="text-xs text-gray-400">{project.year}</span>
                </div>

                <h3 className="text-lg font-bold text-navy-900 mb-2 line-clamp-2">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 mb-1 font-medium">{project.client}</p>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                    {project.location}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Users className="w-3.5 h-3.5 text-accent shrink-0" />
                    {project.workers}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Clock className="w-3.5 h-3.5 text-accent shrink-0" />
                    {project.duration}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.services.map((service) => (
                    <span key={service} className="text-[10px] px-2 py-0.5 rounded bg-gray-100 text-gray-500 font-medium">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No projects found in this sector.</p>
          </div>
        )}
      </div>
    </section>
  );
}
