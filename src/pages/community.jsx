import React, { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import {
  Calendar,
  Globe,
  Handshake,
  Landmark,
  Users,
} from "lucide-react";
import { communityServiceProjects } from "../data/mock";

const impactStats = [
  {
    label: "Community Service Programs",
    value: "10+",
    icon: Handshake,
  },
  {
    label: "Partner Institutions",
    value: "Government, Education, MSMEs",
    icon: Landmark,
  },
  {
    label: "Focus Areas",
    value: "Health, Education, Economy",
    icon: Globe,
  },
  {
    label: "Active Years",
    value: "2021 - Present",
    icon: Calendar,
  },
];

const categories = [
  "All",
  "Health & Public Services",
  "Education & Schools",
  "MSME & Economic Empowerment",
  "Digital Governance",
  "Community Training",
];

const partners = [
  {
    name: "University of Mataram",
    tag: "UNRAM",
    accent: "from-purple-500 to-pink-500",
  },
  {
    name: "Polda NTB",
    tag: "POLDA",
    accent: "from-indigo-500 to-sky-500",
  },
  {
    name: "Ditjen Dikti",
    tag: "DIKTI",
    accent: "from-amber-500 to-orange-500",
  },
  {
    name: "KEK Mandalika",
    tag: "KEK",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    name: "Schools & Local Communities",
    tag: "COMM",
    accent: "from-rose-500 to-fuchsia-500",
  },
];

const CommunityPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return communityServiceProjects;
    }
    return communityServiceProjects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-24 pb-16 bg-gradient-to-br from-purple-50 via-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Community Service & Social Impact
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Academic community service activities focusing on digital
            transformation, public health systems, MSME empowerment, and
            educational digitalization, conducted in collaboration with
            government institutions and local communities.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((stat) => {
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
                      <p className="text-2xl font-bold text-gray-900">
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
                Community Service Categories
              </h2>
              <p className="text-gray-600">
                Filter academic community service programs by focus area.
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
                    {category}
                  </Button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="text-center text-gray-600 py-12">
              No community service projects available for the selected
              category.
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
                          Impact:
                        </span>{" "}
                        {project.impact}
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
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Partner Institutions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Institutional collaborations that strengthen community engagement
              and measurable social impact.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner) => (
              <Card
                key={partner.name}
                className="border-2 border-purple-100 hover:border-purple-300 transition-colors"
              >
                <CardContent className="p-6 flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${partner.accent} text-white font-bold flex items-center justify-center`}
                  >
                    {partner.tag}
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Partner</p>
                    <p className="text-base font-semibold text-gray-900">
                      {partner.name}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="border-2 border-purple-100 rounded-2xl p-8 bg-white shadow-sm">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              These community service programs demonstrate a commitment to
              applying academic expertise in real-world contexts, supporting
              digital inclusion, public health improvement, and sustainable
              local economic development.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-10 lg:p-14 text-white shadow-2xl">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div>
                <h2 className="text-3xl font-bold mb-3">
                  Open for institutional collaboration, community empowerment
                  programs, and government partnerships.
                </h2>
                <p className="text-purple-100 text-lg">
                  Let us work together to design impactful and sustainable
                  community initiatives.
                </p>
              </div>
              <Button asChild className="bg-white text-purple-600 hover:bg-purple-50">
                <Link href="/contact">Contact for Community Collaboration</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CommunityPage;
