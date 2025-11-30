'use client';

import { Target, Users, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function AboutSection() {
  const beliefs = [
    {
      icon: Target,
      title: 'Quality First',
      description: 'We never compromise on quality. Every project is crafted with precision and attention to detail.',
    },
    {
      icon: Users,
      title: 'Client Focused',
      description: 'Your success is our success. We work closely with you to understand and exceed your expectations.',
    },
    {
      icon: Award,
      title: 'Innovation',
      description: 'We stay ahead of the curve, using the latest technologies and best practices in every project.',
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About Us
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Hexaloop is a global software company specializing in innovative digital solutions.
            We help businesses transform their ideas into successful digital products through
            cutting-edge technology and creative expertise.
          </p>
        </div>

        <div className="mb-12 md:mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8 md:mb-12">
            Our Core Values
          </h3>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {beliefs.map((belief, index) => (
              <Card
                key={index}
                className="border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-xl group"
              >
                <CardContent className="p-6 md:p-8 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <belief.icon className="w-8 h-8 md:w-10 md:h-10 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                    {belief.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {belief.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
