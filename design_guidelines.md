# Design Guidelines for NIT Andhra Pradesh Career and Guidance Club Website

## Design Approach
**Reference-Based Approach**: Drawing inspiration from educational institutions and career guidance platforms like LinkedIn Learning and university portals, emphasizing trust, professionalism, and accessibility.

## Core Design Elements

### A. Color Palette
**Primary Colors (Trusted Blue Theme)**:
- Primary Blue: 210 85% 45% (Deep trusted blue for headers, buttons)
- Light Blue: 210 70% 85% (Backgrounds, hover states)
- Navy Blue: 215 100% 25% (Text, borders)

**Supporting Colors**:
- White: 0 0% 100% (Backgrounds, cards)
- Light Gray: 210 10% 95% (Section backgrounds)
- Dark Gray: 215 15% 25% (Body text)
- Accent Orange: 25 85% 60% (Fire animation, CTAs - used sparingly)

### B. Typography
**Font Family**: Inter (Google Fonts)
- Headers: 600-700 weight, sizes ranging from 2xl to 4xl
- Body text: 400-500 weight, base to lg sizes
- Navigation: 500 weight, base size

### C. Layout System
**Spacing System**: Tailwind units of 2, 4, 6, 8, 12, 16
- Container margins: p-8, m-6
- Card spacing: p-6, gap-8
- Section padding: py-12, px-8

### D. Component Library

**Header**:
- Fixed navigation with club logo/name (top-left)
- Horizontal menu bar (top-right): Home, Events, Quiz, Gallery, Opportunities, Stories, About Us
- Blue background with white text

**Cards** (Events, Stories, About Us):
- White background with subtle shadow
- Rounded corners (rounded-xl)
- 6px padding, hover elevation effect
- For Events: Rocket fire animation from bottom on hover using orange accent

**Buttons**:
- Primary: Blue background, white text, rounded-lg
- Secondary: White background, blue border, blue text
- "Start a Quiz!" button: Prominent placement, larger size

**Profile Cards** (About Us):
- Egg-shaped profile images using CSS transforms
- Hierarchical layout: Faculty Coordinator (top), Secretary, Co-secs, Joint secs, Executive members, Volunteers
- Card-based design with member details

**Gallery**:
- Grid layout with responsive columns
- Lightbox functionality for image viewing
- Hover effects with subtle scaling

### E. Page-Specific Design

**Home Page**:
- Welcome hero section with club introduction
- "Our Vision" section with descriptive content
- "Motivational Quotes" section with rotating quotes
- Prominent "Start a Quiz!" button leading to quiz page

**Events Page**:
- Card-based layout for upcoming events
- Each card: event thumbnail, title, description, date
- Rocket fire animation on hover (orange flames from bottom)

**Quiz Page**:
- Integration of provided quiz code maintaining blue theme consistency
- Progress indicators and interactive elements

**Gallery Page**:
- Masonry or grid layout for event images
- Modal/lightbox for full-size viewing
- Category filtering options

**Stories Page**:
- Success story cards with student photos and testimonials
- Timeline or grid layout
- Inspiring visual treatment

**About Us Page**:
- Hierarchical profile display
- Egg-shaped profile images
- Role-based groupings with clear visual separation

## Images
- **Club Logo**: Professional emblem in header (top-left)
- **Event Thumbnails**: High-quality images for each event card
- **Gallery Images**: Various event photos in different aspect ratios
- **Profile Photos**: Egg-shaped member photos for About Us page
- **Background Elements**: Subtle geometric patterns or gradients in blue tones
- **No Large Hero Image**: Focus on content-driven design with smaller, contextual images

## Animations
- **Rocket Fire Effect**: Orange flame animation on event card hover
- **Smooth Transitions**: 0.3s ease-in-out for hover states
- **Subtle Hover Effects**: Card elevation, button scaling (minimal)
- **Page Transitions**: Smooth navigation between sections

## Accessibility & Responsiveness
- Mobile-first responsive design
- High contrast ratios with blue/white color scheme
- Keyboard navigation support
- Screen reader friendly structure
- Touch-friendly button sizes (minimum 44px)