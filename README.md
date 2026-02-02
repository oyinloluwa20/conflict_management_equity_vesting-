# Co-Founder Conflict Management SaaS

A modern web application designed to help co-founding teams manage, track, and resolve conflicts effectively. This platform provides structured workflows for conflict documentation, collaborative resolution tracking, and equity management—essential tools for startup leadership teams.

## Overview

Co-founder conflicts can derail startups. This SaaS provides a centralized platform where founding teams can:

- **Document conflicts** with context, priority levels, and stakeholder involvement
- **Track resolution status** through collaborative workflows
- **Manage equity and compensation** discussions transparently
- **Analyze patterns** with built-in analytics and reporting
- **Model scenarios** for complex decisions affecting cap tables and vesting
- **Engage stakeholders** through a dedicated portal with controlled access

## Features

### Core Conflict Management
- **Conflict Reporting**: Create and categorize conflicts (Product, Finance, Operations, Personnel, Strategic)
- **Priority-Based Tracking**: Organize conflicts by Critical, High, Medium, and Low priority levels
- **Status Workflow**: Track conflicts through Open → In Progress → Resolved states
- **Collaborative Comments**: Team members can discuss and contribute to resolution

### Financial & Equity Tools
- **Cap Table Visualization**: View and manage equity distribution across shareholders
- **Equity Issuance**: Handle stock options, restricted stock units (RSUs), and other equity instruments
- **Vesting Schedules**: Define and track vesting schedules with cliff periods and vesting intervals
- **Scenario Modeling**: Project financial outcomes based on different resolution scenarios

### Analytics & Insights
- **Dashboard Statistics**: Real-time counts of open, in-progress, and resolved conflicts
- **Trend Analysis**: Identify patterns in conflict types and resolution times
- **Stakeholder Analytics**: Track involvement and contribution patterns

### Multi-Role Access
- **Co-Founder Dashboard**: Full access to conflict management and equity tools
- **Stakeholder Portal**: Limited view for investors, advisors, or other stakeholders
- **Role-Based Permissions**: Control who can create, edit, and resolve conflicts

## Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Unstyled, accessible component primitives
- **Recharts** - Data visualization and charts
- **React Hook Form** - Form state management
- **Sonner** - Toast notifications
- **Lucide React** - Icon library
- **Embla Carousel** - Carousel component
- **React DnD** - Drag and drop functionality
- **React Resizable Panels** - Resizable panel layouts

### Build & Development
- **Vite 6.3** - Next-generation build tool
- **PostCSS** - CSS transformations
- **TailwindCSS 4** - Utility-first CSS with Vite support

## Project Structure

```
src/
├── app/
│   ├── App.tsx                      # Main application component
│   └── components/
│       ├── Header.tsx               # Navigation header
│       ├── StatsCard.tsx            # Statistics display
│       ├── ConflictCard.tsx         # Conflict list item component
│       ├── ConflictDetailView.tsx   # Detailed conflict view
│       ├── NewConflictDialog.tsx    # Create conflict dialog
│       ├── IssueEquityDialog.tsx    # Equity issuance interface
│       ├── AnalyticsView.tsx        # Analytics and insights
│       ├── CapTableView.tsx         # Cap table management
│       ├── VestingScheduleView.tsx  # Vesting schedule management
│       ├── ScenarioModelingDialog.tsx # Financial scenario modeling
│       ├── StakeholderPortal.tsx    # External stakeholder access
│       ├── figma/
│       │   └── ImageWithFallback.tsx # Image component with fallback
│       └── ui/                      # Reusable UI components
│           ├── button.tsx, input.tsx, dialog.tsx, etc.
│           └── use-mobile.ts        # Mobile detection hook
└── styles/
    ├── index.css                    # Global styles
    ├── tailwind.css                 # Tailwind imports
    ├── theme.css                    # Theme variables
    └── fonts.css                    # Font definitions
```

## Getting Started

### Prerequisites
- Node.js 18+ or npm 10+
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Co-Founder\ Conflict\ Management\ SaaS_V_v2
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or with pnpm
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

### Build for Production

```bash
npm run build
```

This generates optimized production-ready files in the `dist/` directory.

## Usage

### Creating a Conflict Report
1. Click the "New Conflict" button in the header
2. Fill in conflict details (title, description, category, priority)
3. Assign relevant co-founders or team members
4. Submit to add to the dashboard

### Managing Conflicts
- **Filter**: Use search, status, and priority filters to find specific conflicts
- **Update Status**: Move conflicts through the workflow (Open → In Progress → Resolved)
- **View Details**: Click on any conflict card to see full details and discussion history
- **Add Comments**: Collaborate with team members to work toward resolution

### Equity Management
1. Navigate to the Equity/Cap Table section
2. Use "Issue Equity" to add new equity instruments
3. Define vesting schedules with cliff periods and intervals
4. Use Scenario Modeling to explore financial outcomes

## Key Components

### ConflictCard
Displays conflict summary with title, priority badge, assignees, and status.

### ConflictDetailView
Full conflict details with:
- Detailed description and metadata
- Status update controls
- Comment/discussion thread
- Related stakeholders
- History timeline

### CapTableView
Shows current equity distribution with:
- Shareholder names and percentages
- Equity breakdown by instrument type
- Visual representation of cap table

### AnalyticsView
Displays metrics and trends:
- Total conflicts and resolution rates
- Conflict type distribution
- Time-to-resolution analytics

### VestingScheduleView
Manages vesting schedules:
- Cliff period configuration
- Vesting interval settings
- Acceleration triggers

## Customization

### Themes & Styling
- Tailwind CSS configuration in `tailwind.config.ts`
- Theme variables in [src/styles/theme.css](src/styles/theme.css)
- Global styles in [src/styles/index.css](src/styles/index.css)

### Adding New Features
1. Create new components in `src/app/components/`
2. Use Radix UI primitives for accessible base components
3. Style with Tailwind utility classes
4. Follow existing TypeScript conventions

## Contributing

When contributing to this project:
- Follow TypeScript best practices
- Use Radix UI components for accessibility
- Style with Tailwind CSS utilities
- Keep components focused and modular
- Add PropTypes or TypeScript interfaces for component props

## Attribution

This project uses open-source libraries and components. See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for detailed attribution information.


