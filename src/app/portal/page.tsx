import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  DollarSign,
  FileText,
  MessageSquare,
  Users,
  BarChart3,
  Bell,
  Lock,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Parent Portal",
  description:
    "Access your child&apos;s academic records, fees, attendance, and communicate with teachers through our secure parent portal.",
};

export default function PortalPage() {
  const features = [
    {
      icon: BookOpen,
      title: "Academic Records",
      description: "View your child&apos;s grades, assignments, and academic progress reports in real-time.",
      color: "bg-blue-500",
    },
    {
      icon: Calendar,
      title: "Attendance Tracking",
      description: "Monitor daily attendance, late arrivals, and receive notifications for absences.",
      color: "bg-green-500",
    },
    {
      icon: DollarSign,
      title: "Fee Management",
      description: "View fee statements, payment history, and make secure online payments.",
      color: "bg-yellow-500",
    },
    {
      icon: FileText,
      title: "Homework & Assignments",
      description: "Access homework assignments, project details, and submission deadlines.",
      color: "bg-purple-500",
    },
    {
      icon: MessageSquare,
      title: "Teacher Communication",
      description: "Direct messaging with teachers, receive updates, and schedule meetings.",
      color: "bg-indigo-500",
    },
    {
      icon: BarChart3,
      title: "Progress Analytics",
      description: "Detailed analytics and insights into your child's academic performance.",
      color: "bg-pink-500",
    },
    {
      icon: Bell,
      title: "Notifications",
      description: "Receive important school announcements, events, and emergency alerts.",
      color: "bg-red-500",
    },
    {
      icon: Users,
      title: "School Community",
      description: "Connect with other parents and participate in school community discussions.",
      color: "bg-teal-500",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-[#002147] text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/a-picture-of-pupils-in-a-class-waving-to-the-camera.jpeg"
            alt="Students in classroom"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-[#F4B400] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="h-8 w-8 text-[#002147]" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Parent Portal</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Stay connected with your child's education through our comprehensive parent portal
          </p>
        </div>
      </section>

      {/* Portal Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Portal Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access everything you need to stay involved in your child's educational journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#002147] mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Getting started with the parent portal is easy</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#7A0026] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold text-[#002147] mb-3">Register</h3>
              <p className="text-gray-600">
                Contact the school office to obtain your unique parent portal credentials and registration code.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#F4B400] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-[#002147] text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold text-[#002147] mb-3">Setup</h3>
              <p className="text-gray-600">
                Create your secure account, verify your email, and link your child's academic records.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#002147] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold text-[#002147] mb-3">Access</h3>
              <p className="text-gray-600">
                Log in anytime to access your child's information, communicate with teachers, and stay updated.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#002147] mb-6">Benefits for Parents</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <ArrowRight className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#002147]">Real-Time Updates</h3>
                    <p className="text-gray-600 text-sm">
                      Get instant notifications about your child's progress, attendance, and school events.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <ArrowRight className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#002147]">Easy Communication</h3>
                    <p className="text-gray-600 text-sm">
                      Direct communication with teachers and school administration through secure messaging.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <ArrowRight className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#002147]">Financial Transparency</h3>
                    <p className="text-gray-600 text-sm">
                      Clear view of all fees, payments, and outstanding balances with online payment options.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <ArrowRight className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#002147]">Mobile Access</h3>
                    <p className="text-gray-600 text-sm">
                      Access the portal from any device - computer, tablet, or smartphone.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-pink-100 p-2 rounded-lg">
                    <ArrowRight className="h-5 w-5 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#002147]">Detailed Reports</h3>
                    <p className="text-gray-600 text-sm">
                      Comprehensive academic reports and progress analytics to track your child's development.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/images/happy-school-pupils.jpeg"
                alt="Happy students using technology"
                width={600}
                height={500}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#7A0026] text-white p-6 rounded-xl shadow-lg">
                <p className="text-2xl font-bold">24/7</p>
                <p className="text-sm">Portal Access</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Privacy */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-[#002147] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-[#002147] mb-6">Security & Privacy</h2>
          <p className="text-xl text-gray-600 mb-8">
            Your child's information is protected with enterprise-grade security measures
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-bold text-lg text-[#002147] mb-2">Secure Login</h3>
              <p className="text-gray-600 text-sm">
                Multi-factor authentication and encrypted connections protect your account.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-bold text-lg text-[#002147] mb-2">Data Privacy</h3>
              <p className="text-gray-600 text-sm">
                Your child's information is private and only accessible to authorized personnel.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-bold text-lg text-[#002147] mb-2">Regular Backups</h3>
              <p className="text-gray-600 text-sm">
                All data is regularly backed up to ensure no information is ever lost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Notice */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-[#7A0026] to-[#002147] p-8 rounded-2xl text-white">
            <h2 className="text-3xl font-bold mb-4">Portal Coming Soon!</h2>
            <p className="text-xl mb-6">
              We're working hard to bring you the best parent portal experience. The portal will be available starting
              Term II, 2025.
            </p>
            <p className="text-lg mb-8 text-gray-200">
              In the meantime, please contact the school office for any information about your child's progress.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-[#002147] bg-[#F4B400] rounded-xl hover:bg-[#F4B400]/90 transition-colors duration-300"
              >
                Contact School Office
              </Link>
              <a
                href="https://wa.me/256123456789?text=Hello%20Vic%20View%20School.%20I%20need%20information%20about%20my%20child's%20progress."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white rounded-xl hover:bg-white hover:text-[#002147] transition-colors duration-300"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold text-lg text-[#002147] mb-3">How do I get access to the parent portal?</h3>
              <p className="text-gray-600">
                Contact our school office to register for portal access. You'll need to provide your child's student ID
                and your identification for verification.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold text-lg text-[#002147] mb-3">Can I access the portal on my mobile phone?</h3>
              <p className="text-gray-600">
                Yes! The parent portal is fully responsive and works on all devices including smartphones, tablets, and
                computers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold text-lg text-[#002147] mb-3">
                Is there a cost for using the parent portal?
              </h3>
              <p className="text-gray-600">
                No, the parent portal is a free service provided to all parents and guardians of enrolled students.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold text-lg text-[#002147] mb-3">What if I forget my password?</h3>
              <p className="text-gray-600">
                You can reset your password using the "Forgot Password" link on the login page, or contact the school
                office for assistance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
