"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";

export default function GalleryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const galleryItems = [
    {
      type: "image",
      src: "/images/happy-school-pupils.jpeg",
      alt: "Happy school pupils",
      caption: "Our joyful students during school activities",
    },
    {
      type: "image",
      src: "/images/a-good-picture-of-smart-upper-primary-pupils.jpeg",
      alt: "Smart upper primary pupils",
      caption: "Upper primary students showcasing excellence",
    },
    {
      type: "image",
      src: "/images/nursery-teachers-with-their-pupils.jpeg",
      alt: "Nursery teachers with pupils",
      caption: "Dedicated nursery teachers with their students",
    },
    {
      type: "image",
      src: "/images/a-picture-of-pupils-in-a-class-waving-to-the-camera.jpeg",
      alt: "Pupils waving in class",
      caption: "Students greeting from their classroom",
    },
    {
      type: "image",
      src: "/images/P1-graduates-seated-together-in-two-rows-with-2-teachers-on-the-side.jpeg",
      alt: "P1 graduates",
      caption: "P1 graduation ceremony with proud teachers",
    },
    {
      type: "image",
      src: "/images/P7-Happy-candidates-pause-before-their-national-exams.jpeg",
      alt: "P7 candidates before exams",
      caption: "P7 students ready for their national examinations",
    },
    {
      type: "image",
      src: "/images/a-picture-of-a-teacher-teaching-students-cooking-skills.jpeg",
      alt: "Cooking skills lesson",
      caption: "Learning practical life skills in our cooking program",
    },
    {
      type: "image",
      src: "/images/students-carrying-food-staffs-in-the-air-smiling-for-cooking.jpeg",
      alt: "Students with cooking ingredients",
      caption: "Excited students with ingredients for cooking class",
    },
    {
      type: "image",
      src: "/images/better view of students cooking .jpeg",
      alt: "Students cooking",
      caption: "Students actively participating in cooking activities",
    },
    {
      type: "image",
      src: "/images/more pictures of pupils preparing food ready for cooking.jpeg",
      alt: "Food preparation",
      caption: "Students preparing ingredients for their cooking lesson",
    },
    {
      type: "image",
      src: "/images/students peeling bananas for cookin.jpeg",
      alt: "Students peeling bananas",
      caption: "Learning food preparation skills",
    },
    {
      type: "image",
      src: "/images/a-group-picture-of-the-staff.jpeg",
      alt: "School staff",
      caption: "Our dedicated and professional teaching staff",
    },
    {
      type: "image",
      src: "/images/a-picture-of-a-school-campus-showing-compound-and-classroom-apartment.jpeg",
      alt: "School campus",
      caption: "Our beautiful school campus and facilities",
    },
    {
      type: "image",
      src: "/images/picture of school bus.png",
      alt: "School bus",
      caption: "Safe and reliable school transport service",
    },
    {
      type: "image",
      src: "/images/lower primary pupils.png",
      alt: "Lower primary pupils",
      caption: "Our young learners in lower primary section",
    },
    {
      type: "image",
      src: "/images/nursery pupil dressed in a uniform.jpeg",
      alt: "Nursery pupil in uniform",
      caption: "A proud nursery student in school uniform",
    },
    {
      type: "image",
      src: "/images/ picture of a smart nursery pupil smiling while carrying a bag.jpeg",
      alt: "Smart nursery pupil",
      caption: "Happy nursery student ready for school",
    },
    {
      type: "image",
      src: "/images/smart nurser pupil.jpeg",
      alt: "Smart nursery pupil",
      caption: "Confident nursery student showing school spirit",
    },
    {
      type: "image",
      src: "/images/the director with the state minister for gender, labour, and social development in charge of children and youth affairs.jpeg",
      alt: "Director with state minister",
      caption: "Our director meeting with government officials",
    },
    {
      type: "image",
      src: "/images/a grouppicture of students ina tent singing an anthem together with the minister of uganda in them.jpeg",
      alt: "Students with minister",
      caption: "Students singing the national anthem with distinguished guests",
    },
  ];

  const openLightbox = (index: number) => {
    setCurrentImage(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % galleryItems.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-[#002147] text-white">
        <div className="absolute inset-0">
          <Image src="/images/happy-school-pupils.jpeg" alt="Happy Students" fill className="object-cover opacity-20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">School Gallery</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Discover life at Vic View School through our collection of memorable moments and achievements
          </p>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">Our School Life</h2>
            <p className="text-xl text-gray-600">
              Capturing the essence of education, growth, and joy at Vic View School
            </p>
          </div>

          {/* Photo Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryItems.map((item, index) => (
              <div
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => openLightbox(index)}
              >
                <div className="aspect-square relative">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.type === "video" ? (
                      <Play className="h-12 w-12 text-white" />
                    ) : (
                      <div className="text-white text-center p-4">
                        <p className="text-sm font-medium">{item.caption}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Activities Highlights */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#002147] mb-4">School Activities</h2>
            <p className="text-xl text-gray-600">Diverse programs that make learning engaging and fun</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/a-picture-of-a-teacher-teaching-students-cooking-skills.jpeg"
                  alt="Cooking Skills"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[#002147] mb-2">Life Skills Program</h3>
              <p className="text-gray-600">
                Students learn practical cooking skills and nutrition awareness through hands-on activities.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/P7-Happy-candidates-pause-before-their-national-exams.jpeg"
                  alt="Academic Excellence"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[#002147] mb-2">Academic Excellence</h3>
              <p className="text-gray-600">
                Our students consistently achieve outstanding results in national examinations.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/nursery-teachers-with-their-pupils.jpeg"
                  alt="Early Childhood Care"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[#002147] mb-2">Early Childhood Care</h3>
              <p className="text-gray-600">
                Specialized care and education for our youngest learners in the nursery section.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button onClick={closeLightbox} className="absolute top-4 right-4 text-white hover:text-gray-300 z-10">
              <X className="h-8 w-8" />
            </button>

            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            <div className="relative">
              <Image
                src={galleryItems[currentImage].src}
                alt={galleryItems[currentImage].alt}
                width={800}
                height={600}
                className="object-contain max-h-[80vh] w-auto"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4">
                <p className="text-center">{galleryItems[currentImage].caption}</p>
                <p className="text-center text-sm text-gray-300 mt-1">
                  {currentImage + 1} of {galleryItems.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-16 bg-[#002147] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Want to Be Part of Our Story?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Join our vibrant school community and create lasting memories with us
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
