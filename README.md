# LeverVantage - Marketing Website

A modern, dark-mode marketing website for web + automation services, built with Next.js and TailwindCSS.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: TailwindCSS
- **Language**: TypeScript
- **Deployment**: Vercel
- **Package Manager**: npm (with virtual environment)

## 🎨 Design System

- **Background**: `#0d1117` (Dark)
- **Section Background**: `#161b22` (Darker)
- **Text Primary**: `#ffffff` (White)
- **Text Secondary**: `#c9d1d9` (Light Gray)
- **Text Muted**: `#8b949e` (Muted Gray)
- **Accent**: `#3b82f6` (Electric Blue)
- **Fonts**: Poppins (Headings), Inter (Body)

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ 
- Python 3.8+ (for virtual environment)

### Installation

1. **Activate Virtual Environment**
   ```bash
   source venv/bin/activate
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   - Create `.env.local` file with the required environment variables
   - Fill in your actual values (Google Analytics ID, API keys, etc.)

4. **Development Server**
   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles + Tailwind
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/               # Reusable components (to be created)
└── lib/                     # Utility functions (to be created)
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🌐 Deployment

The site is configured for Vercel deployment with:
- Automatic builds from Git
- Environment variable support
- Edge functions ready
- Optimized for performance

## 📊 Performance Targets

- **Performance**: >90
- **Accessibility**: >95
- **Best Practices**: >95
- **SEO**: >95

## Analytics

Google Analytics loads only on `levervantage.com` and `www.levervantage.com`. Preview deployments, localhost, and `launchlocalaz.com` do not load gtag, and event helpers are no-ops there.

Internal traffic: visit any page with `?internal=1` to set a first-party `lv_internal=1` cookie (1 year, `Path=/`, `SameSite=Lax`). Visit with `?internal=0` to clear it. When the cookie is present, gtag is configured with `traffic_type: 'internal'` so a GA4 internal-traffic filter can exclude those hits.

Conversion events:

- `generate_lead` with `method`: `booking_click` (Google Calendar booking CTAs), `form_submit` (successful homepage contact form), `email` (`mailto:` clicks), or `phone` (`tel:` clicks). Offering/plan params are included when available.
- `contact_cta_click` for contact CTAs that open the on-site form. Offering/plan params are included when available. These clicks are not counted as `generate_lead`, so a later successful form submit is the lead.
- `sign_up` with `method: 'kit'` and `location`: `newsletter_page` or `homepage_embed` after a successful Kit newsletter submission.

## 🔑 Environment Variables

Create a `.env.local` file with:

```env
# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Contact Form (Resend)
RESEND_API_KEY=your_resend_api_key_here

# reCAPTCHA v3
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_recaptcha_site_key_here
RECAPTCHA_SECRET_KEY=your_recaptcha_secret_key_here

# Kit newsletter form. Leave unset to hide /newsletter, nav links, and the homepage signup.
# Published inline form UID: 38b30a1d48
NEXT_PUBLIC_KIT_FORM_UID=38b30a1d48
```

## 🎯 Next Steps

1. ✅ Project Setup (Complete)
2. 🔄 Layout & Global Styles
3. 🔄 Hero Section
4. 🔄 Pricing & Services
5. 🔄 Benefits Section
6. 🔄 About Section
7. 🔄 Contact Form
8. 🔄 Final Polish
9. 🚀 Deploy to Vercel

## 📝 Notes

- Dark mode is enabled by default
- Google Analytics is scaffolded and ready for integration
- Contact form API route structure is prepared
- Mobile-first responsive design
- SEO meta tags configured
- Performance optimized with Next.js best practices
