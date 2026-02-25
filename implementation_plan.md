# Goal Description
Create "Revie", a modern, dockerized web platform in Spanish to enable clothing donation for vulnerable communities in San Juan de Miraflores, Lima, Peru. The platform will facilitate the transition to a circular economy by connecting donors with people in need, providing end-to-end traceability of the supply chain.

## Proposed Changes

### Tech Stack & Project Setup
We will use Vite with React (TypeScript) for the frontend, styled with Vanilla CSS for maximum flexibility and a premium, dynamic design. The application will be fully dockerized for easy deployment.

#### [NEW] `/home/s.lopezmedina/Documents/kamiru_thesis_webpage/revie/`
- Initialization of the Vite + React (TypeScript) project.
- Setup of `Dockerfile` and `docker-compose.yml` to serve the application using Nginx.
- Configuration of Vanilla CSS (`index.css` and `App.css`) with a modern design system (custom variables, modern typography like Inter/Outfit, smooth gradients, and glassmorphism effects).

### Pages and Routing
We will implement `react-router-dom` to handle navigation between the core sections of the platform.

#### [NEW] `src/pages/Home.tsx`
- The landing page featuring a dynamic hero section with a compelling call to action, explaining the mission of combating fast fashion and helping San Juan de Miraflores.
- Sections highlighting the circular economy and the impact of donations.

#### [NEW] `src/pages/AboutUs.tsx` (Nosotros)
- Detailed information about the Revie initiative, the team, and the social/environmental problem it addresses (based on the thesis context).

#### [NEW] `src/pages/Donate.tsx` (Donar Ropa)
- A multi-step donation form allowing users to input their details, the type of clothing they are donating, and coordinate pickup/logistics.

#### [NEW] `src/pages/Tracking.tsx` (Seguimiento de Donación)
- A tracking interface where users can enter a tracking ID (or view a mocked timeline) to see the end-to-end journey of a donated item—from pickup, classification, to final delivery to families in need.

### Components
#### [NEW] `src/components/Header.tsx` & `src/components/Footer.tsx`
- Responsive navigation bar with smooth micro-animations on hover.
- Footer with SEO links and contact info.

#### [NEW] `src/components/TrackingTimeline.tsx`
- A visual timeline component to illustrate the logistics and supply chain progress.

### SEO and Assets
#### [MODIFY] `index.html`
- Addition of Spanish language tag (`lang="es"`), proper SEO `<title>`, and meta descriptions relevant to clothing donation in Peru.

## Verification Plan
### Automated Tests
- Run `npm run build` to ensure the Vite production bundle compiles successfully without TypeScript errors.
- Run `docker-compose up --build` to verify that the containerized application starts and serves the site on the mapped port.

### Browser Verification
- Use the browser agent to navigate through all pages (`/`, `/nosotros`, `/donar`, `/seguimiento`).
- Verify that forms are accessible and that the styling successfully renders the premium aesthetic and micro-animations requested.
- Ensure all text is accurately written in Spanish.
