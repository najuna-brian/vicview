import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram } from "lucide-react";
import { getSiteSettings } from "@/lib/utils";

export default function Footer() {
  const settings = getSiteSettings();

  return (
    <footer className="bg-[#002147] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-12 h-12">
                <Image
                  src="/images/school-badge.jpeg"
                  alt="Vic View School Logo"
                  fill
                  className="object-contain rounded-full"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">
                  Vic View Nursery &<br />
                  Primary School
                </h3>
                <p className="text-[#F4B400] text-sm font-medium">{settings.motto}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Nurturing young minds for a brighter tomorrow through quality education, moral guidance, and holistic
              development since {settings.foundedYear}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-[#F4B400]">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/academics" className="text-gray-300 hover:text-white transition-colors">
                  Academics
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="text-gray-300 hover:text-white transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-300 hover:text-white transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-300 hover:text-white transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-300 hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-[#F4B400]">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Nursery Education</li>
              <li>Primary Education</li>
              <li>Computer Literacy</li>
              <li>Music & Arts</li>
              <li>Sports Programs</li>
              <li>Remedial Teaching</li>
              <li>School Meals</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-[#F4B400]">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#F4B400] mt-0.5 flex-shrink-0" />
                <p className="text-gray-300 text-sm">{settings.address}</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#F4B400] flex-shrink-0" />
                <a href={`tel:${settings.phone}`} className="text-gray-300 text-sm hover:text-white transition-colors">
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#F4B400] flex-shrink-0" />
                <a
                  href={`mailto:${settings.email}`}
                  className="text-gray-300 text-sm hover:text-white transition-colors"
                >
                  {settings.email}
                </a>
              </div>

              {/* Social Links */}
              <div className="pt-4">
                <h5 className="font-medium mb-3 text-[#F4B400]">Follow Us</h5>
                <div className="flex space-x-3">
                  {settings.socialLinks?.facebook && (
                    <a
                      href={settings.socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#F4B400] transition-colors"
                    >
                      <Facebook className="h-5 w-5" />
                    </a>
                  )}
                  {settings.socialLinks?.twitter && (
                    <a
                      href={settings.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#F4B400] transition-colors"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                  )}
                  {settings.socialLinks?.instagram && (
                    <a
                      href={settings.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#F4B400] transition-colors"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-12 rounded-lg overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7560425434653!2d33.2043!3d0.4536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMjcnMTMuMCJOIDMzwrAxMicxNS41IkU!5e0!3m2!1sen!2sug!4v1620000000000!5m2!1sen!2sug"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Vic View School Location"
          ></iframe>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Vic View Nursery & Primary School. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
