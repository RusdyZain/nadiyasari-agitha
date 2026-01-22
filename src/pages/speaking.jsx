import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { Award, BookOpen, GraduationCap, Users } from "lucide-react";

const speakerRoles = [
  {
    id: 1,
    title: "Keynote Speaker",
    description:
      "Opening addresses that frame strategic academic and policy priorities.",
    icon: Award,
  },
  {
    id: 2,
    title: "Invited Speaker",
    description:
      "Expert lectures for conferences, workshops, and scholarly forums.",
    icon: GraduationCap,
  },
  {
    id: 3,
    title: "Government & Industry Speaker",
    description:
      "Applied insights for public sector transformation and industry partners.",
    icon: Users,
  },
  {
    id: 4,
    title: "International Conferences",
    description:
      "Presentations on global research collaboration and innovation impact.",
    icon: BookOpen,
  },
];

const speakingEngagements = [
  {
    id: 1,
    year: "2025",
    title: "Keynote Speaker - Insight Talks: Literasi Cerdas di Era AI",
    location: "Lombok Raya Hotel",
  },
  {
    id: 2,
    year: "2024",
    title: "Invited Speaker - Mandalika International Multi Conference",
    location: "Aruna Hotel, Lombok",
  },
  {
    id: 3,
    year: "2024",
    title: "Keynote Speaker - Sosialisasi Aplikasi AkuSehat (with Polda NTB)",
    location: "Mataram, West Nusa Tenggara",
  },
  {
    id: 4,
    year: "2023",
    title: "Speaker - Digital Platform NTB Mall for Street Vendors",
    location: "KEK Mandalika",
  },
];

const speakingTopics = [
  "Digital Transformation",
  "Health Information Systems",
  "E-Business & MSME",
  "IT Governance",
  "Education Technology",
  "Artificial Intelligence Literacy",
];

const SpeakingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-24 pb-16 bg-gradient-to-br from-purple-50 via-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Academic Speaking & Public Engagement
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Invited keynote and speaker engagements in national and
            international academic, government, and industry forums.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Speaker Roles
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Positions held across academic, government, and industry stages.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {speakerRoles.map((role) => {
              const Icon = role.icon;
              return (
                <Card
                  key={role.id}
                  className="border-2 border-purple-100 hover:border-purple-300 hover:shadow-lg transition-all"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {role.title}
                    </h3>
                    <p className="text-sm text-gray-600">{role.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-white to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Speaking Engagements
            </h2>
            <p className="text-gray-600">
              Keynotes and invited talks aligned with academic leadership.
            </p>
          </div>
          <div className="border-l-2 border-purple-200 pl-6 space-y-8">
            {speakingEngagements.map((engagement) => (
              <div key={engagement.id} className="relative">
                <span className="absolute -left-[34px] top-1.5 h-3 w-3 rounded-full bg-purple-500" />
                <div className="text-sm font-semibold text-purple-600">
                  {engagement.year}
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  {engagement.title}
                </h3>
                <p className="text-sm text-gray-600">{engagement.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Speaking Topics
            </h2>
            <p className="text-gray-600">
              Thematic areas for keynote sessions, panels, and academic forums.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {speakingTopics.map((topic) => (
              <Badge
                key={topic}
                className="bg-purple-100 text-purple-700 border-purple-200 px-4 py-2 text-sm"
              >
                {topic}
              </Badge>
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
                  Available for keynote speeches, academic seminars, workshops,
                  and public lectures.
                </h2>
                <p className="text-purple-100 text-lg">
                  Invite a speaker focused on evidence-based academic and
                  institutional impact.
                </p>
              </div>
              <Button asChild className="bg-white text-purple-600 hover:bg-purple-50">
                <Link href="/contact">Invite as Speaker</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SpeakingPage;
