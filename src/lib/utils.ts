import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

// Server-side utility functions (only for use in server components and API routes)

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Content management utilities (server-side only)

// Content management utilities
export function getContentFiles(contentType: string) {
  const contentDir = path.join(process.cwd(), 'content', contentType)
  
  if (!fs.existsSync(contentDir)) {
    return []
  }
  
  const files = fs.readdirSync(contentDir)
  return files.filter(file => file.endsWith('.md') || file.endsWith('.mdx'))
}

export function getContentData(contentType: string, slug?: string) {
  const contentDir = path.join(process.cwd(), 'content', contentType)
  
  if (slug) {
    const filePath = path.join(contentDir, `${slug}.md`)
    if (!fs.existsSync(filePath)) {
      return null
    }
    
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(fileContents)
    
    return {
      slug,
      ...data,
      content,
    }
  }
  
  const files = getContentFiles(contentType)
  return files.map(file => {
    const slug = file.replace(/\.mdx?$/, '')
    const filePath = path.join(contentDir, file)
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(fileContents)
    
    return {
      slug,
      ...data,
      content,
    }
  })
}

export function getSiteSettings() {
  const settingsPath = path.join(process.cwd(), 'content', 'settings', 'site.json')
  
  if (!fs.existsSync(settingsPath)) {
    return {
      schoolName: "Vic View Nursery & Primary School",
      motto: "A cock was once an egg",
      phone: "+256 123 456 789",
      email: "info@vicview.ac.ug",
      whatsapp: "+256123456789",
      address: "Uganda, Jinja, Jinja South West, Kimaka, Rubaga, Commercial Village"
    }
  }
  
  return JSON.parse(fs.readFileSync(settingsPath, 'utf8'))
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-UG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}
