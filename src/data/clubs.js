export const CLUB_CATEGORIES = [
  'All Clubs',
  'Technical',
  'Cultural',
  'Sports',
  'Design',
  'Social',
  'Others',
];

export const CLUBS = [
  {
    id: 'gdg-mit',
    name: 'Google Developer Group / Developer Club',
    shortName: 'GDG MIT',
    category: 'Technical',
    tagline: 'Learn, build, and ship real-world software with peers.',
    coverImage: '/posters/design-dhamaal.jpg',
    recruitmentStatus: 'Open',
    recruitmentDates: 'Sample Window: Jan 10 – Jan 25',
    mission:
      'A student-led developer community focused on peer-to-peer learning across web, mobile, cloud, and AI engineering through hands-on workshops and study jams.',
    activities: [
      'Weekly hands-on coding & cloud study jams',
      'Annual campus buildathons and open-source sprints',
      'Mentorship tracks for first- and second-year builders',
    ],
    achievements: [
      'Hosted 18+ technical workshops with 1,200+ student attendees',
      'Shipped 14 open-source campus utility tools',
    ],
    coreTeam: [
      { name: 'Aarav Mehta', role: 'Lead Organizer' },
      { name: 'Vivek Tiwari', role: 'Workshop Coordinator' },
      { name: 'Riya Nair', role: 'Cloud & AI Lead' },
    ],
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      website: 'https://developers.google.com',
    },
  },
  {
    id: 'e-cell-mit',
    name: 'E-Cell',
    shortName: 'E-Cell MIT',
    category: 'Others',
    tagline: 'Fostering founders, product thinkers, and campus startups.',
    coverImage: '/hero/slide-2.png',
    recruitmentStatus: 'Open',
    recruitmentDates: 'Sample Window: Jan 12 – Jan 28',
    mission:
      'Empowering student entrepreneurs to validate ideas, connect with alumni founders, and launch sustainable ventures while on campus.',
    activities: [
      'Founder fireside chats & pitch deck clinics',
      'Campus startup demo days and ideation sprints',
      'Venture strategy and product teardowns',
    ],
    achievements: [
      'Incubated 9 student-led early-stage teams',
      'Connected 30+ founders with alumni angel mentors',
    ],
    coreTeam: [
      { name: 'Kabir Sharma', role: 'President' },
      { name: 'Ananya Verma', role: 'Head of Partnerships' },
      { name: 'Devansh Kulkarni', role: 'Events Lead' },
    ],
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'aero-club-mit',
    name: 'AERO Club',
    shortName: 'AERO Club',
    category: 'Technical',
    tagline: 'Designing, building, and flying autonomous aerial systems.',
    coverImage: '/posters/football.jpg',
    recruitmentStatus: 'Open',
    recruitmentDates: 'Sample Window: Jan 15 – Feb 2',
    mission:
      'Advancing student aerospace engineering through RC aircraft fabrication, autonomous quadcopters, and national aero-design competitions.',
    activities: [
      'Drone assembly and flight controller tuning labs',
      'Fixed-wing aerodynamics & CAD modeling sessions',
      'Weekend airfield flight testing',
    ],
    achievements: [
      'Top 5 finish at National Aero Design Challenge',
      'Built custom autonomous waypoint-navigating hexacopter',
    ],
    coreTeam: [
      { name: 'Rohan Deshmukh', role: 'Captain' },
      { name: 'Siddharth Rao', role: 'Avionics Lead' },
      { name: 'Meera Iyer', role: 'Airframe Lead' },
    ],
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'robotics-club-mit',
    name: 'Robotics Club',
    shortName: 'Robotics Club',
    category: 'Technical',
    tagline: 'Mechatronics, embedded systems, and autonomous rovers.',
    coverImage: '/posters/drone-workshop.jpg',
    recruitmentStatus: 'Closed',
    recruitmentDates: 'Next Sample Intake: Feb 2027',
    mission:
      'Providing an open hardware lab where students prototype embedded systems, robotic arms, and autonomous navigation bots.',
    activities: [
      'ROS2 & embedded C++ bootcamps',
      'Line-follower and combat robotics builds',
      'Inter-college robotics qualifiers',
    ],
    achievements: [
      'Winners of Regional Autonomous Rover Track',
      'Maintains 24/7 student prototyping workbench',
    ],
    coreTeam: [
      { name: 'Nikhil Joshi', role: 'Club Coordinator' },
      { name: 'Tanvi Kapoor', role: 'Embedded Systems Head' },
      { name: 'Arjun Menon', role: 'Mechanical Lead' },
    ],
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'cultural-club-mit',
    name: 'Cultural Club',
    shortName: 'Cultural Club',
    category: 'Cultural',
    tagline: 'Celebrating music, theatre, dance, and campus festivals.',
    coverImage: '/posters/art-culture.jpg',
    recruitmentStatus: 'Open',
    recruitmentDates: 'Sample Window: Jan 8 – Jan 24',
    mission:
      'Curating vibrant cultural festivals, open-mic nights, and performing arts showcases that bring the entire student body together.',
    activities: [
      'Annual cultural fest & pixelverse nights',
      'Acoustic jam sessions and street theatre',
      'Freshers welcome showcases',
    ],
    achievements: [
      'Organized flagship campus fest with 3,000+ attendees',
      'Awarded Best Performing Arts Collective',
    ],
    coreTeam: [
      { name: 'Ishita Sen', role: 'Cultural Secretary' },
      { name: 'Zoya Khan', role: 'Stage & Production Lead' },
      { name: 'Pranav Hegde', role: 'Music & Acoustics Lead' },
    ],
    socials: {
      instagram: 'https://instagram.com',
    },
  },
  {
    id: 'rotaract-club-mit',
    name: 'Rotaract Club',
    shortName: 'Rotaract MIT',
    category: 'Social',
    tagline: 'Service, leadership, and community impact beyond campus.',
    coverImage: '/posters/codesprint.jpg',
    recruitmentStatus: 'Open',
    recruitmentDates: 'Sample Window: Jan 10 – Jan 30',
    mission:
      'Mobilizing student volunteers for literacy drives, sustainability campaigns, blood donation camps, and local community partnerships.',
    activities: [
      'Weekend school teaching & STEM outreach',
      'Campus green drives and zero-waste initiatives',
      'Annual charity gala & fundraising drives',
    ],
    achievements: [
      'Collected 450+ units in annual campus blood drive',
      'Partnered with 6 local community schools',
    ],
    coreTeam: [
      { name: 'Sneha Gupta', role: 'President' },
      { name: 'Aditya Malhotra', role: 'Community Service Director' },
      { name: 'Neha Bansal', role: 'Treasurer' },
    ],
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'design-club-mit',
    name: 'Design Club',
    shortName: 'Art-Soc & Design',
    category: 'Design',
    tagline: 'Visual storytelling, UI/UX, zines, and studio craft.',
    coverImage: '/posters/vibe2ship.jpg',
    recruitmentStatus: 'Open',
    recruitmentDates: 'Sample Window: Jan 11 – Jan 26',
    mission:
      'Cultivating a multidisciplinary design culture spanning graphic arts, product UI/UX, illustration, and tactile studio crafts.',
    activities: [
      'Figma & typography critique circles',
      'Campus poster, zine, and mural workshops',
      'Annual designathon and portfolio reviews',
    ],
    achievements: [
      'Designed visual identities for 12+ campus festivals',
      'Published 4 student-illustrated campus zines',
    ],
    coreTeam: [
      { name: 'Diya Chatterjee', role: 'President' },
      { name: 'Kavya Nair', role: 'Vice President' },
      { name: 'Tara Bose', role: 'Social Media Manager' },
    ],
    socials: {
      instagram: 'https://instagram.com',
    },
  },
  {
    id: 'sports-club-mit',
    name: 'Sports Club',
    shortName: 'MIT Athletics',
    category: 'Sports',
    tagline: 'Competitive leagues, fitness culture, and team spirit.',
    coverImage: '/posters/freshers.jpg',
    recruitmentStatus: 'Open',
    recruitmentDates: 'Sample Window: Jan 14 – Feb 1',
    mission:
      'Promoting athletic excellence and inclusive recreation across football, basketball, athletics, and campus-wide gaming tournaments.',
    activities: [
      'Inter-hostel floodlight leagues and weekend tournaments',
      'Morning conditioning & track sessions',
      'Annual sports & playground festival',
    ],
    achievements: [
      'Hosted 8-team campus championship series',
      'Record participation of 900+ student athletes',
    ],
    coreTeam: [
      { name: 'Vikram Singh', role: 'Sports Secretary' },
      { name: 'Harshvardhan Patel', role: 'League Coordinator' },
      { name: 'Simran Kaur', role: 'Fitness & Track Lead' },
    ],
    socials: {
      instagram: 'https://instagram.com',
    },
  },
];
