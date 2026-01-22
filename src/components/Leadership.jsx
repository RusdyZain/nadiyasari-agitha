import React from 'react';
import { Button } from './ui/button';
import { CheckCircle2 } from 'lucide-react';
import { leadershipHighlights } from '../data/mock';

const Leadership = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-purple-100 rounded-full text-purple-700 text-sm font-medium">
              Leadership & Impact
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Academic Leadership & Public Engagement
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Contributing to academic excellence through leadership roles, international speaking engagements, and strategic partnerships in education and technology.
            </p>

            <ul className="space-y-4">
              {leadershipHighlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{highlight}</span>
                </li>
              ))}
            </ul>

            <Button className="bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-6 text-lg mt-6">
              View Speaking Engagements
            </Button>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-purple-200">
              <img
                src="https://images.unsplash.com/photo-1762968269894-1d7e1ce8894e"
                alt="Conference Speaking"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;