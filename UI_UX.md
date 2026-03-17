# UI/UX Design Document — VJBIOFUEL

## 1. Design Philosophy
**"Liquid Authority"**: The interface must feel as fluid as oil yet as solid as a high-tech refinery. It balances cinematic beauty with industrial utility, ensuring that technical data is presented with the same elegance as the brand story.

## 2. Visual Strategy
### 2.1 The "Liquid Transformation" Concept
- **Abstract Shaders**: Use Three.js to create a morphing, golden-black background that reacts subtly to mouse movement and scroll.
- **Micro-Animations**: Buttons and cards should have "viscous" hover states (slightly delayed, smooth transitions) to mimic the properties of oil.

### 2.2 Aesthetic Components
- **Typography**:
  - `Space Grotesk`: For headings, giving a geometric, futuristic, industrial feel.
  - `Inter`: For body copy, ensuring maximum readability for technical specs.
- **Color Palette**:
  - `Primary`: Amber Gold (`#C8963E`) - Representing the value of refined biofuel.
  - `Background`: Matte Black (`#0A0A0A`) - Representing the raw, industrial origin.
  - `Surface`: Glassmorphic panels with 4% opacity - For a premium, layered feel.
- **Lighting**: Subtle golden glow effects on interactive elements to guide the user's eye.

## 3. User Flows & Interaction Models
### 3.1 The Conversion Funnel (Fuel Buyers)
1. **Landing**: User arrives on the Hero section (high impact).
2. **Education**: User scrolls to "Transformation Story" (building trust in the tech).
3. **Product Discovery**: User navigates to the LDO specifications (technical validation).
4. **Acquisition**: User completes the "Get a Quote" form (lead generation).

### 3.2 Lead Generation Strategy
- **Low Friction**: Minimal fields (Name, Company, Volume required, Email).
- **Social Proof**: Strategic placement of ISO certifications and "Litres Recycled" counter near CTAs.

## 4. Responsive Design & Performance
- **Mobile First for Lead Gen**: The form and product specs must be perfectly legible and tappable on mobile devices.
- **GPU Optimization**: The 3D OilCanvas will automatically reduce complexity on mobile to ensure 60fps performance.
- **Skeleton States**: Premium "shimmer" loading states for product technical data.

## 5. Component Library (Key Items)
- **Product Specs Grid**: A clean, data-heavy grid for LDO flash points, viscosity, etc.
- **Impact Counter**: Animated numbers highlighting environmental savings.
- **Transformation Pipeline**: A visual map showing the journey from waste oil to biofuel.
