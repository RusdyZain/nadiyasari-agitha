import React, { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { BookOpen, Calendar, Filter, Users } from "lucide-react";
import { publications } from "../data/mock";

const categories = [
  "All",
  "Scopus Indexed",
  "Sinta Indexed",
  "International Conferences"
];

const PublicationsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPublications = useMemo(() => {
    if (activeCategory === "All") {
      return publications;
    }
    return publications.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-24 pb-16 bg-gradient-to-br from-purple-50 via-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Publications
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Peer-reviewed outputs curated for Scopus, Sinta, and international conference indexing standards.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Filter by Indexing Category
              </h2>
              <p className="text-gray-600">
                Select a category to view indexed articles and conference papers.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <Button
                    key={category}
                    type="button"
                    variant="outline"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={
                      isActive
                        ? "border-transparent bg-gradient-to-r from-purple-400 to-pink-400 text-white hover:from-purple-500 hover:to-pink-500"
                        : "border-purple-300 text-purple-600 hover:bg-purple-50"
                    }
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    {category}
                  </Button>
                );
              })}
            </div>
          </div>

          {filteredPublications.length === 0 ? (
            <div className="text-center text-gray-600 py-12">
              No publications available for the selected category.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {filteredPublications.map((publication) => (
                <Card
                  key={publication.id}
                  className="border-2 border-purple-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                        {publication.category}
                      </Badge>
                      <Badge className="bg-white text-purple-600 border-purple-200">
                        {publication.indexing}
                      </Badge>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900">
                      {publication.title}
                    </h3>

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4 text-purple-500" />
                      <span>{publication.authors}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{publication.year}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        <span>{publication.venue}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PublicationsPage;
