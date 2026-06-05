# Guruprasad B - Portfolio Website

A premium, modern portfolio website built with React, Tailwind CSS, and Framer Motion featuring advanced animations and 3D effects.

## 🚀 Features

- **Modern Design**: Dark theme with cyan/blue gradient accents
- **3D Animations**: Floating 3D objects using Framer Motion
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Smooth Interactions**: Scroll animations, hover effects, and transitions
- **Professional Sections**: Hero, About, Projects, Skills, and Contact

## 📋 Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Animations**: Framer Motion
- **3D Graphics**: Three.js
- **Build Tool**: Vite
- **Deployment**: Manus

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd guruprasad_portfolio
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```
   The app will be available at `http://localhost:3000`

4. **Build for production**
   ```bash
   pnpm build
   ```

5. **Preview production build**
   ```bash
   pnpm preview
   ```

## 📁 Project Structure

```
guruprasad_portfolio/
├── client/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── FloatingObjects.tsx
│   │   │   ├── RotatingCube.tsx
│   │   │   └── ui/          # shadcn/ui components
│   │   ├── pages/           # Page components
│   │   ├── contexts/        # React contexts
│   │   ├── lib/             # Utility functions
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles & design tokens
│   └── index.html           # HTML template
├── server/                  # Backend placeholder
├── shared/                  # Shared types
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Design System

The portfolio uses a carefully crafted design system with:

- **Colors**: Dark background with cyan/blue accents
- **Typography**: Premium font stack with proper hierarchy
- **Spacing**: Consistent spacing scale for visual rhythm
- **Animations**: Smooth, purposeful transitions (Framer Motion)

All design tokens are defined in `client/src/index.css`

## 🔧 Key Components

### Hero Section
- Large gradient text with "Guruprasad B."
- Tech stack display
- Call-to-action buttons
- Floating 3D background objects

### About Section
- Professional bio
- Stats display (Projects, Certifications, Pages)
- 3D rotating cube visualization

### Projects Section
- Featured project cards
- Links to live demos and GitHub repos
- Technology tags for each project

### Skills Section
- Organized by category (Languages, Backend, Databases, AI/ML, Cloud & DevOps, Concepts)
- Interactive hover effects

### Contact Section
- Direct contact links (Email, Phone, LinkedIn, GitHub)
- Call-to-action button

## 🚀 Deployment

The portfolio is deployed on Manus and can be accessed at:
- **Domain**: `guruportfolio-8oxaqyns.manus.space`

To deploy your own version:
1. Push code to GitHub
2. Connect to Manus deployment platform
3. Configure environment variables if needed
4. Deploy with one click

## 📝 Customization

### Update Personal Information
Edit the component files to update:
- Name and bio in `components/Hero.tsx` and `components/About.tsx`
- Project details in `components/Projects.tsx`
- Skills in `components/Skills.tsx`
- Contact info in `components/Contact.tsx`

### Modify Colors
Update the color palette in `client/src/index.css`:
```css
:root {
  --primary: /* your color */;
  /* ... other colors */
}
```

### Add New Sections
1. Create a new component in `client/src/components/`
2. Import it in `client/src/pages/Home.tsx`
3. Add the section to the page

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Dependencies issues
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Build errors
```bash
# Check TypeScript errors
pnpm check

# Format code
pnpm format
```

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Guruprasad B**
- Email: gurubaskar2006@gmail.com
- Phone: +91 6374663350
- LinkedIn: [Guruprasad B](https://linkedin.com/in/guruprasad-b-74420135a)
- GitHub: [gurubaskar2006-oss](https://github.com/gurubaskar2006-oss)

## 🙏 Acknowledgments

- Built with React, Tailwind CSS, and Framer Motion
- UI components from shadcn/ui
- 3D graphics with Three.js
- Hosted on Manus

---

**Last Updated**: June 2026
