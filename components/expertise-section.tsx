'use client';

import { Code2, Database, Smartphone, Layers } from 'lucide-react';

export function ExpertiseSection() {
  const technologies = [
    { name: 'React', category: 'Frontend' },
    { name: 'Next.js', category: 'Framework' },
    { name: 'Angular', category: 'Frontend' },
    { name: 'Vue.js', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: '.NET', category: 'Backend' },
    { name: 'Python', category: 'Backend' },
    { name: 'Java', category: 'Backend' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MySQL', category: 'Database' },
    { name: 'WordPress', category: 'CMS' },
    { name: 'React Native', category: 'Mobile' },
    { name: 'Flutter', category: 'Mobile' },
    { name: 'iOS', category: 'Mobile' },
    { name: 'Android', category: 'Mobile' },
  ];

  const getIcon = (category: string) => {
    switch (category) {
      case 'Frontend':
      case 'Framework':
        return Code2;
      case 'Backend':
        return Layers;
      case 'Database':
        return Database;
      case 'Mobile':
      case 'CMS':
        return Smartphone;
      default:
        return Code2;
    }
  };

  return (
    <section id="expertise" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Expertise
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            We work with cutting-edge technologies to deliver the best solutions
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
          {technologies.map((tech, index) => {
            const Icon = getIcon(tech.category);
            return (
              <div
                key={index}
                className="group bg-white p-6 md:p-8 rounded-xl border-2 border-gray-200 hover:border-blue-600 hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer hover:-translate-y-2"
              >
                <Icon className="w-10 h-10 md:w-12 md:h-12 text-blue-600 mb-3 md:mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1">
                  {tech.name}
                </h3>
                <p className="text-xs md:text-sm text-gray-500">{tech.category}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
