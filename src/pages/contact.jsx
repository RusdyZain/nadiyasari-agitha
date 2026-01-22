import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { toast } from "../hooks/use-toast";
import {
  BookOpen,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Send,
  Users,
} from "lucide-react";
import { profileData, socialProfiles } from "../data/mock";

const purposeOptions = [
  "Research Collaboration",
  "Speaking Invitation",
  "Academic Partnership",
  "Other",
];

const iconMap = {
  GraduationCap,
  BookOpen,
  FileText,
  Users,
};

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    institution: "",
    email: "",
    purpose: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePurposeChange = (value) => {
    setFormData((prev) => ({ ...prev, purpose: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    toast({
      title: "Message sent",
      description:
        "Thank you for reaching out. Your message will be reviewed shortly.",
    });
    setFormData({
      fullName: "",
      institution: "",
      email: "",
      purpose: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-24 pb-16 bg-gradient-to-br from-purple-50 via-pink-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Contact & Academic Collaboration
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            For academic collaboration, research partnerships, speaking
            engagements, and institutional cooperation.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_1fr] gap-10">
          <div className="space-y-8">
            <Card className="border-2 border-purple-100">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-purple-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-base font-semibold text-gray-900">
                      {profileData.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-purple-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Institution</p>
                    <p className="text-base font-semibold text-gray-900">
                      {profileData.institution}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-purple-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="text-base font-semibold text-gray-900">
                      {profileData.location}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Academic Profiles
              </h2>
              <div className="flex flex-wrap gap-3">
                {socialProfiles.map((profile) => {
                  const Icon = iconMap[profile.icon];
                  return (
                    <Button
                      key={profile.name}
                      asChild
                      variant="outline"
                      className="border-purple-200 text-purple-700 hover:bg-purple-50"
                    >
                      <a
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {Icon ? <Icon className="w-4 h-4" /> : null}
                        {profile.name}
                      </a>
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>

          <Card className="border-2 border-purple-100">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Send a Collaboration Request
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="institution">Institution / Organization</Label>
                    <Input
                      id="institution"
                      name="institution"
                      value={formData.institution}
                      onChange={handleChange}
                      placeholder="Your institution"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Purpose</Label>
                    <Select
                      value={formData.purpose}
                      onValueChange={handlePurposeChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select purpose" />
                      </SelectTrigger>
                      <SelectContent>
                        {purposeOptions.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share details about your collaboration request."
                    rows={6}
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  Send Message
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-500">
            This website serves as an academic portfolio and professional
            profile.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
