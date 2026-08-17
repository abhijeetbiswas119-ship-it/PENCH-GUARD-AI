# Pench Guard AI

Create a premium, production-quality, hackathon-winning web dashboard for an AI-powered wildlife conservation platform called:

PENCHGUARD AI

Automated Camera Trap Triage & Individual Tiger Movement Intelligence System

The application is designed for Pench Tiger Reserve, India, and is intended for forest officers, wildlife researchers, and field staff who are not necessarily data scientists.

The dashboard must feel like a real forest intelligence command center, not a generic admin dashboard.

The design should communicate:
Wildlife Intelligence + AI + Conservation + GIS + Real-Time Decision Support

1. DESIGN DIRECTION

Create a visually impressive but professional interface.

Style:

Premium modern SaaS dashboard

Wildlife-tech / conservation intelligence aesthetic

Dark forest-inspired theme

Deep charcoal / near-black background

Natural green accents

Subtle amber/orange for warnings

Red only for critical alerts

Glassmorphism used subtly

Soft shadows

Rounded but professional cards

Excellent spacing

High-quality typography

Minimal visual clutter

Smooth micro-interactions

Professional data visualization

Responsive desktop-first design

Avoid:

Cartoonish wildlife graphics

Excessive gradients

Neon colors

Generic AI robot imagery

Overly rounded childish UI

Excessive animations

Fake-looking statistics

The interface should look credible enough that a Forest Department officer could realistically use it.

2. GLOBAL LAYOUT

Create a persistent sidebar navigation.

Sidebar:

PenchGuard AI logo

Navigation:

Overview

Camera Trap Processing

Tiger Intelligence

Tiger Database

Reserve Map

Movement Analytics

Alerts

Human Review

Reports

System Health

Bottom of sidebar:

Offline Mode
● System running locally

Also display:

Pench Tiger Reserve
Nagpur Region, Maharashtra, India

3. TOP HEADER

Top header should contain:

Left:

PenchGuard AI
"Wildlife Intelligence Command Center"

Right:

Current processing status

Offline indicator

Last sync / last processing run

Notification icon

User profile

Example:

● OFFLINE — LOCAL PROCESSING

This is important because the actual problem requires the software to work without internet connectivity.

4. OVERVIEW / COMMAND CENTER

The Overview page should immediately communicate the current state of the reserve.

Hero section:

PENCH WILDLIFE INTELLIGENCE CENTER

Subtitle:

AI-powered camera-trap monitoring, tiger identification and movement intelligence

Add a primary action:

+ Process New Camera Trap Data

Secondary action:

View Latest Analysis

5. KEY PERFORMANCE CARDS

Create premium statistic cards.

Display:

Images Processed

48,291

Small text:
+12.4% from previous cycle

Blank Images

31,842

Small text:
65.9% filtered

Tigers Identified

27

Small text:
3 new individuals

Camera Stations

184

Small text:
176 active

Active Alerts

6

Small text:
2 high priority

Human Reviews

23

Small text:
8 awaiting review

Use icons and subtle visual indicators.

Do not make the dashboard look like a fake analytics website. The numbers should be presented as demo/sample data and structured so they can later be connected to the backend.

6. MAIN RESERVE MAP

The largest visual component on the Overview page should be an interactive Pench Reserve map.

Title:

TIGER MOVEMENT & OCCUPANCY

Map should show:

Camera trap stations

Tiger sighting points

Tiger home-range polygons

Movement paths

Core zone

Buffer zone

Village-adjacent areas

Alert locations

Use visual hierarchy:

Green:
Normal activity

Amber:
Potential deviation

Red:
High-priority alert

Add map controls:

Satellite / Terrain

Toggle Camera Stations

Toggle Tiger Sightings

Toggle Home Ranges

Toggle Alerts

Add a tiger selector:

Select Individual

All Tigers

T-01

T-02

T-17

T-21

When selecting a tiger, update the map and statistics.

7. TIGER PROFILE PANEL

When a tiger marker is selected, open a beautiful side panel.

Example:

TIGER T-17

Status:

● Active

Display:

Tiger ID

Number of captures

First seen

Last seen

Stations used

Estimated occupied area

Activity centroid

Current zone

Identification confidence

Show:

Identification Confidence
92%

Add a small gallery of recent tiger images.

Buttons:

View Full Profile

View Movement History

8. CAMERA TRAP PROCESSING PAGE

Create a dedicated page for processing raw SD-card data.

Title:

CAMERA TRAP TRIAGE

Large upload area:

Drop Raw Camera Trap Folder Here

Text:

"Process images directly from field SD cards. No internet connection required."

Show processing pipeline:

INGEST
   ↓
VALIDATE
   ↓
BLANK DETECTION
   ↓
SUBJECT DETECTION
   ↓
TIGER IDENTIFICATION
   ↓
DATABASE UPDATE


Display live progress:

Processing 6,421 / 10,000 images

Progress bar.

Statistics:

Images scanned

Blank detected

Relevant images

Tigers detected

Human detections

Review required

Processing time

Storage saved

9. SAFE QUARANTINE SYSTEM

Create a dedicated section:

SAFE IMAGE QUARANTINE

Show:

3,842 images classified as blank

Explain:

"Images are quarantined rather than permanently deleted. Human reviewers can restore any incorrectly classified frame."

Buttons:

Review Quarantine

Restore Selected

Approve Removal

Every image should show:

Thumbnail

AI confidence

Camera station

Timestamp

Reason for classification

This feature should visually communicate data safety and auditability.

10. TIGER INTELLIGENCE PAGE

Create a premium tiger intelligence workspace.

Header:

INDIVIDUAL TIGER INTELLIGENCE

Grid of tiger profile cards.

Each card contains:

Tiger image

Tiger ID

Status

Capture count

Last seen

Current zone

Identification confidence

Alert status

Example:

T-17

● Active

84 captures

Last seen:
18 Aug 2026

Zone:
Core → Buffer

⚠ Movement deviation detected

11. TIGER DATABASE PAGE

Create a professional searchable table.

Columns:

Tiger ID

Reference Image

First Seen

Last Seen

Captures

Stations

Occupied Area

Current Zone

Confidence

Status

Features:

Search

Filter

Sort

Export

View Profile

Clicking a tiger opens the complete tiger profile.

12. TIGER PROFILE PAGE

Create a detailed individual tiger page.

Header:

TIGER T-17

Show:

Large tiger image

Identification confidence

Current status

First seen

Last seen

Total detections

Stations visited

Occupancy area

Then create tabs:

Overview

Images

Movement

Occupancy

Alerts

Audit History

13. STRIPE IDENTIFICATION VISUALIZATION

Create a dedicated AI explanation component.

Title:

INDIVIDUAL IDENTIFICATION

Display:

Input Tiger

beside

Reference Match

Show:

T-17

Similarity:
92%

Then show:

Top Matches

T-17 — 92%
T-21 — 48%
T-08 — 31%

Add:

AI Decision: High Confidence Match

For low-confidence examples:

AI Decision: Human Review Required

This demonstrates explainability instead of pretending the AI is always correct.

14. HUMAN REVIEW CENTER

Create a dedicated review workspace.

Header:

HUMAN-IN-THE-LOOP REVIEW

Show:

23 images require human verification

Large image viewer.

Information panel:

Predicted Individual:
T-17

AI Confidence:
61%

Alternative Matches:

T-21 — 58%

T-08 — 44%

Buttons:

Confirm T-17

Assign T-21

Create New Individual

Reject Detection

Every action should create an audit record.

15. MOVEMENT ANALYTICS PAGE

Create an advanced wildlife analytics dashboard.

Title:

MOVEMENT INTELLIGENCE

Show a timeline for selected tiger.

Example:

T-17:

Station 01
↓
Station 04
↓
Station 07
↓
Station 12
↓
Buffer Station 18

Display:

Movement timeline

Distance travelled

Range centroid

Historical centroid

Current centroid

Range shift

Station usage

Core/buffer transitions

16. DEVIATION ANALYSIS

Create a visual comparison:

NORMAL BEHAVIOUR

vs

CURRENT OBSERVATION

Show:

Historical range:
Core Zone

Current range:
Core → Buffer

Centroid shift:
+17.8 km²

New station:
ST-42

Survey coverage:
Adequate

Deviation confidence:

91%

Use a clear visual indicator:

HIGH CONFIDENCE DEVIATION

17. ALERT CENTER

Create a highly polished alert management page.

Header:

WILDLIFE ALERT CENTER

Filter:

All

Critical

High

Medium

Resolved

Alert cards:

🚨 BUFFER MOVEMENT

Tiger T-17

Detected at:
ST-42

Confidence:
91%

Evidence:
3 independent captures

Status:
Open

Buttons:

Investigate

View on Map

⚠ NEW STATION DETECTION

Tiger T-08

Station:
ST-19

Confidence:
87%

⚠ PROLONGED ABSENCE

Tiger T-12

Last seen:
28 days ago

Survey coverage:
Adequate

18. ALERT INTELLIGENCE

Every alert should explain:

WHAT CHANGED?

Example:

"T-17 was detected at a station not previously used during its established observation history."

WHY DOES IT MATTER?

"Station is located within the buffer zone."

EVIDENCE

"3 independent detections across 2 days."

SURVEY QUALITY

"Camera coverage was active during the observation period."

CONFIDENCE

91%

RECOMMENDED ACTION

"Review recent sightings and inspect buffer-zone activity."

Do not claim that the system is making final wildlife-management decisions. Present it as a decision-support recommendation.

19. SURVEY EFFORT VALIDATION

Create a unique analytics widget:

SURVEY EFFORT AWARENESS

Display:

Active Cameras:
176 / 184

Coverage:
95.6%

New Cameras:
8

Inactive Cameras:
8

Then show:

Alert Reliability

High confidence:
78%

Reduced confidence:
15%

Suppressed:
7%

Explain:

"Movement alerts are adjusted when changes in camera coverage could explain new detections."

This feature should strongly highlight that the system handles one of the major real-world challenges described in the problem statement.

20. REPORTS PAGE

Create:

GENERATE FOREST INTELLIGENCE REPORT

Report types:

Tiger Activity Report

Occupancy Report

Movement Deviation Report

Camera Trap Processing Report

Human Review Report

Full Monitoring Cycle Report

Buttons:

Generate PDF

Export CSV

Export JSON

21. SYSTEM HEALTH

Create a system-health page.

Display:

CPU usage

RAM usage

Storage

AI model status

Database status

Processing queue

Last successful processing run

Example:

AI Engine
● Operational

Database
● Operational

Offline Mode
● Active

Storage
72% available

This reinforces that the system is designed for ordinary field laptops.

22. OFFLINE-FIRST DESIGN

The application must clearly communicate:

NO INTERNET REQUIRED

Add an elegant indicator:

● LOCAL / OFFLINE

The core dashboard, AI processing, database and analytics should work locally.

Do not make cloud services mandatory.

23. MICRO-INTERACTIONS

Use subtle animations:

Card hover

Map marker pulse for active alerts

Processing progress animation

Smooth page transitions

Skeleton loading

Success toast

Warning toast

Review confirmation animation

Do NOT use excessive animation.

The application must remain professional.

24. DEMO MODE

Create a clearly visible:

DEMO MODE

Because the hackathon prototype will use sample data.

Add a button:

Load Demo Monitoring Cycle

When clicked, populate the dashboard with realistic sample data.

This allows the entire project to be demonstrated even without a large dataset during the presentation.

25. SAMPLE DEMO SCENARIO

Create a predefined demo scenario:

Monitoring Cycle: PENCH-AUG-2026

Images:
48,291

Blank:
31,842

Relevant:
16,449

Tigers:
27

New Individuals:
3

Active Cameras:
176

Alerts:
6

Then demonstrate:

T-17

Normal historical range:
Core Zone

Current observation:
Buffer Station ST-42

System detects:

Movement Deviation — 91% confidence

Then open:

View Evidence

Show the three supporting images.

Then:

View on Map

Show the station and movement range.

Then:

Human Review

Show that a forest officer can review the AI decision.

This should be the central hackathon demo story.

26. UI QUALITY REQUIREMENTS

The final interface must:

Look premium

Feel fast

Be intuitive

Be accessible to non-technical users

Use clear labels

Avoid unnecessary technical jargon

Use consistent spacing

Use consistent iconography

Work on standard laptop screens

Be responsive

Have strong visual hierarchy

Use realistic sample data rather than lorem ipsum.

Do not use placeholder text such as "Lorem ipsum".

Do not create fake features that cannot be implemented.

Every visible button should either work or clearly be marked as a prototype/demo interaction.

27. BRANDING

Brand name:

PenchGuard AI

Tagline:

See. Identify. Understand. Protect.

Alternative subtitle:

AI-Powered Wildlife Intelligence for Pench Tiger Reserve

Use a minimal tiger-stripe inspired logo mark.

Do not use copyrighted logos.

28. FINAL EXPERIENCE

The final product should feel like:

A professional wildlife intelligence command center built for the Forest Department.

It should demonstrate:

AI

Blank detection + tiger detection + individual matching

Computer Vision

Tiger crop + stripe-based similarity

Database

Persistent individual history

GIS

Occupancy + movement map

Analytics

Behavioural deviation

Decision Support

Actionable alerts

Human-in-the-Loop

Review and correction

Offline Capability

Local processing without internet

Safety

Quarantine + audit trail + privacy safeguards

29. MOST IMPORTANT DESIGN PRINCIPLE

Do not make this look like a generic:

"AI Dashboard"

Make it look like a real wildlife monitoring and intelligence platform.

The first screen should immediately make a judge understand:

"Thousands of raw camera-trap images are being converted into actionable tiger intelligence."

The dashboard should tell a complete visual story:

RAW DATA → AI TRIAGE → TIGER ID → MOVEMENT → ALERT → HUMAN DECISION

Build the UI around this narrative.

30. DEVELOPMENT REQUIREMENT

Generate the frontend with clean, modular, reusable components.

Use:

React

TypeScript

Tailwind CSS

shadcn/ui or equivalent high-quality component system

Leaflet for maps

Recharts/Chart.js for analytics

Keep all demo data in structured JSON/mock files so that it can later be replaced by FastAPI endpoints.

Create a clean API-ready architecture.

The final result should be hackathon-winning in visual quality, technically credible, easy to demonstrate in 2–3 minutes, and directly aligned with the Pench Tiger Reserve problem statement.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/02435d36-34c4-49dd-bfe0-9bea54fa0541).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
