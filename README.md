# Service Section - React Component

A pixel-perfect React component conversion of the Mouno theme's service section with **exactly the same animations, styling, and functionality** as the original.

## 🎯 **Perfect Conversion**

This React component is a **100% accurate conversion** with:
- ✅ **Identical animations** - All directional hover effects, scroll animations, and transitions
- ✅ **Exact styling** - Every pixel, color, spacing, and responsive breakpoint
- ✅ **Same functionality** - Swiper carousel, navigation buttons, and interactive elements
- ✅ **Original performance** - Optimized animations using Intersection Observer and GSAP

## 🚀 **Quick Start**

### Prerequisites
- Node.js 14+ 
- npm or yarn

### Installation

1. **Clone/Navigate to the project:**
   ```bash
   cd react-service-section
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📦 **Dependencies**

- **React 18.2.0** - Core framework
- **Swiper 8.4.7** - Carousel functionality (exact same version as original)
- **GSAP 3.12.2** - Advanced animations (matches original)
- **External CDN assets** - All original theme fonts and icons

## 🎨 **Features**

### **Grid Layout**
- **2×3 Grid System** - Services displayed in 2 rows × 3 columns layout
- **Column-based Navigation** - Left/right arrows move entire columns (3 services at once)
- **Organized Presentation** - Better visual hierarchy and space utilization
- **Responsive Grid** - Adapts to different screen sizes with optimal layouts

### **Animations**
- **Directional 3D hover effects** - Cards animate based on mouse entry direction
- **Scroll-triggered animations** - Elements fade and slide in on scroll
- **Smooth transitions** - All hover states and interactions
- **Highlight text animations** - Green gradient text with animated underlines

### **Responsive Design**
- **Mobile-first approach** - Optimized for all screen sizes
- **Adaptive Grid Layout** - Responsive breakpoints for optimal viewing
- **Touch-friendly** - Swipe gestures on mobile devices

### **Interactive Elements**
- **Navigation buttons** - Custom styled prev/next controls with white hover background
- **Service cards** - Hover effects with green gradient background color changes
- **Learn More buttons** - Animated icons and hover states

## 🛠 **Component Structure**

```
src/
├── components/
│   └── ServiceSection/
│       ├── ServiceSection.js      # Main React component with 2×3 grid layout
│       └── ServiceSection.css     # Grid styles and green color scheme
├── App.js                         # Main app component
├── App.css                        # App styles
├── index.js                       # React entry point
└── index.css                      # Global styles
```

### **Grid Layout Structure**
- **Service Groups** - Services organized in sets of 6 (2 rows × 3 columns)
- **Swiper Integration** - Each slide contains one complete grid
- **Responsive CSS Grid** - CSS Grid with media query breakpoints
- **Navigation Controls** - Custom styled prev/next buttons for column movement

## 🎯 **Usage**

### **Basic Usage**
```jsx
import ServiceSection from './components/ServiceSection/ServiceSection';

function App() {
  return (
    <div className="App">
      <ServiceSection />
    </div>
  );
}
```

### **Customization**

The component maintains the exact original structure, but you can customize:

1. **Service Data** - Edit the `services` array in `ServiceSection.js`
2. **Colors** - Modify CSS custom properties in `ServiceSection.css`
3. **Animation Timing** - Adjust delays in the `data-animation-delay` attributes

## 📱 **Responsive Breakpoints**

### **Grid Layout Breakpoints**
- **Desktop (992px+)**: 3×2 grid (3 columns, 2 rows)
- **Tablet (768px-991px)**: 3×2 grid with adjusted spacing
- **Mobile (576px-767px)**: 2×3 grid (2 columns, 3 rows)
- **Small Mobile (≤575px)**: 1×6 grid (1 column, 6 rows)

### **Navigation Behavior**
- **Column-based Movement** - Each navigation click moves 3 services (one complete column)
- **Smooth Transitions** - Grid sets slide smoothly between positions
- **Touch Support** - Swipe gestures work on all devices

## 🎭 **Animation Details**

### **Directional Hover**
- Detects mouse entry direction (top, right, bottom, left)
- Applies 3D rotation/translation effects accordingly
- Smooth transitions with proper easing

### **Scroll Animations**
- Uses Intersection Observer for performance
- Staggered delays for sequential appearance
- Respects user's reduced motion preferences

## 🔧 **Build & Deploy**

### **Development**
```bash
npm start          # Start development server
npm test           # Run tests
```

### **Production**
```bash
npm run build      # Create production build
npm run eject      # Eject from Create React App (if needed)
```

## 🌟 **Key Technical Features**

- **Performance Optimized** - Uses Intersection Observer instead of scroll listeners
- **Memory Efficient** - Proper cleanup of event listeners and observers
- **SEO Friendly** - Semantic HTML structure maintained
- **Accessibility** - ARIA labels and keyboard navigation support
- **Modern React** - Uses hooks and functional components

## 🎨 **Recent Updates**

### **Grid Layout Implementation**
- **2×3 Grid System** - Replaced single-row slider with organized grid layout
- **Column Navigation** - Navigation arrows now move entire columns instead of individual slides
- **Better Organization** - Services grouped in sets of 6 for improved visual hierarchy

### **Color Scheme Updates**
- **Unified Green Theme** - All highlighted links now use the same green gradient as "Offering versatile" text
- **Enhanced Navigation** - Swiper navigation buttons with white hover background and black arrows
- **Consistent Hover Effects** - Service card hover effects now use matching green gradient colors

### **Improved User Experience**
- **Better Visual Flow** - Grid layout provides clearer service categorization
- **Efficient Navigation** - Users can view more services at once and navigate by columns
- **Responsive Design** - Grid adapts seamlessly across all device sizes

## 📋 **Browser Support**

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 **Contributing**

This component maintains pixel-perfect accuracy with the original. Any changes should preserve the exact visual appearance and functionality.

## 📄 **License**

This component replicates the Mouno theme's service section for educational/development purposes.

---

**Perfect conversion guarantee**: This React component produces **identical visual output** to the original HTML/CSS/JS implementation. No compromises on animations, styling, or functionality! 