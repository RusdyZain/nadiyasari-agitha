import React from "react";
import { Card, CardContent } from "./ui/card";
import { GraduationCap } from "lucide-react";
import { educationTimeline } from "../data/mock";

const EducationTimeline = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Education Timeline
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Formal academic qualifications supporting teaching, research, and institutional leadership.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 top-0 h-full w-0.5 bg-purple-200"></div>
          <div className="space-y-8">
            {educationTimeline.map((item) => (
              <div key={item.id} className="relative pl-12">
                <div className="absolute left-0 top-1">
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-purple-300 flex items-center justify-center shadow-sm">
                    <GraduationCap className="w-4 h-4 text-purple-600" />
                  </div>
                </div>
                <Card className="border-2 border-purple-200 bg-white/90 shadow-lg">
                  <CardContent className="p-6 space-y-2">
                    <p className="text-sm font-semibold text-purple-600">
                      {item.years}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900">
                      {item.degree}
                    </h3>
                    <p className="text-gray-600">{item.institution}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationTimeline;
