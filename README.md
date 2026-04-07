# 🏭 Mangalam HDPE Pipes - Premium Piping Solutions

A modern, responsive website for **Mangalam Industries** - showcasing high-quality HDPE pipes, fittings, and advanced industrial manufacturing solutions.

## ✨ Key Features

### 📷 Interactive Gallery & Image Zoom

- **Product gallery** with thumbnail previews
- **Smart magnifier zoom** that adapts to screen size:
  - Desktop: Side panel zoom (105% to the right)
  - Mobile/Tablet: Loupe-style zoom (follows cursor)
- Previous/Next navigation buttons
- Smooth image transitions
- Constrained zoom view (stays within container)

### 📊 Product Information

- **Technical specifications table** with certification details
- **8-Step Manufacturing Process workflow** with interactive tabs
- Step-by-step process explanations with images
- Quality assurance and compliance information
- Feature highlights section

### 🎯 Interactive Components

- **FAQ Accordion** - Expandable Q&A section
- **Industry carousel** - Scrollable use case showcase
- **Testimonials carousel** - Customer reviews and success stories
- **Download & Quote modals** - Lead capture forms
- **Sticky navbar** - Smart navigation with scroll behavior

### 📱 Fully Responsive Design

- **Desktop** (>1080px): Two-column layouts, side zoom panel
- **Tablet** (800-1080px): Optimized for touch, single column
- **Mobile** (<800px): Compact layouts, mobile-friendly interactions
- Adaptive font sizes and spacing
- Touch-optimized buttons and controls

## 📁 File Structure

```
Mangalam-HDPE-Pipes/
├── index.html             # Main HTML file
├── style.css              # Responsive styles
├── script.js              # Interactive features
├── README.md              # This documentation
└── /assists/              # Images & assets folder
    ├── logo.png           # Company logo
    ├── man.png            # Product image
    ├── hallmark.png       # BIS certification
    ├── ce.png             # CE certification
    ├── ISI-Mark-Black.svg # ISI certification
    └── [other images]
```

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required
- Optional: Local server for development

### Quick Start

#### Option 1: Direct File Open

```bash
# Simply open in browser
open index.html
```

#### Option 2: Python Server (Recommended)

```bash
# Python 3
python3 -m http.server 8000

# Then visit: http://localhost:8000
```

#### Option 3: Node.js Server

```bash
# If http-server installed globally
npx http-server

# Or install first
npm install -g http-server
http-server
```

## 💻 Technology Stack

- **HTML5** - Semantic markup & accessibility
- **CSS3** - Modern layout (Grid, Flexbox, Media Queries)
- **Vanilla JavaScript** - No frameworks, pure ES6
- **Lucide Icons** - Beautiful SVG icons library
- **Google Fonts** - Outfit typeface (300-700 weights)

## 🎨 Design System

### Color Palette

```css
Primary: #2B3990 (Navy Blue)
Secondary: #3b82f6 (Sky Blue)
Text: #111827 (Dark Gray)
Muted Text: #4b5563 (Medium Gray)
Background: #F9FAFB (Off White)
```

### Typography

- Font Family: Outfit (via Google Fonts)
- Heading Sizes: H1 (3rem), H2 (2.25rem), H3 (1.5rem)
- Base Font Size: 1rem
- Line Height: 1.5

### Spacing System

- Base Unit: 1rem (16px)
- Consistent padding/margin scale
- Responsive adjustments per breakpoint

## 🔧 Core JavaScript Functionality

### Gallery Functions

```javascript
updateGallery(index); // Switch main image
switchPreview(index); // Update thumbnail selection
```

### Interactive Components

```javascript
// Accordion/FAQ
faqItems - Click to toggle answers

// Process Tabs
processTabs - Click to view manufacturing steps
renderProcessContent() - Load step content

// Carousels
Smooth scroll with arrow navigation
```

### Magnifier Zoom Logic

- Calculates cursor position
- Maintains aspect ratio
- Responsive positioning (side/inline)
- Boundary clamping for mobile
- Smooth background position updates

## 📊 Page Sections

1. **Header/Navigation** - Sticky navbar with breadcrumb
2. **Hero Section** - Product gallery + key information
3. **Trust Badges** - Certifications (BIS, ISO, CE)
4. **Features** - 7 key product benefits
5. **Specifications** - Technical details table
6. **Manufacturing Process** - 8-step interactive workflow
7. **Industries** - Carousel of use cases
8. **FAQ** - Accordion with Q&A
9. **Testimonials** - Customer success stories
10. **Resources** - Downloadable documents
11. **CTA Forms** - Download specs & request quote
12. **Footer** - Links, contact, company info

## 📱 Responsive Breakpoints

```css
>1200px  - Desktop (full features)
1080px   - Large tablet
800px    - Tablet
480px    - Mobile
360px    - Small mobile
```

## ✅ Browser Support

| Browser | Version | Status          |
| ------- | ------- | --------------- |
| Chrome  | 90+     | ✅ Full Support |
| Firefox | 88+     | ✅ Full Support |
| Safari  | 14+     | ✅ Full Support |
| Edge    | 90+     | ✅ Full Support |
| Mobile  | Modern  | ✅ Optimized    |

### External Resources

- Icons: [Lucide Icons](https://lucide.dev)
- Fonts: [Google Fonts](https://fonts.google.com)
- Images: Product images & photography
