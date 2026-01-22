import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ShieldCheck } from "lucide-react";
import { intellectualProperty } from "../data/mock";

const IntellectualProperty = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Intellectual Property & Innovation
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Granted intellectual property outputs that demonstrate applied innovation and institutional contribution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {intellectualProperty.map((item) => (
            <Card
              key={item.id}
              className="border-2 border-purple-200 bg-white/90 hover:shadow-xl transition-all duration-300"
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto">
                  <ShieldCheck className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                  {item.status}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntellectualProperty;
