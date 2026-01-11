 # Narayan HLD — Content Creation Platform

## Project Overview

A private content creation dashboard for "Narayan ji" YouTube/Instagram channel focused on FAANG-level System Design (HLD) education. The platform streamlines the entire video creation workflow from script writing to posting.

**Creator:** Aditya Narayan
**Channel Tagline:** "Prepare while doom scrolling"
**Content Style:** 30-60 second Hinglish videos with humor, real-world analogies, and serialized storytelling

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Content | MDX (next-mdx-remote) |
| Diagrams | Mermaid (mermaid.js) |
| Icons | Lucide React |
| Hosting | Vercel |
| Repository | GitHub (Private) |

---

## Core Features

### 1. Dashboard
- Series overview (DNS, Load Balancer, Caching, etc.)
- Visual progress tracker per series (shows status of each day)
- Quick access to "Today's video"
- Streak counter (consecutive days posted)
- Click on any day card to open that video's page

### 2. Day Page (Main Workspace)
Four tabs:
- **Script Tab:** Full script with copy button, large readable text
- **Present Tab:** Full-screen Mermaid diagrams only (no text), for screen recording
- **Social Tab:** Platform-specific descriptions with copy buttons
- **Revision Tab:** Quick bullet points for personal revision

### 3. Status Tracker
Each video has a status:
- `draft` — Script in progress
- `scripted` — Script finalized
- `recorded` — Video recorded
- `edited` — Video edited
- `posted` — Published on platforms

### 4. Teleprompter Mode
- Large scrolling text for recording talking head
- Auto-scroll option with adjustable speed
- Minimal UI, just the script text
- Accessible from Script tab

### 5. Presentation Mode
- Full-screen view
- Only Mermaid diagrams visible
- No text, no UI chrome
- Swipe/click to navigate between frames
- Dark background optimized for screen recording

### 6. Copy Buttons
One-click copy for:
- Full script
- Individual script sections
- Reel caption (Instagram)
- YouTube title
- YouTube description
- Hashtags (platform-specific)
- Thumbnail text

---

## Data Model

### Series (in `/content/series.json`)
```json
{
  "series": [
    {
      "id": "dns",
      "title": "DNS",
      "description": "Domain Name System - Internet ki phonebook",
      "totalDays": 6,
      "order": 1
    },
    {
      "id": "load-balancer",
      "title": "Load Balancer",
      "description": "Traffic distribution across servers",
      "totalDays": 5,
      "order": 2
    }
  ]
}
```

### Day Content (in `/content/{series}/day-{n}.mdx`)

```mdx
---
title: "DNS — Why It Exists"
series: "dns"
day: 1
status: "posted"
publishedDate: "2025-01-15"
duration: "35 sec"
thumbnailText: "DNS = Phonebook 📖"
---

<Script>
Aaj tha FAANG HLD ka day 1 for me.

Dekho, 192.168.1.1 — easily yaad rehta hai? Chalo, agar yaad rehta bhi hai, kitne IP addresses yaad rakhoge?

Isi liye aaya DNS. Think of it like internet ki phonebook — tum naam dalo, wo ek process ke through IP fetch karke uspe redirect kar deta hai.

But ye phonebook kaam kaise karti hai? Wo kal bataunga.

Tada!
</Script>

<Frames>
<Frame title="The Problem" voiceover="192.168.1.1 yaad rehta hai?">
```mermaid
graph TD
    subgraph "Yaad kar sakte ho? 🤔"
        A["142.250.190.78 → Google"]
        B["172.217.14.206 → YouTube"]
        C["157.240.1.35 → Instagram"]
        D["20.205.243.166 → GitHub"]
    end
    E["🤯 Kitne yaad rakhoge?"]
```
</Frame>

<Frame title="The Solution" voiceover="Isi liye aaya DNS">
```mermaid
graph TD
    subgraph "📖 DNS = Internet ki Phonebook"
        A["google.com"] --> B["142.250.190.78"]
        C["youtube.com"] --> D["172.217.14.206"]
        E["instagram.com"] --> F["157.240.1.35"]
    end
```
</Frame>

<Frame title="The Flow" voiceover="Naam dalo, IP fetch, redirect">
```mermaid
graph LR
    A["😀 User"] -->|"google.com"| B["📖 DNS"]
    B -->|"142.250.190.78"| C["🌐 Website"]
```
</Frame>

<Frame title="Cliffhanger" voiceover="Kal bataunga...">
```mermaid
graph TD
    A["📖 DNS"] --> B["🔮 ???"]
    B --> C["Kal bataunga..."]
```
</Frame>
</Frames>

<Social>
<Reel>
DNS samajh lo 30 seconds mein 🔥

192.168.1.1 yaad hai? Nahi na. Isliye DNS exist karta hai.

Internet ki phonebook — naam do, IP lo.

Day 1 of FAANG HLD series. Follow for daily system design content!

#systemdesign #faang #coding #dsa #techinterview #developer #softwaredeveloper #india #hinditechcontent
</Reel>

<YouTubeTitle>
DNS Explained in 30 Seconds | FAANG HLD Day 1 | System Design
</YouTubeTitle>

<YouTubeDescription>
Day 1 of my FAANG High-Level Design series!

Today: DNS — Why does it exist?

DNS = Internet ki phonebook
- You give a name (google.com)
- DNS gives you the IP (142.250.190.78)
- Website opens!

But how does this phonebook actually work? Tomorrow we'll cover domain structure.

---

🔥 Follow the series:
Day 1: DNS Intro (You're here!)
Day 2: Domain Structure
Day 3: Resolution Flow
Day 4: Why Distributed
Day 5: DNS Records
Day 6: Real World Setup

---

#systemdesign #dns #faang #hld #interviewprep

---

Timestamps:
0:00 The Problem
0:05 What is DNS
0:15 How it works
0:25 Tomorrow's topic
</YouTubeDescription>
</Social>

<Revision>
- DNS = Domain Name System = Internet ki phonebook
- Converts domain names → IP addresses
- Without DNS, we'd have to remember IPs for every website
- Key insight: Human-readable names mapped to machine-readable addresses
</Revision>

<Timing>
| Timestamp | Content | Visual |
|-----------|---------|--------|
| 0:00-0:03 | Hook: "Aaj tha FAANG HLD..." | Talking head |
| 0:03-0:10 | Problem: "192.168.1.1 yaad hai?" | Frame 1 |
| 0:10-0:18 | Solution: "DNS = phonebook" | Frame 2 |
| 0:18-0:28 | Flow explanation | Frame 3 |
| 0:28-0:32 | Cliffhanger | Frame 4 |
| 0:32-0:35 | Sign-off: "Tada!" | Talking head |
</Timing>
```

### Global Config (in `/content/config.json`)
```json
{
  "hashtags": {
    "instagram": "#systemdesign #faang #coding #dsa #techinterview #developer #softwaredeveloper #india #hinditechcontent #narayanji",
    "youtube": "system design, faang, hld, interview prep, coding interview, tech india",
    "linkedin": "#SystemDesign #FAANG #TechInterview #SoftwareEngineering",
    "twitter": "#SystemDesign #FAANG #Coding #TechTwitter"
  },
  "signOff": "Tada!",
  "hookFormat": "Aaj tha FAANG HLD ka day {day} for me.",
  "recordingChecklist": [
    "Phone charged 80%+",
    "Storage free (1GB+)",
    "Good lighting",
    "Script practiced 2x",
    "Earbuds mic ready",
    "Camera lens clean"
  ]
}
```

---

## File Structure

```
narayan-hld/
├── app/
│   ├── layout.tsx                    # Root layout with dark theme
│   ├── page.tsx                      # Dashboard
│   ├── [series]/
│   │   └── [day]/
│   │       └── page.tsx              # Day page with tabs
│   ├── teleprompter/
│   │   └── [series]/
│   │       └── [day]/
│   │           └── page.tsx          # Teleprompter mode
│   └── present/
│       └── [series]/
│           └── [day]/
│               └── page.tsx          # Presentation mode (fullscreen)
├── components/
│   ├── ui/                           # shadcn components
│   ├── dashboard/
│   │   ├── SeriesCard.tsx            # Series overview card
│   │   ├── DayPill.tsx               # Status pill for each day
│   │   ├── StreakCounter.tsx         # Consecutive days counter
│   │   └── TodayCard.tsx             # Quick access to today's video
│   ├── day-page/
│   │   ├── ScriptTab.tsx             # Script view with copy
│   │   ├── PresentTab.tsx            # Embedded presentation
│   │   ├── SocialTab.tsx             # Social descriptions
│   │   ├── RevisionTab.tsx           # Quick revision notes
│   │   ├── TimingTable.tsx           # Timestamp breakdown
│   │   └── StatusDropdown.tsx        # Change video status
│   ├── shared/
│   │   ├── CopyButton.tsx            # Reusable copy button
│   │   ├── MermaidDiagram.tsx        # Mermaid renderer
│   │   ├── FrameNavigator.tsx        # Navigate between frames
│   │   └── Navbar.tsx                # Top navigation
│   ├── teleprompter/
│   │   ├── TeleprompterView.tsx      # Large scrolling text
│   │   └── SpeedControl.tsx          # Auto-scroll speed
│   └── presentation/
│       ├── FullscreenFrame.tsx       # Single frame view
│       └── FrameControls.tsx         # Next/prev controls
├── content/
│   ├── series.json                   # All series metadata
│   ├── config.json                   # Global config (hashtags, etc.)
│   ├── dns/
│   │   ├── day-1.mdx
│   │   ├── day-2.mdx
│   │   ├── day-3.mdx
│   │   ├── day-4.mdx
│   │   ├── day-5.mdx
│   │   └── day-6.mdx
│   ├── load-balancer/
│   │   └── ...
│   └── caching/
│       └── ...
├── lib/
│   ├── content.ts                    # MDX parsing utilities
│   ├── mdx-components.tsx            # Custom MDX components
│   └── utils.ts                      # Helper functions
├── hooks/
│   ├── useLocalStorage.ts            # Persist status locally
│   └── useCopyToClipboard.ts         # Copy hook
├── styles/
│   └── globals.css                   # Tailwind + custom styles
├── public/
│   └── fonts/                        # If custom fonts needed
├── tailwind.config.ts
├── next.config.js                    # MDX config
├── tsconfig.json
└── package.json
```

---

## Page Layouts

### Dashboard (`/`)

```
┌────────────────────────────────────────────────────────┐
│  🎬 Narayan ji HLD                        [Settings ⚙️] │
├────────────────────────────────────────────────────────┤
│                                                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │  📅 Today: DNS Day 3                    [Open →] │  │
│  │  Status: 🎬 Recording                            │  │
│  │  Streak: 🔥 2 days                               │  │
│  └──────────────────────────────────────────────────┘  │
│                                                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │  DNS (6 videos)                                  │  │
│  │  Internet ki phonebook                           │  │
│  │                                                  │  │
│  │  [✅1] [✅2] [🎬3] [📝4] [  5] [  6]              │  │
│  └──────────────────────────────────────────────────┘  │
│                                                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Load Balancer (5 videos)                        │  │
│  │  Traffic distribution across servers             │  │
│  │                                                  │  │
│  │  [📝1] [  2] [  3] [  4] [  5]                   │  │
│  └──────────────────────────────────────────────────┘  │
│                                                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Caching (4 videos)                              │  │
│  │  Speed up with stored data                       │  │
│  │                                                  │  │
│  │  [  1] [  2] [  3] [  4]                         │  │
│  └──────────────────────────────────────────────────┘  │
│                                                        │
└────────────────────────────────────────────────────────┘
```

**Status Legend:**
- `✅` = Posted (green)
- `✂️` = Edited (blue)
- `🎬` = Recorded (yellow)
- `📝` = Scripted (orange)
- `  ` = Empty/Draft (gray outline)

### Day Page (`/dns/1`)

```
┌────────────────────────────────────────────────────────┐
│  ← Dashboard    DNS Day 1    [📝 Scripted ▼] [▶️ Present]│
├────────────────────────────────────────────────────────┤
│                                                        │
│  ┌────────┬────────┬────────┬──────────┐               │
│  │ Script │ Frames │ Social │ Revision │               │
│  └────────┴────────┴────────┴──────────┘               │
│                                                        │
│  ═══════════════════════════════════════════════════   │
│                                                        │
│  (Tab content renders here based on selection)         │
│                                                        │
│  ═══════════════════════════════════════════════════   │
│                                                        │
├────────────────────────────────────────────────────────┤
│  Thumbnail: "DNS = Phonebook 📖"                   📋  │
│  Duration: ~35 sec                                     │
├────────────────────────────────────────────────────────┤
│  Timing:                                               │
│  0:00-0:03  Talking head (hook)                        │
│  0:03-0:10  Frame 1 (IPs)                              │
│  0:10-0:18  Frame 2 (phonebook)                        │
│  ...                                                   │
├────────────────────────────────────────────────────────┤
│  ← Intro                              Day 2: Structure →│
└────────────────────────────────────────────────────────┘
```

### Script Tab Content

```
┌────────────────────────────────────────────────────────┐
│                                              [📋 Copy] │
│                                       [🎤 Teleprompter]│
├────────────────────────────────────────────────────────┤
│                                                        │
│  Aaj tha FAANG HLD ka day 1 for me.                   │
│                                                        │
│  Dekho, 192.168.1.1 — easily yaad rehta hai? Chalo,   │
│  agar yaad rehta bhi hai, kitne IP addresses yaad     │
│  rakhoge?                                              │
│                                                        │
│  Isi liye aaya DNS. Think of it like internet ki      │
│  phonebook — tum naam dalo, wo ek process ke through  │
│  IP fetch karke uspe redirect kar deta hai.           │
│                                                        │
│  But ye phonebook kaam kaise karti hai? Wo kal        │
│  bataunga.                                             │
│                                                        │
│  Tada!                                                 │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Frames Tab Content

```
┌────────────────────────────────────────────────────────┐
│  Frame 2 of 4                            [▶️ Fullscreen]│
├────────────────────────────────────────────────────────┤
│                                                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │                                                  │  │
│  │         📖 DNS = Internet ki Phonebook           │  │
│  │                                                  │  │
│  │    ┌─────────────┬──────────────────┐           │  │
│  │    │  Name       │      IP          │           │  │
│  │    ├─────────────┼──────────────────┤           │  │
│  │    │ google.com  │ 142.250.190.78   │           │  │
│  │    │ youtube.com │ 172.217.14.206   │           │  │
│  │    │ instagram   │ 157.240.1.35     │           │  │
│  │    └─────────────┴──────────────────┘           │  │
│  │                                                  │  │
│  └──────────────────────────────────────────────────┘  │
│                                                        │
│  Voiceover: "Isi liye aaya DNS. Internet ki phonebook" │
│                                                        │
├────────────────────────────────────────────────────────┤
│        [←]    ● ● ◉ ●                           [→]    │
└────────────────────────────────────────────────────────┘
```

### Social Tab Content

```
┌────────────────────────────────────────────────────────┐
│  Instagram Reel                                    📋  │
├────────────────────────────────────────────────────────┤
│  DNS samajh lo 30 seconds mein 🔥                      │
│                                                        │
│  192.168.1.1 yaad hai? Nahi na. Isliye DNS exist...   │
│                                                        │
│  #systemdesign #faang #coding...                       │
├────────────────────────────────────────────────────────┤
│  YouTube Title                                     📋  │
├────────────────────────────────────────────────────────┤
│  DNS Explained in 30 Seconds | FAANG HLD Day 1         │
├────────────────────────────────────────────────────────┤
│  YouTube Description                               📋  │
├────────────────────────────────────────────────────────┤
│  Day 1 of my FAANG High-Level Design series!          │
│  Today: DNS — Why does it exist?                       │
│  ...                                                   │
├────────────────────────────────────────────────────────┤
│  Hashtags Only                                     📋  │
├────────────────────────────────────────────────────────┤
│  #systemdesign #faang #coding #dsa...                  │
└────────────────────────────────────────────────────────┘
```

### Revision Tab Content

```
┌────────────────────────────────────────────────────────┐
│  Quick Revision — DNS Day 1                            │
├────────────────────────────────────────────────────────┤
│                                                        │
│  • DNS = Domain Name System = Internet ki phonebook    │
│                                                        │
│  • Converts domain names → IP addresses                │
│                                                        │
│  • Without DNS, we'd memorize IPs for every website    │
│                                                        │
│  • Key: Human-readable names → machine addresses       │
│                                                        │
├────────────────────────────────────────────────────────┤
│  Interview one-liner:                                  │
│  "DNS is a distributed hierarchical naming system      │
│   that translates domain names to IP addresses"        │
└────────────────────────────────────────────────────────┘
```

### Teleprompter Mode (`/teleprompter/dns/1`)

```
┌────────────────────────────────────────────────────────┐
│                                              [✕ Close] │
├────────────────────────────────────────────────────────┤
│                                                        │
│                                                        │
│                                                        │
│         Aaj tha FAANG HLD ka                          │
│         day 1 for me.                                  │
│                                                        │
│         Dekho, 192.168.1.1 —                          │
│         easily yaad rehta hai?                         │
│                                                        │
│                    ↓                                   │
│                                                        │
│                                                        │
├────────────────────────────────────────────────────────┤
│  Speed: [Slow] [Medium] [Fast]      [▶️ Auto-scroll]   │
└────────────────────────────────────────────────────────┘
```

- Large text (24-32px minimum)
- Dark background
- Manual scroll or auto-scroll
- Minimal UI, just the words

### Presentation Mode (`/present/dns/1`)

```
┌────────────────────────────────────────────────────────┐
│                                                        │
│                                                        │
│                                                        │
│                                                        │
│           📖 DNS = Internet ki Phonebook               │
│                                                        │
│      ┌─────────────┬──────────────────┐               │
│      │  Name       │      IP          │               │
│      ├─────────────┼──────────────────┤               │
│      │ google.com  │ 142.250.190.78   │               │
│      │ youtube.com │ 172.217.14.206   │               │
│      └─────────────┴──────────────────┘               │
│                                                        │
│                                                        │
│                                                        │
│                                                        │
├────────────────────────────────────────────────────────┤
│   [←]              2 / 4                         [→]   │
│                                           [✕ Exit]     │
└────────────────────────────────────────────────────────┘
```

- Fullscreen, no browser chrome (use Fullscreen API)
- Only Mermaid diagram visible
- Swipe or arrow keys to navigate
- Tap anywhere to show/hide controls
- Dark background for screen recording
- Frame counter at bottom

---

## Component Specifications

### CopyButton
```tsx
interface CopyButtonProps {
  text: string;
  label?: string;        // "Copy" by default
  successLabel?: string; // "Copied!" by default
  variant?: "icon" | "button";
}
```
- Shows checkmark for 2 seconds after copy
- Toast notification optional

### MermaidDiagram
```tsx
interface MermaidDiagramProps {
  chart: string;
  theme?: "dark" | "light";
  className?: string;
}
```
- Dark theme by default
- Responsive sizing
- Error boundary for invalid syntax

### StatusDropdown
```tsx
type Status = "draft" | "scripted" | "recorded" | "edited" | "posted";

interface StatusDropdownProps {
  currentStatus: Status;
  onChange: (status: Status) => void;
}
```
- Color-coded options
- Persists to localStorage (for now)

### FrameNavigator
```tsx
interface FrameNavigatorProps {
  frames: Frame[];
  currentIndex: number;
  onChange: (index: number) => void;
  showVoiceover?: boolean;
}
```
- Dot indicators
- Swipe support on mobile
- Keyboard navigation (arrow keys)

---

## Styling Guidelines

### Theme
- **Background:** `#0a0a0a` (near black)
- **Card Background:** `#171717` (zinc-900)
- **Border:** `#262626` (zinc-800)
- **Text Primary:** `#fafafa` (zinc-50)
- **Text Secondary:** `#a1a1aa` (zinc-400)
- **Accent:** `#f59e0b` (amber-500) — your brand color

### Status Colors
- Draft: `#71717a` (zinc-500)
- Scripted: `#f97316` (orange-500)
- Recorded: `#eab308` (yellow-500)
- Edited: `#3b82f6` (blue-500)
- Posted: `#22c55e` (green-500)

### Typography
- **Headers:** Inter or system font, bold
- **Script text:** 18-20px for readability
- **Teleprompter:** 28-36px, extra line height

### Mobile First
- All layouts must work on mobile (375px width)
- Touch targets minimum 44x44px
- Swipe gestures for navigation

---

## User Flows

### Flow 1: Daily Recording Workflow

```
1. Open app on phone (narayan-hld.vercel.app)
2. See Dashboard → Today's video highlighted
3. Tap to open Day page
4. Script tab → Read/practice script
5. Tap "Teleprompter" → Large text view
6. Record talking head (hook + sign-off) on walk
7. Back home → Open "Frames" tab
8. Tap "Fullscreen" → Presentation mode
9. Screen record while narrating
10. Open "Social" tab
11. Copy Reel caption → Paste in Instagram
12. Copy YT title/description → Paste in YouTube
13. Change status to "Posted"
14. Done!
```

### Flow 2: Writing New Script

```
1. Open Dashboard
2. Click on empty day pill (e.g., DNS Day 4)
3. New page opens with template
4. Write script in MDX file (VS Code / GitHub)
5. Add Mermaid diagrams
6. Add social descriptions
7. Save → Status auto-updates to "Scripted"
8. Refresh app → Content appears
```

### Flow 3: Revision Before Interview

```
1. Open Dashboard
2. Click on any series
3. See all days listed
4. Open any day → "Revision" tab
5. Quick bullet points for each topic
6. Swipe through days for rapid review
```

---

## Settings Page (Future)

```
┌────────────────────────────────────────────────────────┐
│  Settings                                              │
├────────────────────────────────────────────────────────┤
│                                                        │
│  Recording Checklist                          [Edit]   │
│  □ Phone charged 80%+                                  │
│  □ Storage free (1GB+)                                 │
│  □ Good lighting                                       │
│  ...                                                   │
│                                                        │
│  Default Hashtags                             [Edit]   │
│  Instagram: #systemdesign #faang...                    │
│  YouTube: system design, faang...                      │
│                                                        │
│  Sign-off Phrase                              [Edit]   │
│  "Tada!"                                               │
│                                                        │
│  Teleprompter Speed                                    │
│  [Slow] [●Medium] [Fast]                               │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Implementation Priority

### Phase 1: MVP (Day 1 Shootable)
- [x] Next.js + Tailwind + shadcn setup
- [ ] Dashboard with series list
- [ ] Day page with Script tab + copy button
- [ ] Frames tab with Mermaid diagrams
- [ ] Presentation mode (fullscreen)
- [ ] DNS Day 1-6 content loaded

### Phase 2: Full Workflow
- [ ] Social tab with all copy buttons
- [ ] Status dropdown + localStorage persistence
- [ ] Teleprompter mode
- [ ] Revision tab
- [ ] Timing table

### Phase 3: Polish
- [ ] Settings page
- [ ] Streak counter
- [ ] PWA support (installable on phone)
- [ ] Recording checklist modal
- [ ] Keyboard shortcuts

---

## Deployment

### Vercel Setup
1. Connect GitHub repo
2. Auto-deploy on push to `main`
3. Environment: Production
4. Domain: `narayan-hld.vercel.app` (or custom)

### Privacy
- Repo is private
- No authentication needed (obscure URL is enough for MVP)
- Future: Add simple password protection if needed

---

## Content to Pre-load

Include all 6 DNS videos as sample content:

1. **DNS Day 1:** Why it exists (phonebook analogy)
2. **DNS Day 2:** Domain structure (root, TLD, domain)
3. **DNS Day 3:** Resolution flow (step by step)
4. **DNS Day 4:** Why distributed (scale, fault tolerance)
5. **DNS Day 5:** DNS records (A, AAAA, CNAME, MX)
6. **DNS Day 6:** Real world setup (GoDaddy example)

This gives you a complete series to test the full workflow.

---

## Notes for Claude Code

1. **Start simple:** Get Dashboard + Day Page working first
2. **MDX parsing:** Use `next-mdx-remote` for dynamic MDX loading
3. **Mermaid:** Initialize on client-side only (use dynamic import)
4. **Mobile first:** Test on 375px width throughout
5. **Copy functionality:** Use `navigator.clipboard.writeText()`
6. **Status persistence:** localStorage for now, no backend needed
7. **Fullscreen:** Use `document.documentElement.requestFullscreen()`

---

## Success Criteria

The app is ready when Aditya can:

1. ✅ Open on phone during walk
2. ✅ See today's video highlighted
3. ✅ Copy script for reference
4. ✅ Use teleprompter for recording
5. ✅ Screen record clean diagrams
6. ✅ Copy-paste social descriptions
7. ✅ Track what's posted vs pending
8. ✅ Revise topics before interviews

---

Build this. Ship it. Start posting. 🚀