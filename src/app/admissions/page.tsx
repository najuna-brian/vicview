"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle, FileText, Calendar, DollarSign, Phone, Mail, Clock } from "lucide-react";

export default function AdmissionsPage() {
  const [formData, setFormData] = useState({
    parentName: "",
    parentEmail: "",
    parentPhone: "",
    childName: "",
    childAge: "",
    classApplying: "",
    previousSchool: "",
    specialNeeds: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          parentName: "",
          parentEmail: "",
          parentPhone: "",
          childName: "",
          childAge: "",
          classApplying: "",
          previousSchool: "",
          specialNeeds: "",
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

  const requirements = [
    "Birth certificate (certified copy)",
    "Passport photos (4 copies)",
    "Previous school report (if applicable)",
    "Medical report from certified health facility",
    "Vaccination certificate",
    "Parent/Guardian identification documents",
    "Proof of residence",
  ];

  const feesStructure = [
    { class: "Baby Class", termlyFee: 150000, annualFee: 450000 },
    { class: "Middle Class", termlyFee: 180000, annualFee: 540000 },
    { class: "Top Class", termlyFee: 200000, annualFee: 600000 },
    { class: "Primary 1", termlyFee: 220000, annualFee: 660000 },
    { class: "Primary 2", termlyFee: 240000, annualFee: 720000 },
    { class: "Primary 3", termlyFee: 260000, annualFee: 780000 },
    { class: "Primary 4", termlyFee: 280000, annualFee: 840000 },
    { class: "Primary 5", termlyFee: 300000, annualFee: 900000 },
    { class: "Primary 6", termlyFee: 320000, annualFee: 960000 },
    { class: "Primary 7", termlyFee: 350000, annualFee: 1050000 },
  ];

  const termDates = [
    { term: "Term I", startDate: "2025-02-03", endDate: "2025-05-09" },
    { term: "Term II", startDate: "2025-05-26", endDate: "2025-08-22" },
    { term: "Term III", startDate: "2025-09-08", endDate: "2025-12-05" },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-[#002147] text-white">
        <div className="absolute inset-0">
          <Image src="/images/happy-school-pupils.jpeg" alt="Happy Students" fill className="object-cover opacity-20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Join Vic View School</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Start your child&apos;s journey of excellence with us. Quality education in a nurturing environment.
          </p>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Admission Process</h2>
            <p className="text-xl text-gray-600">Simple steps to join our school community</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-[#7A0026] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg text-[#002147] mb-2">1. Apply</h3>
              <p className="text-gray-600 text-sm">Submit your application form with required documents</p>
            </div>

            <div className="text-center">
              <div className="bg-[#F4B400] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-[#002147]" />
              </div>
              <h3 className="font-bold text-lg text-[#002147] mb-2">2. Interview</h3>
              <p className="text-gray-600 text-sm">Attend an interview and assessment session</p>
            </div>

            <div className="text-center">
              <div className="bg-[#002147] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg text-[#002147] mb-2">3. Approval</h3>
              <p className="text-gray-600 text-sm">Receive admission decision within 5 working days</p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg text-[#002147] mb-2">4. Enroll</h3>
              <p className="text-gray-600 text-sm">Pay fees and complete enrollment process</p>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-[#002147] mb-6">Admission Requirements</h2>
              <div className="space-y-4">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-600">{requirement}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                <h3 className="font-semibold text-blue-900 mb-2">Age Requirements</h3>
                <ul className="text-blue-800 text-sm space-y-1">
                  <li>• Baby Class: 2-3 years</li>
                  <li>• Middle Class: 3-4 years</li>
                  <li>• Top Class: 4-5 years</li>
                  <li>• Primary 1: 6+ years</li>
                  <li>• Primary 2-7: Age appropriate with assessment</li>
                </ul>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/images/P1-graduates-seated-together-in-two-rows-with-2-teachers-on-the-side.jpeg"
                alt="P1 Graduates"
                width={600}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Fees Structure */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Fees Structure</h2>
            <p className="text-xl text-gray-600">Transparent and affordable fee structure for quality education</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white shadow-lg rounded-xl overflow-hidden">
              <thead className="bg-[#002147] text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Class</th>
                  <th className="px-6 py-4 text-right">Termly Fee (UGX)</th>
                  <th className="px-6 py-4 text-right">Annual Fee (UGX)</th>
                </tr>
              </thead>
              <tbody>
                {feesStructure.map((fee, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="px-6 py-4 font-medium text-[#002147]">{fee.class}</td>
                    <td className="px-6 py-4 text-right">{fee.termlyFee.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right font-semibold text-[#7A0026]">
                      {fee.annualFee.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 text-sm">* Fees include tuition, meals, and basic learning materials</p>
          </div>
        </div>
      </section>

      {/* Term Dates */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Academic Calendar 2025</h2>
            <p className="text-xl text-gray-600">Plan your child&apos;s academic year with our term dates</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {termDates.map((term, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-[#7A0026]">
                <div className="text-center">
                  <div className="bg-[#7A0026] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#002147] mb-3">{term.term}</h3>
                  <div className="space-y-2 text-gray-600">
                    <p>
                      <strong>Start:</strong> {new Date(term.startDate).toLocaleDateString("en-GB")}
                    </p>
                    <p>
                      <strong>End:</strong> {new Date(term.endDate).toLocaleDateString("en-GB")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Apply Now</h2>
            <p className="text-xl text-gray-600">
              Start your child&apos;s journey with us by filling out the application form below
            </p>
          </div>

          {submitStatus === "success" && (
            <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-xl">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <div>
                  <h3 className="font-semibold text-green-900">Application Submitted Successfully!</h3>
                  <p className="text-green-700 text-sm">
                    Thank you for your application. We will contact you within 5 working days.
                  </p>
                </div>
              </div>
            </div>
          )}

          {submitStatus === "error" && (
            <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-xl">
              <div className="flex items-center space-x-3">
                <Mail className="h-6 w-6 text-red-600" />
                <div>
                  <h3 className="font-semibold text-red-900">Submission Failed</h3>
                  <p className="text-red-700 text-sm">
                    Please try again or contact us directly if the problem persists.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="parentName" className="block text-sm font-medium text-gray-700 mb-2">
                  Parent/Guardian Name *
                </label>
                <input
                  type="text"
                  id="parentName"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="parentEmail" className="block text-sm font-medium text-gray-700 mb-2">
                  Parent Email *
                </label>
                <input
                  type="email"
                  id="parentEmail"
                  name="parentEmail"
                  value={formData.parentEmail}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="parentPhone" className="block text-sm font-medium text-gray-700 mb-2">
                  Parent Phone
                </label>
                <input
                  type="tel"
                  id="parentPhone"
                  name="parentPhone"
                  value={formData.parentPhone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="childName" className="block text-sm font-medium text-gray-700 mb-2">
                  Child's Name *
                </label>
                <input
                  type="text"
                  id="childName"
                  name="childName"
                  value={formData.childName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="childAge" className="block text-sm font-medium text-gray-700 mb-2">
                  Child's Age
                </label>
                <input
                  type="number"
                  id="childAge"
                  name="childAge"
                  value={formData.childAge}
                  onChange={handleChange}
                  min="2"
                  max="15"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="classApplying" className="block text-sm font-medium text-gray-700 mb-2">
                  Class Applying For *
                </label>
                <select
                  id="classApplying"
                  name="classApplying"
                  value={formData.classApplying}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                >
                  <option value="">Select a class</option>
                  <option value="Baby Class">Baby Class</option>
                  <option value="Middle Class">Middle Class</option>
                  <option value="Top Class">Top Class</option>
                  <option value="Primary 1">Primary 1</option>
                  <option value="Primary 2">Primary 2</option>
                  <option value="Primary 3">Primary 3</option>
                  <option value="Primary 4">Primary 4</option>
                  <option value="Primary 5">Primary 5</option>
                  <option value="Primary 6">Primary 6</option>
                  <option value="Primary 7">Primary 7</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="previousSchool" className="block text-sm font-medium text-gray-700 mb-2">
                Previous School (if applicable)
              </label>
              <input
                type="text"
                id="previousSchool"
                name="previousSchool"
                value={formData.previousSchool}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="specialNeeds" className="block text-sm font-medium text-gray-700 mb-2">
                Special Needs or Medical Conditions
              </label>
              <textarea
                id="specialNeeds"
                name="specialNeeds"
                value={formData.specialNeeds}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                placeholder="Please describe any special needs, allergies, or medical conditions..."
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Additional Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7A0026] focus:border-transparent"
                placeholder="Any additional information you'd like to share..."
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-4 bg-[#7A0026] text-white font-semibold rounded-xl hover:bg-[#7A0026]/90 focus:ring-2 focus:ring-[#F4B400] focus:ring-offset-2 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-[#002147] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Need Help with Your Application?</h2>
          <p className="text-xl mb-8 text-gray-300">Our admissions team is here to assist you every step of the way</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-center space-x-3">
              <Phone className="h-6 w-6 text-[#F4B400]" />
              <div>
                <p className="font-semibold">Call Us</p>
                <p className="text-gray-300">+256 123 456 789</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Mail className="h-6 w-6 text-[#F4B400]" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-gray-300">admissions@vicview.ac.ug</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Clock className="h-6 w-6 text-[#F4B400]" />
              <div>
                <p className="font-semibold">Office Hours</p>
                <p className="text-gray-300">Mon-Fri, 8AM-5PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
