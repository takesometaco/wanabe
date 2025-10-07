# Design Guidelines: Educational Rating Platform

## Design Approach
**System-Based with Community Platform Influences**
- Primary: Material Design principles for clean, functional interface
- Inspiration: RateMyProfessors, Yelp for review/rating patterns
- Focus: Information clarity, easy navigation, trustworthy presentation
- Principle: Functional first, with warm, approachable aesthetics for educational community

## Color Palette

**Light Mode:**
- Primary: 220 90% 50% (Trust blue - educational authority)
- Primary Hover: 220 90% 45%
- Secondary: 210 15% 25% (Dark slate text)
- Background: 0 0% 100% (Pure white)
- Surface: 210 20% 98% (Light gray cards)
- Border: 220 15% 90%
- Success: 145 65% 45% (Positive ratings)
- Warning: 45 95% 55% (Medium ratings)
- Error: 0 70% 55% (Low ratings)

**Dark Mode:**
- Primary: 220 85% 60%
- Primary Hover: 220 85% 55%
- Secondary: 210 15% 85%
- Background: 220 20% 10%
- Surface: 220 15% 15%
- Border: 220 10% 25%

## Typography

**Font Stack:**
```
Primary: 'Inter', 'Segoe UI', system-ui, sans-serif
Headings: 'Inter', 'Segoe UI', system-ui, sans-serif
Monospace (ratings): 'JetBrains Mono', monospace
```

**Scale:**
- Hero/H1: text-4xl lg:text-5xl font-bold (Главная страница)
- H2: text-3xl font-bold (Страница поиска)
- H3: text-2xl font-semibold (Карточки учителей)
- H4: text-xl font-semibold (Формы)
- Body: text-base (Отзывы)
- Small: text-sm (Метаданные)
- Rating Numbers: text-5xl font-bold (Общая оценка)

## Layout System

**Spacing Primitives:** Use units 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section spacing: py-12 to py-16
- Card gaps: gap-4 to gap-6
- Form spacing: space-y-4

**Grid System:**
- Max container width: max-w-7xl
- Search results: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Review cards: Single column, max-w-4xl
- Forms: max-w-2xl centered

## Component Library

### Navigation
- Fixed header with logo, search bar, category toggle
- Breadcrumbs for deep navigation
- Back buttons in forms
- Bottom padding for mobile touch targets

### Cards
**Teacher/School Cards:**
- Elevated surface (shadow-md)
- Large rating display (left side, colored by score)
- Title, institution, subject (right side)
- Review count badge
- Hover: shadow-lg transition

**Review Cards:**
- Border-left accent (colored by rating)
- Rating stars + difficulty indicator
- Grade received badge
- Review text with expand/collapse for long content
- Timestamp bottom-right

### Forms
**Search:**
- Prominent search bar with icon
- Real-time suggestions dropdown
- "Добавить" button when no results (primary colored)

**Add Forms:**
- Multi-step with progress indicator
- Dropdown selects for regions/cities (not text input)
- Clear step headers
- Submit button bottom-right

**Review Form:**
- Star rating selector (interactive hover states)
- Slider for difficulty (1-5 with labels)
- Grade selector (2-5 buttons)
- Textarea for review (min-height: 120px)
- Character counter

### Data Visualization
**Rating Distribution Graph:**
- Horizontal bar chart
- 5 rows (ratings 5 to 1, top to bottom)
- Bars colored by rating (green to red gradient)
- Vote count on right side
- Total votes below graph

**Overall Rating Display:**
- Large number (text-6xl)
- Star visualization below
- "из 5" label
- Review count below

### Buttons
- Primary: Solid colored (Добавить, Отправить)
- Secondary: Outline (Отмена)
- Sizes: Regular forms, large CTAs
- Full-width on mobile

## Page-Specific Layouts

### Home Page
- Centered layout, max-w-4xl
- Large heading: "Оцените учителя или учебное заведение"
- Two large choice cards (Учителя / Школы и ВУЗы)
- Icons above text
- Equal width, grid-cols-1 md:grid-cols-2

### Search/Results Page
- Search bar top center
- Filter pills below (Область, Город)
- Results in 2-3 column grid
- Empty state with "Добавить" CTA

### Teacher Profile
- Hero section: Name, Institution, Subject
- Overall rating (left column)
- Rating graph (right column)
- "Оставить отзыв" button prominent
- Reviews list below

### Add Forms
- Step indicator top
- Form fields centered, max-w-2xl
- Helper text for each field
- Navigation: Back + Continue/Submit

## Interactive States
- Hover: Subtle scale (scale-105) on cards
- Focus: Ring-2 ring-primary on inputs
- Active: Slight darken on buttons
- Loading: Skeleton screens for async content
- Error: Red border + message below field

## Images
**Hero Section:** NO large hero image
**Icons:** Use Heroicons for UI elements (search, checkmark, star, school building, user)
**Illustrations:** Optional decorative elements on empty states

## Accessibility
- High contrast ratios (4.5:1 minimum)
- Keyboard navigation support
- ARIA labels for rating controls
- Focus visible indicators
- Touch targets minimum 44x44px
- Dark mode toggle

## Animations
**Minimal & Purposeful:**
- Page transitions: Fade (200ms)
- Rating stars: Fill animation on submit
- Cards: Hover lift (transform 150ms)
- Form validation: Shake on error
- No scroll animations, no parallax