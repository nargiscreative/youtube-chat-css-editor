# OBS YouTube Chat CSS Editor - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from VS Code, CodePen, and other developer tools that combine code editing with live preview capabilities. The design prioritizes functionality and real-time feedback essential for OBS streaming workflows.

## Core Design Elements

### A. Color Palette
**Dark Theme Primary** (optimized for streaming environments):
- Background: 220 15% 8% (deep blue-gray)
- Surface: 220 12% 12% (elevated panels)
- Border: 220 10% 18% (subtle dividers)
- Text Primary: 220 5% 95% (high contrast white)
- Text Secondary: 220 5% 70% (muted text)
- Accent: 270 70% 65% (purple for active states)
- Success: 142 76% 36% (green for valid CSS)
- Error: 0 84% 60% (red for CSS errors)

### B. Typography
- **Primary Font**: 'Inter' via Google Fonts (clean, readable UI text)
- **Code Font**: 'JetBrains Mono' via Google Fonts (monospace for CSS editor)
- **Sizes**: text-sm for labels, text-base for content, text-lg for headings

### C. Layout System
**Tailwind Spacing**: Primary units of 2, 4, and 8 (p-2, h-8, m-4, gap-8)
- Split-screen layout: 50/50 editor and preview panels on desktop
- Responsive stacking on mobile (editor above, preview below)
- Fixed header with tools, scrollable content areas

### D. Component Library

**Editor Panel**:
- Monaco Editor integration with dark theme
- Syntax highlighting for CSS
- Line numbers and error indicators
- Resizable panels with drag handles

**Preview Panel**:
- YouTube chat message simulator
- Different message types (normal, member, moderator, owner)
- Real-time CSS application
- Scrollable chat container matching OBS dimensions

**Navigation & Controls**:
- Clean toolbar with import/export buttons
- CSS validation status indicator
- Save/load configuration dropdown
- Reset to default button

**Mock Chat Messages**:
- Realistic YouTube chat styling
- Various user badges and colors
- Emoji and text combinations
- Different message lengths and types

### E. Interactions
- Real-time CSS preview updates (no animations needed)
- Drag-to-resize panels
- Click-to-copy CSS output
- File drag-and-drop for CSS import

## Key Design Principles
1. **Developer-First**: Prioritize code readability and editing efficiency
2. **Real-Time Feedback**: Instant preview updates for seamless workflow
3. **OBS Integration**: Match browser source dimensions and behavior
4. **Professional Aesthetics**: Clean, modern interface suitable for streaming setups

## Layout Strategy
- **Header**: 64px fixed height with tools and branding
- **Main Area**: Split-panel layout with 4px resize handle
- **Editor**: Monaco editor with 16px padding
- **Preview**: Chat container with authentic YouTube styling
- **Footer**: Optional status bar for CSS validation messages

This design creates a professional, functional environment for OBS streamers to develop and test YouTube chat CSS modifications locally before applying them to their streaming software.