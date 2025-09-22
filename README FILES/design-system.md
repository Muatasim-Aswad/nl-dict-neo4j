# Dutch Dictionary UI/UX Design

## Design System

### Color Palette

#### Primary Colors

- **Orange Primary**: `#FF6B35` (Dutch heritage color)
- **Orange Light**: `#FF8C66`
- **Orange Dark**: `#E55A2B`

#### Neutral Colors

- **White**: `#FFFFFF`
- **Gray 50**: `#F9FAFB`
- **Gray 100**: `#F3F4F6`
- **Gray 200**: `#E5E7EB`
- **Gray 300**: `#D1D5DB`
- **Gray 400**: `#9CA3AF`
- **Gray 500**: `#6B7280`
- **Gray 600**: `#4B5563`
- **Gray 700**: `#374151`
- **Gray 800**: `#1F2937`
- **Gray 900**: `#111827`

#### Semantic Colors

- **Success**: `#10B981`
- **Warning**: `#F59E0B`
- **Error**: `#EF4444`
- **Info**: `#3B82F6`

#### Dark Mode

- **Background**: `#0F172A`
- **Surface**: `#1E293B`
- **Border**: `#334155`

### Typography

#### Font Families

- **Sans**: `Inter, system-ui, sans-serif`
- **Mono**: `JetBrains Mono, Consolas, monospace`

#### Font Scales

- **xs**: `12px` (0.75rem)
- **sm**: `14px` (0.875rem)
- **base**: `16px` (1rem)
- **lg**: `18px` (1.125rem)
- **xl**: `20px` (1.25rem)
- **2xl**: `24px` (1.5rem)
- **3xl**: `30px` (1.875rem)
- **4xl**: `36px` (2.25rem)
- **5xl**: `48px` (3rem)

### Spacing Scale

- **0**: `0px`
- **1**: `4px`
- **2**: `8px`
- **3**: `12px`
- **4**: `16px`
- **5**: `20px`
- **6**: `24px`
- **8**: `32px`
- **10**: `40px`
- **12**: `48px`
- **16**: `64px`
- **20**: `80px`
- **24**: `96px`

### Component Library

#### Buttons

```tsx
// Primary Button
<button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
  Primary Action
</button>

// Secondary Button
<button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors">
  Secondary Action
</button>

// Ghost Button
<button className="text-orange-500 hover:bg-orange-50 px-4 py-2 rounded-lg font-medium transition-colors">
  Ghost Action
</button>
```

#### Input Fields

```tsx
// Text Input
<div className="space-y-1">
  <label className="block text-sm font-medium text-gray-700">Word</label>
  <input
    type="text"
    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors"
    placeholder="Enter Dutch word..."
  />
</div>

// Search Input
<div className="relative">
  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
  <input
    type="search"
    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors"
    placeholder="Search Dutch words..."
  />
</div>
```

#### Cards

```tsx
// Word Card
<div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
  <div className="flex items-start justify-between mb-2">
    <h3 className="text-lg font-semibold text-gray-900">lopen</h3>
    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">verb</span>
  </div>
  <p className="text-gray-600 text-sm mb-4">to walk, to run</p>
  <div className="flex flex-wrap gap-2">
    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">infinitive</span>
    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">irregular</span>
  </div>
</div>
```

## Wireframes

### 1. Home Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│ [Dutch Dictionary Logo]              [🌙] [Settings] [Menu] │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│           Welcome to Dutch Dictionary                       │
│        Your comprehensive Dutch language companion         │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🔍 Search Dutch words...                    [Search]   │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐             │
│ │ 📝      │ │ 🏃      │ │ 🎨      │ │ ⚡      │             │
│ │ Verbs   │ │ Nouns   │ │Adjective│ │ Adverbs │             │
│ │ 1,234   │ │ 2,567   │ │ 892     │ │ 445     │             │
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘             │
│                                                             │
│ Featured Word of the Day                                    │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ gezellig (adjective)                                    │ │
│ │ A uniquely Dutch word meaning cozy, fun, or nice...    │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Recent Activity                                             │
│ • 5 new words added today                                   │
│ • "wandelen" was viewed 23 times                           │
│ • 12 users contributed this week                           │
└─────────────────────────────────────────────────────────────┘
```

### 2. Search Results Page

```
┌─────────────────────────────────────────────────────────────┐
│ [Logo] ┌─────────────────────────────┐ [🔍] [🌙] [Settings] │
│        │ lopen                       │                     │
│        └─────────────────────────────┘                     │
├─────────────────────────────────────────────────────────────┤
│ Filters: [All] [Verbs] [Nouns] [Adjectives] [Advanced ▼]   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Found 8 results for "lopen"                                │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ lopen                                          [verb]   │ │
│ │ to walk, to run                                         │ │
│ │ Forms: loop, loopt, liep, gelopen                      │ │
│ │ Related: rennen, wandelen                              │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ oplopen                                        [verb]   │ │
│ │ to run up, to catch up                                  │ │
│ │ Forms: loop op, loopt op, liep op, opgelopen           │ │
│ │ Related: inhalen, bijhouden                            │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [Previous] [1] [2] [3] [Next]                              │
└─────────────────────────────────────────────────────────────┘
```

### 3. Word Detail Page

```
┌─────────────────────────────────────────────────────────────┐
│ [Logo] [Search Bar]                        [🌙] [Settings] │
├─────────────────────────────────────────────────────────────┤
│ ← Back to search                                            │
│                                                             │
│ lopen                                              [verb]   │
│ /ˈloːpə(n)/                                    [🔊 Play]   │
│                                                             │
│ to walk, to run                                             │
│                                                             │
│ ┌─ Forms ─┐ ┌─ Relations ─┐ ┌─ Examples ─┐ ┌─ Etymology ─┐ │
│ │ Active  │ │            │ │            │ │             │ │
│ └─────────┘ └────────────┘ └────────────┘ └─────────────┘ │
│                                                             │
│ Conjugation Forms:                                          │
│ • Infinitive: lopen                                         │
│ • Present (ik): loop                                        │
│ • Present (jij/u): loopt                                    │
│ • Present (hij/zij): loopt                                  │
│ • Present (wij/jullie/zij): lopen                          │
│ • Past (ik/jij/hij/zij): liep                             │
│ • Past (wij/jullie/zij): liepen                           │
│ • Past Participle: gelopen                                 │
│ • Present Participle: lopend                               │
│                                                             │
│ Properties:                                                 │
│ ✓ Irregular                                                 │
│ ✗ Separable                                                 │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ [Edit Word] [Add to Collection] [Report Issue]         │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 4. Add New Word Form

```
┌─────────────────────────────────────────────────────────────┐
│ [Logo] [Search Bar]                        [🌙] [Settings] │
├─────────────────────────────────────────────────────────────┤
│ Add New Word                                                │
│                                                             │
│ Step 1 of 3: Basic Information                            │
│ ████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ │
│                                                             │
│ Word Text *                                                 │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ wandelen                                                │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Word Type *                                                 │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Verb ▼                                                  │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Forms (check all that apply)                               │
│ ☑ Infinitive  ☐ Present   ☐ Past      ☐ Past Participle  │
│ ☐ Imperative  ☐ Irregular ☐ Separable                     │
│                                                             │
│ Translation/Meaning                                         │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ to walk leisurely, to stroll                           │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│              [Cancel] [Save Draft] [Next Step →]           │
└─────────────────────────────────────────────────────────────┘
```

### 5. Mobile Layout (320px width)

```
┌─────────────────────┐
│ [☰] Dutch Dict [🌙] │
├─────────────────────┤
│                     │
│ ┌─────────────────┐ │
│ │ 🔍 Search...    │ │
│ └─────────────────┘ │
│                     │
│ Quick Browse        │
│ ┌────┐ ┌────┐       │
│ │Verb│ │Noun│       │
│ │1.2k│ │2.5k│       │
│ └────┘ └────┘       │
│ ┌────┐ ┌────┐       │
│ │Adj │ │Adv │       │
│ │892 │ │445 │       │
│ └────┘ └────┘       │
│                     │
│ Word of the Day     │
│ ┌─────────────────┐ │
│ │ gezellig        │ │
│ │ cozy, nice      │ │
│ │ [View Details]  │ │
│ └─────────────────┘ │
│                     │
│ Recent Activity     │
│ • 5 new words       │
│ • Popular: wandelen │
└─────────────────────┘
```

## User Flow Diagrams

### Primary User Journey: Searching for a Word

```
[Home Page]
    ↓ (user types "lopen")
[Search Results]
    ↓ (user clicks on "lopen")
[Word Detail Page]
    ↓ (user clicks "Related Words")
[Related Words View]
    ↓ (user clicks "rennen")
[New Word Detail Page]
```

### Secondary User Journey: Adding a New Word

```
[Any Page]
    ↓ (user clicks "Add Word")
[Add Word Form - Step 1: Basic Info]
    ↓ (user fills form and clicks "Next")
[Add Word Form - Step 2: Relationships]
    ↓ (user adds relationships and clicks "Next")
[Add Word Form - Step 3: Review]
    ↓ (user confirms and clicks "Create")
[Success Page with Word Details]
```

## Accessibility Features

### Keyboard Navigation

- Tab order follows logical flow
- All interactive elements are focusable
- Skip navigation links for screen readers
- Clear focus indicators

### Screen Reader Support

- Semantic HTML structure
- Proper heading hierarchy
- ARIA labels for complex interactions
- Alt text for all images

### Color and Contrast

- WCAG 2.1 AA compliant contrast ratios
- Information not conveyed by color alone
- High contrast mode support
- Sufficient color differences

### Responsive Design

- Mobile-first approach
- Touch targets minimum 44px
- Readable text at 200% zoom
- Flexible layouts that adapt to content

## Animation and Interaction Guidelines

### Micro-interactions

- **Hover states**: Subtle color changes and shadows
- **Loading states**: Skeleton screens and progress indicators
- **Transitions**: 200-300ms ease-in-out for state changes
- **Focus states**: Clear visual feedback for keyboard navigation

### Page Transitions

- **Navigation**: Slide transitions between major sections
- **Modal**: Fade in/out with backdrop blur
- **Form steps**: Slide left/right between steps
- **Search**: Instant results with fade-in animation

### Performance Considerations

- `prefers-reduced-motion` media query support
- Hardware acceleration for smooth animations
- Optimize for 60fps on mobile devices
- Cancel animations during heavy operations

This design system provides a solid foundation for building a cohesive, accessible, and user-friendly Dutch Dictionary frontend that will work beautifully across all devices and user needs.
