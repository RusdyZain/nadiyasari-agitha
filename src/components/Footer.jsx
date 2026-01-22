import React from "react";
import Link from "next/link";
import { Mail, MapPin, GraduationCap, BookOpen, FileText, Users } from "lucide-react";
import { profileData } from "../data/mock";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Column */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold mb-4">About</h3>
            <p className="text-sm leading-relaxed">
              {profileData.title} at {profileData.institution}, dedicated to advancing digital innovation through research and education.
            </p>
          </div>

          {/* Academic Work Column */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold mb-4">Academic Work</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/research" className="hover:text-purple-400 transition-colors text-sm">
                  Research Projects
                </Link>
              </li>
              <li>
                <Link href="/publications" className="hover:text-purple-400 transition-colors text-sm">
                  Publications
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-purple-400 transition-colors text-sm">
                  Community Service
                </Link>
              </li>
              <li>
                <Link href="/speaking" className="hover:text-purple-400 transition-colors text-sm">
                  Speaking Engagements
                </Link>
              </li>
            </ul>
          </div>

          {/* Research Profiles Column */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold mb-4">Research Profiles</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-purple-400 transition-colors text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GraduationCap className="w-4 h-4" />
                  Google Scholar
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-purple-400 transition-colors text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BookOpen className="w-4 h-4" />
                  Scopus
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-purple-400 transition-colors text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="w-4 h-4" />
                  Sinta
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-purple-400 transition-colors text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Users className="w-4 h-4" />
                  ResearchGate
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center gap-2 hover:text-purple-400 transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  {profileData.email}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{profileData.location}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
