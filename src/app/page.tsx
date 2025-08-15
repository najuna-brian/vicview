import Image from "next/image";
import Link from "next/link";
import { Calendar, Users, Award, BookOpen, Phone, Mail, MapPin } from "lucide-react";
import Hero from "@/components/Hero";
import AnnouncementSlider from "@/components/AnnouncementSlider";
import { getContentData, getSiteSettings } from "@/lib/utils";

export default async function HomePage() {
  let announcements = getContentData("announcements");
  let news = getContentData("news");
  if (!Array.isArray(announcements)) announcements = announcements ? [announcements] : [];
  if (!Array.isArray(news)) news = news ? [news] : [];
  const settings = getSiteSettings();

  // For AnnouncementSlider, use its own data (no prop)
  const recentNews = news.slice(0, 3);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Announcements Section */}
      <section className="py-4 bg-[#7A0026]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnnouncementSlider />
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#002147] mb-6">
                Welcome to Vic View Nursery & Primary School
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                At Vic View, we believe in nurturing tomorrow&apos;s leaders today. Our commitment to excellence in
                education, combined with a caring environment, ensures that every child reaches their full potential.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                With experienced teachers, modern facilities, and a curriculum that balances academics with character
                development, we provide the foundation for lifelong learning.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="bg-[#7A0026] text-white px-6 py-3 rounded-lg hover:bg-[#5a001d] transition-colors"
                >
                  Learn More About Us
                </Link>
                <Link
                  href="/admissions"
                  className="border-2 border-[#7A0026] text-[#7A0026] px-6 py-3 rounded-lg hover:bg-[#7A0026] hover:text-white transition-colors"
                >
                  Apply Now
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/a-picture-of-pupils-in-a-class-waving-to-the-camera.jpeg"
                  alt="Happy students in classroom"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-[#7A0026] rounded-full flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#002147] mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To provide quality education that nurtures intellectual, social, emotional, and physical development
                while instilling moral values and life skills that prepare students for future challenges and
                opportunities.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-[#F4B400] rounded-full flex items-center justify-center mb-6">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#002147] mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be a leading educational institution that produces confident, competent, and morally upright
                individuals who contribute positively to society and excel in their chosen fields.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="py-16 bg-[#002147]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              href="/admissions"
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="w-12 h-12 bg-[#7A0026] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#5a001d] transition-colors">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#002147] mb-2">Admissions</h3>
              <p className="text-gray-600">Apply for admission and join our school family</p>
            </Link>

            <Link
              href="/academics"
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="w-12 h-12 bg-[#F4B400] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#e6a300] transition-colors">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#002147] mb-2">Academics</h3>
              <p className="text-gray-600">Explore our curriculum and academic programs</p>
            </Link>

            <Link href="/events" className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow group">
              <div className="w-12 h-12 bg-[#7A0026] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#5a001d] transition-colors">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#002147] mb-2">Events</h3>
              <p className="text-gray-600">Stay updated with school events and activities</p>
            </Link>

            <Link href="/contact" className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow group">
              <div className="w-12 h-12 bg-[#F4B400] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#e6a300] transition-colors">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#002147] mb-2">Contact Us</h3>
              <p className="text-gray-600">Get in touch with our school administration</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      {recentNews.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#002147] mb-4">Latest News</h2>
              <p className="text-lg text-gray-600">Stay updated with the latest happenings at our school</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentNews.map((article: { content: string; slug: string }, index: number) => (
                <div key={index} className="bg-gray-50 rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[#002147] mb-3">
                      {article.slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{article.content?.substring(0, 150) + "..."}</p>
                    <Link href={`/news/${article.slug}`} className="text-[#7A0026] font-medium hover:underline">
                      Read More
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/news"
                className="bg-[#7A0026] text-white px-6 py-3 rounded-lg hover:bg-[#5a001d] transition-colors inline-block"
              >
                View All News
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-[#7A0026] to-[#5a001d]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Join Our School Family?</h2>
          <p className="text-xl text-white mb-8 opacity-90">
            Give your child the best foundation for their future. Apply now and become part of the Vic View community
            where every child matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/admissions"
              className="bg-white text-[#7A0026] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Apply for Admission
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#7A0026] transition-colors"
            >
              Schedule a Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="text-white">
              <Phone className="h-8 w-8 mx-auto mb-4 text-[#F4B400]" />
              <h3 className="text-lg font-semibold mb-2">Call Us</h3>
              <p className="text-gray-300">{settings.phone}</p>
            </div>
            <div className="text-white">
              <Mail className="h-8 w-8 mx-auto mb-4 text-[#F4B400]" />
              <h3 className="text-lg font-semibold mb-2">Email Us</h3>
              <p className="text-gray-300">{settings.email}</p>
            </div>
            <div className="text-white">
              <MapPin className="h-8 w-8 mx-auto mb-4 text-[#F4B400]" />
              <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-300">{settings.address}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
