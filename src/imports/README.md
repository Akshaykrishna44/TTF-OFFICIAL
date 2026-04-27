# TTF Technologies Website

A modern, professional multi-page website for TTF Technologies built with React, TypeScript, Tailwind CSS, and React Router.

## 🚀 Features

- **6 Complete Pages**: Home, About, Products, Solutions, Consulting, Contact
- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Modern UI/UX**: Clean design with pink/purple gradient color scheme
- **React Router**: Smooth client-side navigation
- **TypeScript**: Type-safe code
- **Tailwind CSS**: Utility-first CSS framework
- **Figma Assets**: Integrated images and assets from Figma

## 📁 Project Structure

```
/src
  /app
    App.tsx                 # Main app component
    routes.ts               # React Router configuration
    /components
      RootLayout.tsx        # Layout with navigation and footer
    /pages
      Home.tsx              # Homepage with hero, services, missions
      About.tsx             # About page with team, credentials, journey
      Products.tsx          # Products showcase
      Solutions.tsx         # Solutions and packaged services
      Consulting.tsx        # Consulting services
      Contact.tsx           # Contact form and information
  /imports                  # Figma imported assets
  /styles
    fonts.css               # Font imports (Raleway)
    theme.css               # Color theme and design tokens
```

## 🎨 Design System

### Colors
- **Primary Pink**: `#de4396`, `#f76680`
- **Primary Purple**: `#57007B`
- **Primary Blue**: `#0e1f51`, Blue-900
- **Accent Pink**: `#ff3e54`
- **Backgrounds**: White, Gray-50, Purple-50, Pink-50

### Typography
- **Font Family**: Raleway (Google Fonts)
- **Weights**: 100-900 (Thin to Black)

## 🧭 Navigation Structure

1. **Home** (`/`) - Landing page with services overview
2. **About** (`/about`) - Company information, credentials, achievements
3. **Products** (`/products`) - T24 products and solutions
4. **Solutions** (`/solutions`) - Interface solutions and packaged services
5. **Consulting** (`/consulting`) - Consulting services and VAP
6. **Contact** (`/contact`) - Contact form and information

## 📄 Page Details

### Home Page
- Hero section with gradient text
- Services cards (5 services)
- TTF Mission (3 mission points)
- Journey section with statistics
- CTA section

### About Page
- Hero banner with image
- Team image gallery (7 images)
- About us text content
- Credentials grid (6 items)
- Achievements showcase (3 achievements)
- Journey timeline with milestones
- CTA section

### Products Page
- Banner section
- "What We Do" with team image
- Vision & Goal cards
- Products grid (6 products)
- Tech stack showcase (8 technologies)
- CTA section

### Solutions Page
- Banner section
- Interface Solutions (6 items)
- Packaged Solutions (TPS & TBROOM)
- Benefits statistics (3 metrics)
- CTA section

### Consulting Page
- Banner section
- Portfolio of Services (with images)
- Key Projects - VAP (10 services)
- Core Services (4 services)
- CTA section

### Contact Page
- Hero section
- Contact form (Name, Email, Company, Message)
- Contact information cards
- Office hours
- Map placeholder

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or pnpm package manager

### Steps

1. **Install Dependencies**
```bash
npm install
# or
pnpm install
```

2. **Start Development Server**
```bash
npm run dev
# or
pnpm dev
```

3. **Open Browser**
Navigate to `http://localhost:5173` (or the URL shown in terminal)

### Build for Production

```bash
npm run build
# or
pnpm build
```

The built files will be in the `/dist` folder.

## 🔧 Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS v4** - Styling
- **Lucide React** - Icons
- **Figma Assets** - Images and graphics

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Key Features by Page

### Navigation (All Pages)
- Sticky header with logo
- Desktop menu with active state
- Mobile hamburger menu
- "Get Started" CTA button
- Footer with links and copyright

### Home
- Gradient hero text
- Service cards with hover effects
- Mission cards with decorative elements
- Statistics showcase
- Multi-section layout

### About
- Image gallery grid layout
- Timeline with arrow indicators
- Achievement cards with images
- Credential cards with pink accents

### Products
- Product cards with icons
- Tech stack grid
- Vision/Goal info cards
- Gradient backgrounds

### Solutions
- Detailed solution descriptions
- Audit areas lists
- Statistics showcase
- Color-coded sections

### Consulting
- Figma imported service diagrams
- VAP services list
- Service cards with gradients
- Multiple image sections

### Contact
- Working contact form
- Form validation
- Contact information cards
- Office hours display
- Map placeholder

## 🚨 Troubleshooting

### Page Not Loading
- Refresh the browser (Ctrl+R or Cmd+R)
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Clear browser cache

### Images Not Showing
- Check that Figma assets are properly imported
- Verify asset URLs in the code
- Ensure you're using the correct import scheme (`figma:asset/...`)

### Styles Not Applied
- Verify Tailwind CSS is working
- Check `/src/styles/fonts.css` for font imports
- Ensure `/src/styles/theme.css` is loaded

## 📝 Customization Guide

### Change Colors
Edit the color values in your components:
- Pink: `text-pink-500`, `bg-pink-600`
- Purple: `text-purple-900`, `bg-purple-50`
- Blue: `text-blue-900`, `bg-blue-600`

### Add New Page
1. Create file in `/src/app/pages/NewPage.tsx`
2. Add route in `/src/app/routes.ts`
3. Add navigation link in `/src/app/components/RootLayout.tsx`

### Modify Content
- Edit the data arrays in each page component
- Update text content directly in JSX
- Replace images by changing import paths

## 📞 Support

For questions or issues with the TTF Technologies website, please contact the development team.

## 📜 License

© 2026 TTF Technologies. All rights reserved.

---

**Built with ❤️ by TTF Technologies Development Team**
