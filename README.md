# EduSphere AI

AI-powered personalized learning portfolios for students with adaptive curriculum and real-time progress tracking.

## Tech Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router v7
- Recharts (data visualization)

## Quick Start

```bash
npm install
npm run dev
```

The app opens at http://localhost:5173 by default.

## Architecture

**EduSphere AI** is a learner-centered platform combining AI-powered insights with visual analytics across four core areas:

1. **Dashboard** (`/`): Overview of learning progress, key metrics, and AI-generated insights.
2. **Analytics** (`/analytics`): Detailed skill mastery tracking and learning pattern analysis.
3. **Curriculum** (`/curriculum`): AI-generated personalized learning paths with adaptive sequencing.
4. **Profile** (`/profile`): Student learning style preferences, goals, and academic trajectory.

### Key Features
- Real-time progress visualization with charts and metrics
- AI-powered personalized curriculum recommendations
- Skill mastery tracking across multiple domains
- Learning analytics with trend analysis
- Student profile with learning preferences and goals
- Responsive dashboard for desktop and mobile

### Directory Structure

```
src/
  components/    # Reusable UI components (progress charts, skill cards, etc.)
  pages/         # Route-level components
  lib/           # Utilities (analytics helpers, AI integration hooks, data formatting)
  styles/        # Global styles (Tailwind config)
public/          # Static assets
```

## Emergent.sh Origin

- **EduSphere AI Portfolio** (EMT-003): AI-powered learning portfolio platform for students with real-time analytics dashboards, adaptive curriculum generation, skill mastery tracking, and personalized learning path recommendations using LLM integration.

## Next Steps

- [ ] Integrate LLM API for curriculum generation and recommendations
- [ ] Build student authentication and profile persistence
- [ ] Implement data visualization with advanced charting
- [ ] Create AI-powered assessment engine
- [ ] Add parent/teacher dashboard for monitoring progress
- [ ] Implement progress export and reporting features
- [ ] Build collaborative learning features
- [ ] Add gamification elements (badges, leaderboards)
