/**
 * encodeImg - safely encodes a path that may contain spaces or special chars.
 * Each path segment is encoded individually so slashes are preserved.
 */
export function encodeImg(path) {
  return path
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

/**
 * getImg - returns the URL for an image.
 *   Local dev  : served from /pf/ (Vite serves public/ at root)
 *   Production : set VITE_IMG_BASE in .env to your GitHub raw URL prefix,
 *                e.g. https://raw.githubusercontent.com/user/repo/main/pf
 */
export function getImg(rawPath) {
  const base = import.meta.env.VITE_IMG_BASE ?? '/pf';
  const encoded = encodeImg(rawPath);
  return `${base}/${encoded}`;
}

// --- Profile ---

export const profile = {
  name: 'Kalyani Kumari',
  title: 'Interior Designer & 3D Visualizer',
  location: 'Ranchi, Jharkhand, India',
  email: 'Kalyani.krsahu@gmail.com',
  bio: `I am an Interior Design student at St. Xavier's College, Ranchi, and I have always believed that a well-designed space has the power to change how people feel. Every project I take on, I put in everything - late nights, countless revisions, and a stubborn refusal to settle for "good enough."

My work spans full residential designs, institutional spaces, and focused room studies. From the first line drawn in AutoCAD to the final lighting tweak in a 3D render, I am involved in every step. That hands-on commitment shows in the work - and that is what this portfolio is about.

I am currently in my 5th semester at St. Xavier's College, actively taking on freelance projects alongside my studies.`,
  education: [
    {
      institution: "St. Xavier's College, Ranchi",
      degree: 'B.Sc. Animation & Interior Design',
      period: '2024 - 2027',
      note: 'Currently in 5th Semester',
    },
    {
      institution: 'Prachin Kala Kendra, Chandigarh',
      degree: 'Fine Arts (4-Year Programme)',
      period: '',
      note: '',
    },
    {
      institution: 'DAV Public School, Pundag',
      degree: 'Secondary Schooling',
      period: '',
      note: '',
    },
  ],
};

// --- Skills ---

export const skills = {
  software: [
    { name: 'AutoCAD',   label: '2D Drafting & Plans' },
    { name: 'SketchUp',  label: '3D Modelling' },
    { name: '3ds Max',   label: 'Interior Modelling' },
    { name: 'V-Ray',     label: 'Photorealistic Rendering' },
    { name: 'Enscape',   label: 'Real-time Visualization' },
    { name: 'Photoshop', label: 'Presentation & Post-processing' },
  ],
  design: [
    'Space Planning & Layout',
    'Residential Interior Design',
    'Institutional Design',
    'Furniture Design',
    'Wall Elevations & Sections',
    '2D Floor Plans & Drawings',
    '3D Modelling & Rendering',
    'Material & Texture Selection',
    'Lighting Design',
    'Colour Theory & Coordination',
  ],
};

// --- Projects ---
//
// renders  - 3D visualizations, exterior/interior renders, site photos
// drawings - 2D plans, elevations, sections
// If drawings is empty, the tab bar is hidden entirely.

export const projects = [
  // --- Project 01 - Full Residential Home (Freelance) ---
  {
    id: 1,
    slug: 'residential-full-home',
    label: 'Freelance',
    year: '2026',
    title: 'Full Residential Home Design',
    tagline: 'Every room, designed from scratch',
    description: `This was the project that pushed me the hardest. A complete residential home - living room, kitchen, dining, three bedrooms, bathroom, and balcony - all to be designed from zero. The client wanted something warm and contemporary, and I spent weeks going back and forth on material palettes, furniture layouts, and lighting before I was satisfied with the direction.

The living room became the heart of it all. I designed a custom jhoola (swing) as the centrepiece and built the entire space around that idea - layering textures, warm tones, and a detailed TV feature wall to create something that felt personal rather than just polished. Every space in this project got the same level of attention. The kitchen cabinetry, the girl's bedroom colour story, the kids' playroom - nothing was an afterthought.

Thirteen 3D renders across all spaces. Each one rendered multiple times until the lighting and mood were exactly right.`,
    tags: ['Residential', 'Full Home', 'Space Planning', '3D Render', 'Multi-room'],
    cover: '1/1 - Copy.png',
    renders: [
      { src: '1/1 - Copy.png',  caption: 'Living Room - Jhoola & Feature Wall' },
      { src: '1/2 - Copy.jpg',  caption: 'Living Room - Full View' },
      { src: '1/3 - Copy.jpg',  caption: 'Living Room - Seating Area' },
      { src: '1/4 - Copy.jpeg', caption: 'TV & Entertainment Wall' },
      { src: '1/9.jpg',         caption: 'Kitchen - Counter & Cabinetry' },
      { src: '1/10.jpg',        caption: 'Kitchen - Overview' },
      { src: '1/14.jpg',        caption: 'Dining Area' },
      { src: '1/19.jpg',        caption: 'Bathroom' },
      { src: '1/20.jpg',        caption: 'Balcony' },
      { src: '1/25.jpg',        caption: "Girl's Bedroom" },
      { src: '1/26.jpg',        caption: "Girl's Bedroom - Detail View" },
      { src: '1/27.jpg',        caption: 'Master Bedroom' },
      { src: '1/35.jpg',        caption: 'Kids Playroom' },
    ],
    drawings: [],
  },

  // --- Project 02 - College Computer Lab (Academic) ---
  {
    id: 2,
    slug: 'college-lab-renovation',
    label: 'Academic',
    year: '2026',
    title: 'Interior Design Lab - College Renovation',
    tagline: "St. Xavier's College, Ranchi - Computer Lab",
    description: `This was my college academic project - a full interior redesign of the Animation and Interior Design computer lab at St. Xavier's College, Ranchi. The existing space was functional but uninspiring. The brief was to transform it into a studio environment that would actually motivate students to do their best work.

I spent a long time thinking about what makes a learning space feel alive. The answer I landed on was lighting and materiality. I designed a layered lighting system - cove lighting with warm amber tones, recessed task lighting over each workstation, and backlit vertical slat panels as accent columns. The result is a lab that feels more like a professional studio than a classroom.

Five camera angles were rendered to capture the full spatial experience - from the wide shot showing the entire workstation layout to close-up views of the display wall, the rear corridor, and the ambient evening atmosphere. This project was submitted as part of my fifth semester assessment and represents some of my most detailed 3D work to date.`,
    tags: ['Academic', 'Institutional', 'Computer Lab', '3D Render', 'Lighting Design'],
    cover: '2/base 1.png',
    renders: [
      { src: '2/base 1.png', caption: 'Lab - Main View with Display Wall' },
      { src: '2/base 2.png', caption: 'Lab - Rear View & Workstation Layout' },
      { src: '2/base 3.png', caption: 'Lab - Side Angle with Accent Lighting' },
      { src: '2/base 4.png', caption: 'Lab - Evening Atmosphere' },
      { src: '2/base 5.png', caption: 'Lab - Wide Overview' },
    ],
    drawings: [],
  },

  // --- Project 03 - Residential Design & Documentation (Freelance) ---
  {
    id: 3,
    slug: 'residential-design-documentation',
    label: 'Freelance',
    year: '2026',
    title: 'Residential Design & Documentation',
    tagline: 'From bare brick to finished space',
    description: `What makes this project different from the others is that it documents the entire journey - not just the finished renders. I was involved from the construction stage, visiting the site while it was still bare brick and concrete, and I had to hold that raw image in my head while designing what it would eventually become.

The exterior 3D render shows a two-storey contemporary home with stone cladding, warm wood accents, a landscaped front yard and evening ambient lighting. The interior focuses on the living room - a clean, well-lit space with a custom vertical slat TV wall. For the 2D documentation I produced a full AutoCAD floor plan across both ground and first floor, plus a detailed facade elevation drawing.

It is one thing to design a space in isolation. It is another to track it from an empty plot to a finished home. That is what this project taught me.`,
    tags: ['Residential', 'Exterior Render', 'Interior Render', 'Floor Plan', '2D Elevation'],
    cover: '3/WhatsApp Image 2026-12-05 at 6.52.48 PM (2).jpeg',
    renders: [
      { src: '3/WhatsApp Image 2026-12-05 at 6.52.48 PM (2).jpeg', caption: 'Exterior 3D Render - Evening View' },
      { src: '3/WhatsApp Image 2026-12-05 at 6.52.48 PM.jpeg',     caption: '2D Facade Elevation' },
      { src: '3/real img 3.jpeg',                                   caption: 'Site Photo - House Under Construction' },
    ],
    drawings: [
      { src: '3/WhatsApp Image 2026-12-05 at 6.52.48 PM (3).jpeg', caption: 'AutoCAD Floor Plan - Ground & First Floor' },
      { src: '3/WhatsApp Image 2026-12-05 at 6.52.48 PM (1).jpeg', caption: 'Interior - TV Wall & Living Space' },
    ],
  },

  // --- Project 04 - First Residential Project (Freelance) ---
  {
    id: 4,
    slug: 'first-residential',
    label: 'Freelance - First Project',
    year: '2025',
    title: 'Residential Home Design',
    tagline: 'Where it all started',
    description: `Every designer remembers their first real project. This was mine. I had studied the theory, practiced in college, but this was the first time a real client handed me a brief and said - make this into a home.

What this project gave me was the experience of doing full technical documentation from scratch. The plumbing layout, the electrical plan - both drawn in AutoCAD with every circuit, pipe run, fixture and fitting mapped out in detail. For a first project, the level of care I put into these drawings surprised even me.

Looking back at this work now, I can see how far I have come. But I can also see that the commitment was there from day one. This project is included in this portfolio not because it is the most technically impressive, but because it is where everything began.`,
    tags: ['Residential', 'First Project', 'AutoCAD', 'Electrical Plan', 'Plumbing Plan'],
    cover: '4/WhatsApp Image 2026-12-05 at 6.54.36 PM (1).jpeg',
    renders: [],
    drawings: [
      { src: '4/WhatsApp Image 2026-12-05 at 6.54.36 PM.jpeg',     caption: 'Plumbing & Drainage Layout Plan' },
      { src: '4/WhatsApp Image 2026-12-05 at 6.54.36 PM (1).jpeg', caption: 'Ground Floor Electrical Plan' },
    ],
  },
];
