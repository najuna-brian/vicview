import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-UG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

// Client-side fallback settings (these should ideally come from props)
export function getSiteSettings() {
  return {
    schoolName: "Vic View Nursery & Primary School",
    motto: "A cock was once an egg",
    phone: "+256 123 456 789",
    email: "info@vicview.ac.ug",
    whatsapp: "+256123456789",
    address: "Uganda, Jinja, Jinja South West, Kimaka, Rubaga, Commercial Village"
  }
}

// Client-side fallback for content data
export function getContentData(contentType: string, slug?: string) {
  // This is a simplified fallback - in production, data should come from props
  if (contentType === 'hero' && slug === 'slide-1') {
    return {
      title: "Welcome to Vic View Nursery & Primary School",
      subtitle: "Nurturing Tomorrow's Leaders Today",
      image: "/images/school-badge.jpeg",
      ctaLabel: "Apply Now",
      ctaHref: "/admissions",
      order: 1
    }
  }
  
  return null
}
