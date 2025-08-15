"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-[#002147] text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/a-picture-of-a-school-campus-showing-compound-and-classroom-apartment.jpeg"
            alt="School Campus"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Get in touch with us. We'd love to hear from you and answer any questions.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div>
              <h2 className="text-3xl font-bold text-[#002147] mb-8">Get in Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#7A0026] p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#002147] mb-1">Address</h3>
                    <p className="text-gray-600">Uganda, Jinja, Jinja South West, Kimaka, Rubaga, Commercial Village</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[#F4B400] p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-[#002147]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#002147] mb-1">Phone</h3>
                    <p className="text-gray-600">+256 123 456 789</p>
                    <p className="text-sm text-gray-500">Available during office hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[#002147] p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#002147] mb-1">Email</h3>
                    <p className="text-gray-600">info@vicview.ac.ug</p>
                    <p className="text-gray-600">admissions@vicview.ac.ug</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-500 p-3 rounded-lg">
                    <MessageCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#002147] mb-1">WhatsApp</h3>
                    <p className="text-gray-600">+256 123 456 789</p>
                    <a
                      href="https://wa.me/256123456789?text=Hello%20Vic%20View%20School"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:text-green-700 text-sm font-medium"
                    >
                      Chat with us →
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-500 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#002147] mb-1">Office Hours</h3>
                    <div className="text-gray-600 space-y-1">
                      <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
                      <p>Saturday: 9:00 AM - 1:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Contact Actions */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="tel:+256123456789"
                  className="flex items-center justify-center space-x-2 bg-[#7A0026] text-white px-6 py-3 rounded-lg hover:bg-[#7A0026]/90 transition-colors duration-300"
                >
                  <Phone className="h-5 w-5" />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/256123456789?text=Hello%20Vic%20View%20School"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors duration-300"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#F5F5F5] p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-[#002147] mb-6">Send us a Message</h2>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <h3 className="font-medium text-green-900">Message Sent Successfully!</h3>
                      <p className="text-green-700 text-sm">We'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-red-600" />
                    <div>
                      <h3 className="font-medium text-red-900">Failed to Send Message</h3>
                      <p className="text-red-700 text-sm">Please try again or contact us directly.</p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                    >
                      <option value="">Select a subject</option>
                      <option value="Admissions Inquiry">Admissions Inquiry</option>
                      <option value="General Information">General Information</option>
                      <option value="Academic Programs">Academic Programs</option>
                      <option value="Fees and Payment">Fees and Payment</option>
                      <option value="Parent Portal">Parent Portal</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                    placeholder="How can we help you? Please provide as much detail as possible..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 bg-[#7A0026] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#7A0026]/90 focus:ring-2 focus:ring-[#F4B400] focus:ring-offset-2 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-5 w-5" />
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Find Us</h2>
            <p className="text-xl text-gray-600">
              Located in the heart of Jinja, easily accessible by public and private transport
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7560425434653!2d33.2043!3d0.4536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMjcnMTMuMCJOIDMzwrAxMicxNS41IkU!5e0!3m2!1sen!2sug!4v1620000000000!5m2!1sen!2sug"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vic View School Location"
            ></iframe>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              <strong>Directions:</strong> Located in Kimaka, Rubaga, Commercial Village. The school is easily
              accessible by taxi, boda-boda, or private vehicle.
            </p>
            <a
              href="https://maps.google.com/?q=Vic+View+School+Jinja"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-[#7A0026] hover:text-[#7A0026]/80 font-medium"
            >
              <MapPin className="h-5 w-5" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Quick answers to common questions</p>
          </div>

          <div className="space-y-6">
            <div className="bg-[#F5F5F5] p-6 rounded-xl">
              <h3 className="font-semibold text-lg text-[#002147] mb-3">What are your school hours?</h3>
              <p className="text-gray-600">
                School hours are from 7:30 AM to 5:00 PM, Monday through Friday. We also offer after-school programs and
                weekend activities.
              </p>
            </div>

            <div className="bg-[#F5F5F5] p-6 rounded-xl">
              <h3 className="font-semibold text-lg text-[#002147] mb-3">Do you provide school transport?</h3>
              <p className="text-gray-600">
                Yes, we provide safe and reliable school transport service covering various routes in Jinja. Contact us
                for route details and transport fees.
              </p>
            </div>

            <div className="bg-[#F5F5F5] p-6 rounded-xl">
              <h3 className="font-semibold text-lg text-[#002147] mb-3">What meals do you provide?</h3>
              <p className="text-gray-600">
                We provide nutritious breakfast, lunch, and snacks prepared in our fully equipped kitchen. Our meals are
                balanced and cater to different dietary requirements.
              </p>
            </div>

            <div className="bg-[#F5F5F5] p-6 rounded-xl">
              <h3 className="font-semibold text-lg text-[#002147] mb-3">Can I visit the school before applying?</h3>
              <p className="text-gray-600">
                Absolutely! We encourage parents to visit our school. Please contact us to schedule a tour where you can
                meet our staff, see our facilities, and learn more about our programs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
