import React from 'react';
import { Card, CardContent } from './ui/card';
import { GraduationCap, Microscope, Rocket, BarChart3 } from 'lucide-react';
import { expertiseAreas } from '../data/mock';

const iconMap = {
  GraduationCap,
  Microscope,
  Rocket,
  BarChart3
};

const ExpertiseCards = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Academic Expertise & Focus Areas
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Specialized knowledge and experience across multiple domains of information technology and digital innovation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {expertiseAreas.map((area) => {
            const IconComponent = iconMap[area.icon];
            return (
              <Card
                key={area.id}
                className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-300 bg-gradient-to-br from-white to-purple-50/30"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComponent className="w-7 h-7 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{area.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{area.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseCards;