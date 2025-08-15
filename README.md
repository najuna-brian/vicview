# Vic View Nursery & Primary School Website

A modern, responsive website for Vic View Nursery & Primary School built with Next.js, TypeScript, and Tailwind CSS.

## 🏫 About

This website serves as the digital presence for Vic View Nursery & Primary School Mpumudde, providing information about the school, admissions, academics, and enabling communication between the school and parents/guardians.

## ✨ Features

- **Modern Design**: Clean, responsive design with the school's brand colors
- **Content Management**: Decap CMS integration for easy content updates
- **Application Forms**: Online admission and contact forms with email notifications
- **Gallery**: Interactive photo gallery with lightbox viewing
- **Parent Portal**: Information about upcoming parent portal features
- **Mobile Responsive**: Optimized for all devices
- **Performance Optimized**: Fast loading with Next.js optimizations
- **SEO Friendly**: Proper meta tags and structured data

## 🚀 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content Management**: Decap CMS (Git-based)
- **Icons**: Lucide React
- **Email**: Nodemailer
- **Deployment**: Vercel/Netlify ready

## 📁 Project Structure

```
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── about/             # About page
│   │   ├── admissions/        # Admissions page with application form
│   │   ├── api/               # API routes for forms
│   │   ├── contact/           # Contact page with contact form
│   │   ├── gallery/           # Photo gallery
│   │   └── portal/            # Parent portal information
│   ├── components/            # Reusable React components
│   └── lib/                   # Utility functions
├── content/                   # CMS content (markdown files)
│   ├── announcements/
│   ├── events/
│   ├── galleries/
│   ├── hero/
│   ├── news/
│   ├── pages/
│   ├── settings/
│   └── staff/
├── public/                    # Static assets
│   └── images/               # School photos and graphics
└── static/
    └── admin/                # Decap CMS configuration
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18+ and npm
- Git

### Local Development

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd vicview
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Variables**
   Create a `.env.local` file in the root directory:

   ```env
   # Email Configuration (Optional - for contact/application forms)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   SCHOOL_EMAIL=info@vicview.ac.ug
   ADMISSIONS_EMAIL=admissions@vicview.ac.ug
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📧 Email Configuration

To enable contact and application form submissions:

1. **Gmail Setup** (recommended for development):

   - Enable 2-factor authentication on your Gmail account
   - Generate an App Password
   - Use the App Password in `SMTP_PASS`

2. **Other SMTP Providers**:
   - Update `SMTP_HOST` and `SMTP_PORT` accordingly
   - Ensure you have the correct authentication credentials

## 🎨 Content Management

### Decap CMS Setup

1. **Access the CMS**:

   - Development: `http://localhost:3000/admin`
   - Production: `https://yourdomain.com/admin`

2. **Authentication Setup**:

   - For GitHub: Configure OAuth app in GitHub
   - For GitLab: Configure OAuth app in GitLab
   - Update the backend configuration in `static/admin/config.yml`

3. **Content Types**:
   - **Announcements**: School announcements with date ranges
   - **News**: Blog posts and news articles
   - **Events**: School events and activities
   - **Staff**: Faculty and staff profiles
   - **Gallery**: Photo galleries with captions
   - **Pages**: Static pages (About, Academics, etc.)
   - **Settings**: Site-wide settings and configuration

### Adding Content

1. **Through CMS**: Use the admin interface at `/admin`
2. **Directly**: Edit markdown files in the `content/` directory
3. **Images**: Place images in `public/images/` and reference them in content

## 🖼️ Adding School Photos

1. **Replace placeholder images** in `public/images/` with actual school photos
2. **Update image references** in content files and components
3. **Optimize images** for web (recommended: WebP format, appropriate sizing)

### Image Guidelines

- **School badge/logo**: Replace `school-badge.jpeg`
- **Staff photos**: Individual photos for each staff member
- **Campus photos**: Various angles of school buildings and facilities
- **Student activities**: Photos of students in various activities
- **Events**: Photos from school events and celebrations

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect to Vercel**:

   ```bash
   npm install -g vercel
   vercel
   ```

2. **Configure environment variables** in Vercel dashboard

3. **Deploy**:
   ```bash
   vercel --prod
   ```

### Netlify

1. **Connect repository** to Netlify
2. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `out` (if using static export)
3. **Configure environment variables** in Netlify dashboard

### Firebase Hosting

1. **Install Firebase CLI**:

   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Firebase**:

   ```bash
   firebase init hosting
   ```

3. **Build and deploy**:
   ```bash
   npm run build
   firebase deploy
   ```

## 🎨 Customization

### Colors (Brand Guidelines)

The website uses Vic View School's brand colors:

- **Primary (Maroon)**: `#7A0026` - Headers, buttons, highlights
- **Secondary (Gold)**: `#F4B400` - Accents, CTAs
- **Navy**: `#002147` - Navigation, footer, section backgrounds
- **White**: `#FFFFFF` - Content backgrounds
- **Light Gray**: `#F5F5F5` - Section separators

### Typography

- **Font**: Inter (Google Fonts)
- **Headings**: Bold weights for impact
- **Body**: Regular weight for readability

### Components

All components are located in `src/components/` and can be customized:

- **Header**: Navigation and branding
- **Footer**: Contact info and links
- **Hero**: Homepage banner with rotating slides
- **AnnouncementSlider**: Dynamic announcements
- **FloatingApplyButton**: Sticky apply button
- **WhatsAppFloat**: WhatsApp contact button

## 📝 Content Guidelines

### Writing Style

- **Tone**: Professional yet warm and welcoming
- **Language**: Clear, accessible English
- **Focus**: Student-centered, highlighting benefits and achievements

### Image Requirements

- **Format**: JPEG, PNG, or WebP
- **Size**: Optimized for web (under 500KB per image)
- **Dimensions**: Minimum 800px width for gallery images
- **Content**: High-quality photos showcasing school life

### SEO Best Practices

- **Page titles**: Unique and descriptive
- **Meta descriptions**: Compelling and under 160 characters
- **Headings**: Proper H1-H6 hierarchy
- **Alt text**: Descriptive alt text for all images
- **Internal linking**: Link between related pages

## 🔧 Development Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type checking
npm run type-check
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For technical support or questions about the website:

- **Email**: info@vicview.ac.ug
- **Phone**: +256 123 456 789
- **WhatsApp**: +256 123 456 789

## 📄 License

This project is proprietary to Vic View Nursery & Primary School Mpumudde.

---

**Built with ❤️ for Vic View Nursery & Primary School**

_Nurturing young minds for a brighter tomorrow since 1995_
