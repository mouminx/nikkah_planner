# Muslim Wedding Planning App - Claude Guide

## Project Overview

A culturally-aware wedding planning application specifically designed for Muslim/Desi weddings. Unlike Western wedding apps (Zola, The Knot), this supports multi-day events (Nikkah, Mehndi, Shaadi, Walima), full family collaboration from both sides, and cultural traditions across Kashmiri, Pakistani, Indian, and other Muslim communities.

## Tech Stack

- **Framework**: Next.js 14+ (App Router, Server Components)
- **Language**: TypeScript (strict mode)
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: NextAuth.js (email/password + Google OAuth)
- **UI**: Tailwind CSS + shadcn/ui components + Lucide icons
- **Drag & Drop**: @dnd-kit for goal/task reordering
- **Validation**: Zod schemas

## Design Philosophy

### Visual Design
- **Glassmorphism/Liquid Glass Effect**: Apple-inspired frosted glass aesthetic with:
  - Semi-transparent backgrounds (rgba with 0.25-0.4 opacity)
  - Backdrop blur (20px) and saturation (180%)
  - Subtle borders and inset highlights
  - Animated gradient blobs in background for depth
- **Color Palette**: Pink, orange, purple gradients (wedding theme)
- **Typography**: Prata for headings, Manrope for body
- **Animations**: Subtle, smooth transitions (300-600ms)

### UI Patterns
- Use `glass-card` and `glass-stat-card` classes for all cards
- Prefer gradient borders with `gradient-border-hover` class
- Event markers use numbered circles with gradient fills
- Collapsed states should persist during drag operations

## Architecture Patterns

### File Structure
```
src/
  app/
    (auth)/         - Login, register (public routes)
    (app)/          - Authenticated app (layout with sidebar + header)
      dashboard/
      events/
      guests/
      timeline/
      family/
      settings/
    (public)/       - Public RSVP (no auth required)
    api/            - API routes
  components/
    ui/             - shadcn/ui base components
    layout/         - Sidebar, Header
    events/         - Event-specific components
    timeline/       - Timeline, goals, milestones
  actions/          - Server actions (form handlers, mutations)
  lib/              - Utilities, Prisma client, auth config
  data/             - Static data (cultural traditions, default milestones)
```

### Data Model Key Concepts

1. **Wedding-Centric**: All data scoped to a Wedding
2. **Multi-Event**: Guests can attend different events (EventGuest junction table)
3. **Family Collaboration**: WeddingMember with role (BRIDE, GROOM, PARENT_BRIDE, etc.) AND permission (OWNER, ADMIN, EDITOR, VIEWER, GUEST_ONLY)
4. **Cultural Awareness**: CulturalProfile stores primary/secondary culture, auto-generates events and milestones
5. **Timeline Structure**: Milestones contain Goals, Goals contain Subtasks

### Server Components by Default
- All pages are Server Components unless "use client" is needed
- Use "use client" only for:
  - Interactive components (forms, modals, drag & drop)
  - Browser APIs (useState, useEffect, event handlers)
  - Third-party client libraries
- Fetch data in Server Components, pass as props to Client Components

### Server Actions Pattern
```typescript
// actions/example-actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function createExample(data: FormData) {
  const name = data.get("name") as string;

  await prisma.example.create({
    data: { name }
  });

  revalidatePath("/path"); // Invalidate cache
}
```

Always call `router.refresh()` or `revalidatePath()` after mutations.

## Code Conventions

### Component Structure
1. Imports (React, Next.js, third-party, local)
2. Type/interface definitions
3. Component function
4. Export statement

### Naming
- Components: PascalCase (e.g., `EventsTimeline`)
- Files: kebab-case (e.g., `events-timeline.tsx`)
- Server Actions: camelCase verbs (e.g., `createGuest`, `updateGoalDueDate`)
- CSS Classes: kebab-case (e.g., `glass-card`, `gradient-border-hover`)

### TypeScript
- Always define interfaces for props and complex data structures
- Use type inference where possible
- Avoid `any` - use `unknown` or proper types
- Prefer interfaces over types for object shapes

### Tailwind CSS
- Use utility classes, avoid custom CSS unless necessary
- Responsive breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Custom utilities in `@layer utilities` in globals.css
- Color variables use HSL format in CSS variables

## Critical Patterns to Follow

### 1. Permission Enforcement
Always check permissions before mutations:
```typescript
const membership = await prisma.weddingMember.findFirst({
  where: { userId: session.user.id, weddingId }
});

if (!membership || membership.permission === "VIEWER") {
  throw new Error("Insufficient permissions");
}
```

### 2. Date Handling
- Store dates as ISO strings in database
- Use `new Date().toISOString()` for consistency
- Display with `toLocaleDateString()` with locale options
- Timeline calculations in milliseconds

### 3. Optimistic UI Updates
1. Perform action
2. Call `router.refresh()` or `revalidatePath()`
3. Let Server Components re-fetch fresh data

### 4. Form Validation
- Client-side: HTML5 validation attributes
- Server-side: Zod schemas in server actions
- Display errors with form state or alerts

### 5. Glassmorphism Implementation
```tsx
<Card className="glass-card">
  <CardContent>
    {/* Content with see-through background */}
  </CardContent>
</Card>
```

Always ensure background has visual interest (gradients, patterns, blobs) for glass effect to be visible.

### 6. Animation Background
- Background uses `absolute` positioning (scrolls with page)
- Animated blobs use `animate-blob` class with staggered delays
- Blob animations should be subtle but noticeable
- Scale variation: 0.7 to 1.3
- Translation: 40-80px range

### 7. Drag & Drop (dnd-kit)
- Always preserve component state during drag
- Use `isDragging` flag to maintain collapsed states
- Apply opacity reduction when dragging
- Update sortOrder in database after drop

## Common Tasks

### Adding a New Page
1. Create route in `app/(app)/[route]/page.tsx`
2. Add Server Component with data fetching
3. Check authentication with `getSession()`
4. Add to sidebar navigation
5. Style with glass-card components

### Creating a New Server Action
1. Create/update file in `actions/`
2. Add `"use server"` directive at top
3. Validate session and permissions
4. Perform database mutation
5. Call `revalidatePath()` for affected routes

### Adding a shadcn/ui Component
```bash
npx shadcn-ui@latest add [component-name]
```
Components auto-install to `src/components/ui/`

### Database Schema Changes
1. Update `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name [description]`
3. Run `npx prisma generate` to update client
4. Update TypeScript types as needed

## Things to Avoid

❌ **Don't** use `"use client"` unless absolutely necessary
❌ **Don't** fetch data in Client Components - use Server Components
❌ **Don't** hardcode colors - use Tailwind classes or CSS variables
❌ **Don't** create new files unnecessarily - prefer editing existing
❌ **Don't** add features beyond requirements - keep it simple
❌ **Don't** skip permission checks in server actions
❌ **Don't** use `fixed` positioning for scrolling backgrounds
❌ **Don't** forget to call `router.refresh()` after mutations
❌ **Don't** expand cards during drag - maintain collapsed state
❌ **Don't** make glass backgrounds too opaque (max 0.4 alpha)

## Testing Approach

- Manual testing in development mode
- Test authentication flows (login, register, OAuth)
- Test permission levels (OWNER, ADMIN, EDITOR, VIEWER)
- Test multi-day events with different guest lists per event
- Test RSVP flow (authenticated and public)
- Test drag & drop with collapsed cards
- Test responsive design at mobile, tablet, desktop breakpoints
- Test glassmorphism visibility with different backgrounds

## Cultural Considerations

The app must respect and support:
- Multiple event types (NIKKAH, MEHNDI, SHAADI, WALIMA, DHOLKI, MAYUN, SANGEET, HALDI, etc.)
- Family roles from both bride and groom sides
- Cultural groups (KASHMIRI, PAKISTANI_PUNJABI, INDIAN_NORTH, BANGLADESHI, ARAB, SOMALI, etc.)
- Auto-generation of culturally-appropriate events and milestones
- Flexibility for custom traditions and events
- Family collaboration (not just couple-centric)

## Development Workflow

1. Read requirements carefully
2. Check existing patterns in codebase
3. Use Server Components by default
4. Style with glassmorphism patterns
5. Test authentication and permissions
6. Verify responsive design
7. Check browser console for errors
8. Test across different user roles

## Key Files Reference

- `src/lib/auth.ts` - Auth configuration and session helpers
- `src/lib/prisma.ts` - Prisma client singleton
- `src/app/globals.css` - Global styles, glassmorphism utilities
- `src/components/ui/card.tsx` - Base card with glass effect
- `src/app/(app)/layout.tsx` - Main app shell with animated background
- `src/data/cultural-traditions.ts` - Cultural event templates
- `prisma/schema.prisma` - Database schema

## Performance Considerations

- Use Server Components for data fetching (automatic deduplication)
- Minimize client-side JavaScript bundle
- Use Next.js Image component for images
- Lazy load heavy components with dynamic imports
- Keep blob animations performant (use transform/opacity only)
- Limit backdrop-blur usage to cards only (not full page)

## Accessibility

- Use semantic HTML elements
- Include ARIA labels for icon buttons
- Ensure sufficient color contrast
- Support keyboard navigation
- Test with screen readers
- Provide text alternatives for visual elements

---

**Remember**: This app serves Muslim/Desi families planning multi-day weddings with extended family involvement. Every decision should center on making this complex, culturally-rich process easier and more collaborative.
