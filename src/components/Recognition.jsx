import React from 'react';
import { Card, CardContent } from './ui/card';
import { Award, Trophy, Star } from 'lucide-react';
import { recognitions } from '../data/mock';

const iconMap = [Award, Trophy, Star];

const Recognition = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Academic Recognition & Awards
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Honored for excellence in research, teaching, and contributions to academic community
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {recognitions.map((recognition, index) => {
            const IconComponent = iconMap[index % iconMap.length];
            return (
              <Card
                key={recognition.id}
                className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-300 bg-white"
              >
                <CardContent className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <IconComponent className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{recognition.title}</h3>
                  <p className="text-purple-600 font-semibold">{recognition.year}</p>
                  <p className="text-sm text-gray-500">{recognition.organization}</p>
                  <p className="text-gray-600 leading-relaxed">{recognition.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Recognition;