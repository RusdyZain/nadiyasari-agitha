import React from 'react';
import Link from "next/link";
import { Button } from './ui/button';
import { Card } from './ui/card';
import { BookOpen, Lightbulb, Users } from 'lucide-react';
import { profileData } from '../data/mock';

const Hero = () => {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-white -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-purple-100 rounded-full text-purple-700 text-sm font-medium">
                {profileData.institution}
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                {profileData.tagline}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                {profileData.description}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                className="bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-6 text-lg"
              >
                <a
                  href="https://docs.google.com/document/d/1bYo7rj_l_dL0-VMOlhemWkM5c0O8vY81/edit?usp=sharing&ouid=108859602331194458341&rtpof=true&sd=true"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download CV
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-purple-300 text-purple-600 hover:bg-purple-50 px-8 py-6 text-lg"
              >
                <Link href="/#academic-identity">Academic Profile</Link>
              </Button>
            </div>
          </div>

          {/* Right Column - Profile Image with Stats */}
          <div className="relative">
            <div className="relative max-w-md mx-auto">
              {/* Decorative dotted circle */}
              <div className="absolute inset-0 border-4 border-dashed border-purple-300 rounded-full scale-105"></div>
              
              {/* Profile Image */}
              <div className="relative rounded-full overflow-hidden border-8 border-white shadow-2xl aspect-square">
                <img
                  src={profileData.heroImage}
                  alt={profileData.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Stats Cards */}
              <div className="hidden sm:block">
                <Card className="absolute -top-4 -left-4 p-4 bg-white shadow-lg border-2 border-purple-200 hover:scale-105 transition-transform">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <BookOpen className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Scopus Publications</p>
                      <p className="text-xl font-bold text-gray-900">10+</p>
                    </div>
                  </div>
                </Card>

                <Card className="absolute top-1/4 -right-8 p-4 bg-white shadow-lg border-2 border-pink-200 hover:scale-105 transition-transform">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-pink-100 rounded-lg">
                      <Lightbulb className="w-5 h-5 text-pink-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Research Projects</p>
                      <p className="text-xl font-bold text-gray-900">15+</p>
                    </div>
                  </div>
                </Card>

                <Card className="absolute bottom-8 -left-8 p-4 bg-white shadow-lg border-2 border-purple-200 hover:scale-105 transition-transform">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Users className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Community Programs</p>
                      <p className="text-xl font-bold text-gray-900">12+</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            <div className="mt-6 grid gap-3 max-w-md mx-auto sm:hidden">
              <Card className="p-4 bg-white shadow-lg border-2 border-purple-200">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Scopus Publications</p>
                    <p className="text-xl font-bold text-gray-900">10+</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-white shadow-lg border-2 border-pink-200">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-pink-100 rounded-lg">
                    <Lightbulb className="w-5 h-5 text-pink-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Research Projects</p>
                    <p className="text-xl font-bold text-gray-900">15+</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-white shadow-lg border-2 border-purple-200">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Community Programs</p>
                    <p className="text-xl font-bold text-gray-900">12+</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
