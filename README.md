# Cognis — Prototype Wireframes

A clickable prototype of **Cognis**, the system for proposing, tracking and showcasing projects in Temple University's IS&T capstone program.

**Live demo:** https://lee-timmi.github.io/cognis-prototype/

## Design direction: D · Navy Editorial
- Navy sidebar with gold accents
- Fraunces serif headlines and Inter body text
- Warm ivory background

## Screens (28)
| Flow | Screens |
|---|---|
| **Public** | P0 Welcome → P1 Showcase → P1R Search results → P2 Project detail |
| **Sign-in & onboarding** | A1 Sign in · A2 Role → A2b Profile → A2c Ready → A3 Welcome checklist |
| **Client** | C1 Home · C2 Proposal form → C2b Review & submit → C3 Submit failed / C3b Submitted · C4 Proposal detail (needs info) → C5 Revise → C6 Revision sent · S0 Conversations inbox · S1 Full conversation |
| **Instructor** | I1 Today · ① I2 Review · ② I3 Queue · ③ I4 Track · ④ I5 Showcase |
| **Student** | ST1 My project · ST2 Documents · ST3 Team tasks · ST4 Milestones & feedback |

## Using the prototype
- The page opens on **P0 · Welcome**.
- To switch screens, use the bar at the bottom of the page or the **←** / **→** keys.
- Links and buttons inside each screen also move between screens.
- To open a particular screen, add its ID to the URL, e.g. `…/cognis-prototype/#c1` or `#i3`.

## Responsive layout
The screens were designed at 1440px wide. They adapt to smaller screens:

| Width | Layout |
|---|---|
| > 1280px | Full desktop design |
| ≤ 1280px | Narrower side panels, tighter padding |
| ≤ 1024px | The sidebar becomes a top navigation strip; side panels stack below the main content |
| ≤ 768px | Grids collapse; wide tables scroll sideways |
| ≤ 560px | Phone layout: one column, compact spacing |

## Project structure
```
index.html              all 28 screens and the icon sprite
css/
  fonts.css             Inter and Fraunces web fonts
  base.css              reset, components and layout
  theme-navy.css        Navy Editorial theme variables
  responsive.css        breakpoints from desktop to phone
  img/metis-logo.png    logo
js/
  viewer.js             screen switcher (bottom bar, arrow keys, URL hash)
```

## Run locally
No build step is needed. Open `index.html` in a browser, or serve the folder:
```
python -m http.server 8000
```
Then go to http://localhost:8000.
