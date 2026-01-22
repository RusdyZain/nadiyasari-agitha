import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  BookOpen,
  Briefcase,
  Building2,
  GraduationCap,
  IdCard,
  CheckCircle2
} from "lucide-react";
import { academicIdentity } from "../data/mock";

const AcademicIdentity = () => {
  return (
    <section id="academic-identity" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Academic Identity
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Official academic profile information aligned with institutional records and national lecturer requirements.
          </p>
        </div>

        <Card className="border-2 border-purple-200 shadow-lg">
          <CardContent className="p-8 space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                Academic Profile
              </Badge>
              <span className="text-sm text-gray-500">
                Verified lecturer appointment and affiliation details.
              </span>
            </div>

            <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="rounded-xl bg-purple-50 border border-purple-100 p-4">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-purple-600">
                  <Briefcase className="w-4 h-4" />
                  Functional Position
                </dt>
                <dd className="mt-2 text-gray-900 font-semibold">
                  {academicIdentity.functionalPosition}
                </dd>
              </div>
              <div className="rounded-xl bg-purple-50 border border-purple-100 p-4">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-purple-600">
                  <IdCard className="w-4 h-4" />
                  NIP
                </dt>
                <dd className="mt-2 text-gray-900 font-semibold">
                  {academicIdentity.nip}
                </dd>
              </div>
              <div className="rounded-xl bg-purple-50 border border-purple-100 p-4">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-purple-600">
                  <IdCard className="w-4 h-4" />
                  NIDN
                </dt>
                <dd className="mt-2 text-gray-900 font-semibold">
                  {academicIdentity.nidn}
                </dd>
              </div>
              <div className="rounded-xl bg-purple-50 border border-purple-100 p-4">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-purple-600">
                  <GraduationCap className="w-4 h-4" />
                  Department
                </dt>
                <dd className="mt-2 text-gray-900 font-semibold">
                  {academicIdentity.department}
                </dd>
              </div>
              <div className="rounded-xl bg-purple-50 border border-purple-100 p-4">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-purple-600">
                  <Building2 className="w-4 h-4" />
                  Faculty
                </dt>
                <dd className="mt-2 text-gray-900 font-semibold">
                  {academicIdentity.faculty}
                </dd>
              </div>
              <div className="rounded-xl bg-purple-50 border border-purple-100 p-4">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-purple-600">
                  <Building2 className="w-4 h-4" />
                  Institution
                </dt>
                <dd className="mt-2 text-gray-900 font-semibold">
                  {academicIdentity.institution}
                </dd>
              </div>
            </dl>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-600" />
                Courses Taught
              </h3>
              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                {academicIdentity.courses.map((course) => (
                  <div key={course} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AcademicIdentity;
