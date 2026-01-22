import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, Handshake, Landmark } from "lucide-react";
import { communityServiceProjects } from "../data/mock";

const CommunityService = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Community Service & Social Impact
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Applied research and service initiatives that strengthen public institutions and regional economic resilience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {communityServiceProjects.map((project) => (
            <Card
              key={project.id}
              className="group border-2 border-purple-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300"
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                    {project.year}
                  </Badge>
                  <Handshake className="w-5 h-5 text-purple-500" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                  {project.title}
                </h3>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>{project.year}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Landmark className="w-4 h-4" />
                  <span>{project.funding}</span>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {project.impact}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityService;
