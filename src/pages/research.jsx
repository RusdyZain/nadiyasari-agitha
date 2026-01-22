import React, { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import {
  ArrowRight,
  BookOpen,
  DollarSign,
  FileText,
  Microscope,
} from "lucide-react";
import { publications } from "../data/mock";

const researchStats = [
  {
    label: "Total Research Projects",
    value: "15+",
    icon: Microscope,
  },
  {
    label: "Scopus Indexed Publications",
    value: "10+",
    icon: BookOpen,
  },
  {
    label: "Sinta Indexed Journals",
    value: "S2 - S4",
    icon: FileText,
  },
  {
    label: "Funded by",
    value: "LPPM, Ditjen Dikti, Kedaireka",
    icon: DollarSign,
    valueClassName: "text-base font-semibold",
  },
];

const researchCategories = [
  "All",
  "Education Technology",
  "Health Information Systems",
  "Digital Marketing & E-Commerce",
  "IT Governance",
  "Smart Village & MSME",
];

const researchProjects = [
  {
    id: 1,
    year: "2025",
    title: "OBE-Based Learning Portfolio Information System",
    funding: "LPPM Universitas Mataram",
    focus: "Outcome-Based Education, Academic Information Systems",
    category: "Education Technology",
  },
  {
    id: 2,
    year: "2024",
    title: "Digital Stunting Monitoring Information System",
    funding: "LPPM Universitas Mataram",
    focus: "Health Informatics, Public Health",
    category: "Health Information Systems",
  },
  {
    id: 3,
    year: "2023",
    title: "One Stop Digital Collaborative Marketing Platform - Mandalika",
    funding: "Ditjen Dikti (Kedaireka)",
    focus: "E-Commerce, Local Wisdom",
    category: "Digital Marketing & E-Commerce",
  },
  {
    id: 4,
    year: "2023",
    title: "COBIT-Based IT Governance Maturity Assessment",
    funding: "University of Mataram",
    focus: "IT Governance, Digital Transformation",
    category: "IT Governance",
  },
  {
    id: 5,
    year: "2022",
    title: "Smart Village Data Hub for MSME Empowerment",
    funding: "LPPM Universitas Mataram",
    focus: "Smart Village, MSME Digitalization",
    category: "Smart Village & MSME",
  },
  {
    id: 6,
    year: "2021",
    title: "Learning Analytics Dashboard for Outcome-Based Curriculum",
    funding: "Internal Research Grant",
    focus: "Education Technology, Learning Analytics",
    category: "Education Technology",
  },
];

const ResearchPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return researchProjects;
    }
    return researchProjects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  const highlightedPublications = publications.slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-24 pb-16 bg-gradient-to-br from-purple-50 via-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Research & Scholarly Contributions
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Research activities focusing on information systems, digital
            transformation, e-business, health informatics, and education
            technology, supported by national and international funding.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {researchStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.label}
                  className="border-2 border-purple-100 hover:border-purple-300 transition-colors"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                      <p
                        className={`text-2xl font-bold text-gray-900 ${
                          stat.valueClassName || ""
                        }`}
                      >
                        {stat.value}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Research Categories
              </h2>
              <p className="text-gray-600">
                Filter research projects by thematic area.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {researchCategories.map((category) => {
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
                    {category}
                  </Button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="text-center text-gray-600 py-12">
              No research projects available for the selected category.
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <Card
                  key={project.id}
                  className="border-2 border-purple-100 hover:border-purple-300 hover:shadow-lg transition-all"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                        {project.category}
                      </Badge>
                      <Badge className="bg-white text-purple-600 border-purple-200">
                        {project.year}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {project.title}
                    </h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>
                        <span className="font-semibold text-gray-900">
                          Funding:
                        </span>{" "}
                        {project.funding}
                      </p>
                      <p>
                        <span className="font-semibold text-gray-900">
                          Focus:
                        </span>{" "}
                        {project.focus}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Publications Highlight
              </h2>
              <p className="text-gray-600 max-w-2xl">
                Recent scholarly outputs aligned with Scopus, Sinta, and
                international conference venues.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="border-purple-300 text-purple-600"
            >
              <Link href="/publications">
                View All Publications
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {highlightedPublications.map((publication) => (
              <Card
                key={publication.id}
                className="border-2 border-purple-100 hover:border-purple-300 transition-colors"
              >
                <CardContent className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                      {publication.category}
                    </Badge>
                    <Badge className="bg-white text-purple-600 border-purple-200">
                      {publication.year}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {publication.title}
                  </h3>
                  <p className="text-sm text-gray-600">{publication.authors}</p>
                  <p className="text-sm text-gray-500">{publication.venue}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-10 lg:p-14 text-white shadow-2xl">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div>
                <h2 className="text-3xl font-bold mb-3">
                  Interested in research collaboration or joint publications?
                </h2>
                <p className="text-purple-100 text-lg">
                  Let us connect for interdisciplinary research initiatives and
                  impactful scholarly output.
                </p>
              </div>
              <Button asChild className="bg-white text-purple-600 hover:bg-purple-50">
                <Link href="/contact">Contact for Research Collaboration</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ResearchPage;
