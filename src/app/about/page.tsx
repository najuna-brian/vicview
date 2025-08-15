import Image from "next/image";
import { Award, Users, BookOpen, Target } from "lucide-react";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Vic View Nursery & Primary School - our mission, vision, history, and dedicated staff committed to excellence in education.",
};

export default function AboutPage() {
  const staff = [
    {
      name: "Mrs. Lufafa Justine Nairuba",
      role: "Director",
      section: "Administration",
      bio: "Mrs. Lufafa Justine Nairuba serves as the Director of Vic View Nursery & Primary School. With over 20 years of experience in education administration, she leads the school with vision and dedication to providing quality education.",
      photo: "/images/picture-of-the-director.png",
      order: 1,
    },
    {
      name: "Nampima Betsy",
      role: "Bursar",
      section: "Administration",
      bio: "Nampima Betsy serves as the school Bursar, managing the financial operations and ensuring efficient resource allocation with transparency and accountability.",
      photo: "/images/a-group-picture-of-the-staff.jpeg",
      order: 2,
    },
    {
      name: "Mr. Muzaale Sowali",
      role: "Head Teacher",
      section: "Primary",
      bio: "Mr. Muzaale Sowali is the Head Teacher for the Primary section, bringing extensive experience in primary education and curriculum development.",
      photo: "/images/a-group-picture-of-the-staff.jpeg",
      order: 3,
    },
    {
      name: "Mr. Mulawa Ibra",
      role: "Deputy Head Teacher",
      section: "Primary",
      bio: "Mr. Mulawa Ibra serves as the Deputy Head Teacher, supporting the primary education program and ensuring smooth daily operations.",
      photo: "/images/a-group-picture-of-the-staff.jpeg",
      order: 4,
    },
    {
      name: "Nambi Damali",
      role: "Head Teacher (Nursery Section)",
      section: "Nursery",
      bio: "Nambi Damali leads the Nursery section with specialized expertise in early childhood education, creating a nurturing environment for our youngest learners.",
      photo: "/images/nursery-teachers-with-their-pupils.jpeg",
      order: 5,
    },
  ];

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
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Vic View School</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Excellence in education since 1995 - Building tomorrow&apos;s leaders through quality education and moral
            guidance
          </p>
        </div>
      </section>

      {/* Mission, Vision, Motto */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-[#F5F5F5] rounded-2xl">
              <div className="bg-[#7A0026] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[#002147] mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To prepare an environment in which each individual is cared for spiritually, morally, intellectually,
                physically, and emotionally.
              </p>
            </div>

            <div className="text-center p-8 bg-[#F5F5F5] rounded-2xl">
              <div className="bg-[#F4B400] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="h-8 w-8 text-[#002147]" />
              </div>
              <h2 className="text-2xl font-bold text-[#002147] mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To enable every individual regardless of ability to achieve full potential and to nurture respect,
                obedience, love, and desire for knowledge.
              </p>
            </div>

            <div className="text-center p-8 bg-[#F5F5F5] rounded-2xl">
              <div className="bg-[#002147] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[#002147] mb-4">Our Motto</h2>
              <p className="text-gray-600 leading-relaxed font-medium italic text-xl">
                &quot;A cock was once an egg&quot;
              </p>
              <p className="text-gray-500 text-sm mt-2">Every great achievement starts with humble beginnings</p>
            </div>
          </div>
        </div>
      </section>

      {/* Background Story */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#002147] mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  The school is a community and church-founded institution that began in 1995 as a nursery. Over time,
                  it has evolved into a model school with qualified and professionally upright teachers who are well
                  motivated to serve diligently.
                </p>
                <p>
                  The school is managed by a team of five members who work together in the best interest of the school.
                  It is located on its own land with well-furnished buildings, toilets, latrines, rubbish pits, and
                  electricity.
                </p>
                <p>
                  Academic standards are high at every age. Our classes, dedicated staff, and comprehensive curriculum
                  provide broad education to our learners. Our classrooms have excellent learning facilities, and a
                  well-stocked library is available where teachers and learners can access up-to-date books aligned with
                  the curriculum.
                </p>
                <p>
                  Our fully fitted kitchen prepares healthy, balanced, and nutritious meals that are served on time to
                  avoid inconveniences. Security is our top priority, with a security guard ensuring a safe learning
                  environment.
                </p>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/images/a-group-picture-of-the-staff.jpeg"
                alt="Vic View School Staff"
                width={600}
                height={500}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#7A0026] text-white p-6 rounded-xl shadow-lg">
                <p className="text-3xl font-bold">1995</p>
                <p className="text-sm">Founded</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Our Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the dedicated professionals who lead our school community with passion and expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {staff.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-64">
                  <Image src={member.photo} alt={member.name} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#002147] mb-2">{member.name}</h3>
                  <p className="text-[#7A0026] font-semibold mb-1">{member.role}</p>
                  <p className="text-sm text-gray-500 mb-3">{member.section}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Awards & Recognition</h2>
            <p className="text-xl text-gray-600">
              Our commitment to excellence has been recognized by various institutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="font-bold text-lg text-[#002147] mb-2">Excellent Academic Performance Award</h3>
              <p className="text-gray-600 text-sm">2023</p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-[#002147] mb-2">Best Community School Award</h3>
              <p className="text-gray-600 text-sm">2022</p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg text-[#002147] mb-2">Outstanding Leadership Award</h3>
              <p className="text-gray-600 text-sm">2021</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#002147] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our School Community</h2>
          <p className="text-xl mb-8 text-gray-300">
            Experience the difference of quality education in a nurturing environment
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/admissions"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-[#002147] bg-[#F4B400] rounded-xl hover:bg-[#F4B400]/90 transition-colors duration-300"
            >
              Apply for Admission
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white rounded-xl hover:bg-white hover:text-[#002147] transition-colors duration-300"
            >
              Schedule a Visit
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
