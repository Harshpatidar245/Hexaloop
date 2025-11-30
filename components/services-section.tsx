'use client';

import { Globe, Search, Smartphone, Palette, Code, Database } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function ServicesSection() {
  const services = [
    {
      icon: Globe,
      title: 'Website Design',
      description: 'Beautiful, responsive websites that captivate your audience and drive conversions.',
    },
    {
      icon: Search,
      title: 'SEO & Digital Marketing',
      description: 'Boost your online visibility and reach your target audience effectively.',
    },
    {
      icon: Smartphone,
      title: 'Mobile Application',
      description: 'Native and cross-platform mobile apps that deliver exceptional user experiences.',
    },
    {
      icon: Palette,
      title: 'Graphics & Multimedia',
      description: 'Creative design solutions that bring your brand to life with visual impact.',
    },
    {
      icon: Code,
      title: 'Web Application Development',
      description: 'Robust, scalable web applications built with the latest technologies.',
    },
    {
      icon: Database,
      title: 'Content Management System',
      description: 'Easy-to-use CMS solutions that put you in control of your content.',
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group cursor-pointer"
            >
              <CardContent className="p-6 md:p-8">
                <div className="mb-4">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <service.icon className="w-7 h-7 md:w-8 md:h-8 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
