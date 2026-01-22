import React from 'react';
import { Search } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const ExploreSection = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Explore Research & Publications
        </h2>
        <p className="text-gray-600 mb-8">
          Search through academic contributions, research projects, and scholarly publications
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Explore research, publications, and academic contributions"
              className="pl-12 pr-4 py-6 w-full rounded-full border-2 border-purple-200 focus:border-purple-400"
            />
          </div>
          <Button className="bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-6 rounded-full">
            Search
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;