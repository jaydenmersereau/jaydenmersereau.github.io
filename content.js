/* ════════════════════════════════════════════════════════════════
   YOUR WEBSITE CONTENT. This is the only file you need to edit.

   Three rules:
   1. Change only the words between the "double quotes".
   2. Keep the comma at the end of each line.
   3. Inside your text, use 'single quotes', never "double quotes".
   ════════════════════════════════════════════════════════════════ */
const me = {

  // ─────────── TOP OF THE PAGE ───────────
  name:     "Jayden Mersereau",
  role:     "Business Administration student, CAPM",
  place:    "Minneapolis, MN",
  headline: "Project discipline for finance and operations teams.",
  intro:    "I’m a CAPM-certified business administration student seeking a summer 2027 internship in finance or project management.",

  // Upload a photo to the images folder, then put its name here: "images/headshot.jpg"
  // Leave it as "" to show your initials.
  photo: "IMG_9304.jpeg",

  // Upload a PDF, then put its name here: "resume.pdf". Leave it as "" and the button says View experience instead.
  // The site is public, so use a copy without your phone number and home city.
  resume: "Jayden_Mersereau_Resume.pdf",

  // ─────────── CONTACT ───────────
  email:    "jaydenmersereau@gmail.com",
  linkedin: "https://www.linkedin.com/in/jayden-mersereau-379128326",

  // ─────────── THREE BIG FACTS (dark band) ───────────
  facts: [
    { big: "CAPM",       small: "Project Management Institute, July 2026" },
    { big: "3.888",       small: "Cumulative GPA" },
    { big: "April 2028", small: "Expected graduation" },
  ],

  // ─────────── ABOUT (one line per paragraph) ───────────
  about: [
    "I study business administration at North Central University, where I hold a 3.888 GPA and play collegiate baseball.",
    "My work so far has put me where details and safety count: recording live NCAA statistics, assessing risk on tree crews, and supporting stadium events. I want to bring that same care to a finance or project team.",
  ],

  // ─────────── MY STORY ───────────
  // Hidden until you write something. Add one line per paragraph, like this:
  //   "First paragraph.",
  //   "Second paragraph.",
  // Ideas: what drew you to business, what baseball taught you, a time you
  // chose the uncomfortable option, where you want to be after graduation.
  story: [
  ],

  // ─────────── CORE COMPETENCIES ───────────
  // icon can be: board, shield, pulse, calendar, calculator, people
  skills: [
    { icon: "board",      title: "Project planning",              text: "Agile, Scrum, Kanban and earned value management, backed by the CAPM." },
    { icon: "shield",     title: "Risk and safety",               text: "Pre-job risk assessments and work to ANSI safety standards." },
    { icon: "pulse",      title: "Accurate live data",            text: "Real-time recording, verification and discrepancy resolution." },
    { icon: "calendar",   title: "Event and facility operations", text: "Stadium guest support, plus a full weekly program planned for a 15,000 sq ft sports center." },
    { icon: "calculator", title: "Accounting and budgeting",      text: "Principles of Accounting 1 and 2, personal tax, Excel, and a $1 million facility budget planned line by line." },
    { icon: "people",     title: "Team communication",            text: "Coordinating with crews, officials and staff, and de-escalating conflict." },
  ],

  // ─────────── JOBS (newest first) ───────────
  // To add a job: copy one whole block, from { to }, paste it above, and change the words.
  // bigNumber and numberLabel are optional. Use "" for both to leave them out.
  jobs: [
    {
      title: "Statistician",
      company: "North Central University",
      dates: "Seasonal",
      bigNumber: "100%",
      numberLabel: "accuracy across 20+ NCAA games",
      text: "Recorded live basketball statistics, verified the scoring program before each game, and resolved discrepancies with officials and team staff in real time.",
    },
    {
      title: "Security",
      company: "BEST Crowd Management and Security Services",
      dates: "Seasonal, 2024/2025",
      bigNumber: "2,200",
      numberLabel: "average guest load supported",
      text: "Carried out safety protocols with large teams in stadiums holding 50,000 to 66,000 people, using de-escalation to prevent or quickly resolve incidents.",
    },
    {
      title: "Arborist",
      company: "Schroeder Outdoor Services",
      dates: "Seasonal",
      bigNumber: "ANSI",
      numberLabel: "standards for heavy machinery",
      text: "Operated several types of heavy machinery, assessed risk before removal and maintenance jobs, and solved problems on site with the crew.",
    },
  ],

  // ─────────── EDUCATION ───────────
  education: {
    degree:  "Bachelor of Science in Business Administration, North Central University, Minneapolis.",
    courses: "Spring 2027 courses: Strategic Management, Statistics and Decision Making, AI Tools and Ethics in Business, Competency in PowerPoint, Collegiate Athletic Recruiting, Study of Alternative Sports, and God and Culture.",
  },

  // ─────────── OTHER PROJECTS ───────────
  // To add a project: copy one whole block, from { to }, and change the words.
  // image is optional, for example "images/finance-club.jpg". Leave it as "" for none.
  projects: [
    {
      title: "Student finance club",
      label: "Vice president",
      text: "Founding a finance club for the business school with two classmates. In formation, with launch planned for spring 2027.",
      image: "",
    },
    {
      title: "Strategic management consulting",
      label: "Course project",
      text: "A consulting project within my Strategic Management course in spring 2027.",
      image: "",
    },
    {
      title: "Microsoft proficiency badge",
      label: "Spring 2027",
      text: "Working toward the badge in a PowerPoint course, after completing a Microsoft Excel course in fall 2026.",
      image: "",
    },
  ],

  // ─────────── FEATURED PROJECT: SPORTS FACILITY ───────────
  // Fills both the preview card and the full project page.
  facility: {
    label:  "Sports facility project, fall 2026",
    title:  "Planning a community sports center on a $1 million budget",
    name:   "Northern Light Fellowship Recreation and Activity Center",
    course: "Facility & Events: Mgmt & Ops (SM 437), fall 2026",
    text:   "I turned an existing steel building into a plan for a 15,000 sq ft church and community sports center. I set the layout, priced every line of the build, and programmed the space seven days a week.",
    stats: [
      { big: "15,000 sq ft", small: "gym, turf, lobby and café" },
      { big: "$982,982",     small: "planned of $1,000,000" },
      { big: "7 days",       small: "of weekly programming" },
    ],

    // RENDERINGS. To swap one, upload a new image to the images folder and change the name here.
    mainImage: "images/facility-cutaway.jpg",
    floorPlan: "images/facility-floor-plan.jpg",
    gallery: [
      { image: "images/facility-court.jpg",      caption: "Court striping for four sports" },
      { image: "images/facility-curtain.jpg",    caption: "Turf opened to the lobby for events" },
      { image: "images/facility-volleyball.jpg", caption: "Gym set for volleyball" },
      { image: "images/facility-turf.jpg",       caption: "Turf field with netting and divider curtain" },
      { image: "images/facility-lobby.jpg",      caption: "Lobby, check-in and café" },
      { image: "images/facility-office.jpg",     caption: "Office view into the gym" },
    ],

    shows: [
      { title: "Space planning",               text: "Fit an 84 × 50 ft court, a 65 × 50 ft turf field, a lobby, café, office, storage and restrooms into one 100 × 150 ft building." },
      { title: "Capital budgeting",            text: "Priced the gym, building and turf item by item, finishing $17,018 under budget." },
      { title: "Event and program scheduling", text: "Identified who the center serves, then planned a week of leagues, camps, open play, rentals and ministry nights around them, with help from Claude." },
      { title: "Facility operations",          text: "Planned for check-in, security, storage, supervision and quick changeovers, not only for play." },
    ],
    zones: [
      { title: "Gym",               size: "8,000 sq ft", text: "One floor striped for basketball, volleyball, three pickleball courts and three badminton courts, with two 50-seat portable bleachers." },
      { title: "Turf",              size: "3,250 sq ft", text: "Futsal and small-sided soccer, plus baseball, softball and flag football training behind barrier netting." },
      { title: "Lobby and support", size: "3,750 sq ft", text: "Check-in counter, staffed café, lounge seating, office, storage and two restrooms." },
    ],
    decisions: [
      { title: "A curtain between turf and lobby",    text: "Closed, it contains play. Raised, it opens the turf to the lobby for community events." },
      { title: "Glass office walls",                  text: "One staff member can see both the lobby and the gym while working." },
      { title: "A sound-reducing gym wall",           text: "Leagues can run while the café and lobby host a quieter group." },
      { title: "Portable seating and a storage room", text: "Bleachers, benches, tables and chairs clear away, so the floor can change from a league night to a rental." },
      { title: "Turf set against the west wall",      text: "That leaves sideline room for players and coaches during camps and games." },
    ],

    // BUDGET. Plain numbers here: no quotes, dollar signs or commas inside the number.
    // The totals, percentages and bars on the page work themselves out.
    totalBudget: 1000000,
    areas: [
      { name: "Building and lobby", cost: 590460 },
      { name: "Gym",                cost: 291400 },
      { name: "Turf",               cost: 101122 },
    ],
    largestItems: [
      { name: "HVAC system",           cost: 200000 },
      { name: "Ceiling insulation",    cost: 120000 },
      { name: "LED athletic lighting", cost: 90000 },
      { name: "Two public restrooms",  cost: 90000 },
      { name: "Athletic flooring",     cost: 88000 },
      { name: "Synthetic turf",        cost: 45500 },
      { name: "Divider curtain",       cost: 42000 },
      { name: "Café",                  cost: 40000 },
    ],
    budgetNote: "Heating, cooling and insulation come first at $320,000, because no program runs in a building that isn’t comfortable year-round.",

    // WEEKLY SCHEDULE. Start each entry with its type, which sets the dot color:
    //   ministry:   youth:   community:   rental:
    scheduleNote: "Mornings and afternoons serve the community, evenings mix ministry with adult leagues, and weekends carry games, camps and rentals.",
    timeBlocks: ["6 to 9 AM", "9 AM to 3 PM", "3 to 6 PM", "6 to 10 PM"],
    week: [
      { day: "Sunday", blocks: [
        ["ministry: Closed for worship at the church"],
        ["youth: Family open gym and turf, 12 to 3", "ministry: Fellowship lunch in the café"],
        ["community: Free community open gym and pickleball"],
        ["ministry: Young adults volleyball and café night, 6 to 8"] ] },
      { day: "Monday", blocks: [
        ["community: Open pickleball, 3 courts"],
        ["community: Homeschool PE co-op, 9 to 12", "youth: Preschool play time on turf", "community: Drop-in pickleball, 12 to 3"],
        ["youth: After-school kids club"],
        ["rental: Adult co-ed volleyball league", "rental: Turf rental: baseball and softball"] ] },
      { day: "Tuesday", blocks: [
        ["community: Open pickleball, 3 courts"],
        ["youth: Moms and tots on turf", "community: Senior lunch, pickleball and badminton"],
        ["rental: Youth basketball league practices", "youth: Kids futsal practice"],
        ["ministry: Men’s ministry basketball, 6 to 8", "rental: Men’s basketball league, 8 to 10"] ] },
      { day: "Wednesday", blocks: [
        ["community: Open pickleball, 3 courts"],
        ["community: Homeschool PE co-op, 9 to 12", "rental: School and daycare field trips, 12 to 3"],
        ["youth: Kids futsal clinic", "youth: Student open gym"],
        ["ministry: Family Night: dinner, kids program and youth group"] ] },
      { day: "Thursday", blocks: [
        ["community: Open pickleball, 3 courts"],
        ["community: Homeschool PE co-op, 9 to 12", "community: Drop-in pickleball and badminton"],
        ["rental: Youth basketball league practices", "youth: After-school kids club"],
        ["ministry: Women’s ministry volleyball, 6 to 8", "rental: Adult pickleball league, 8 to 10", "rental: Turf rental: flag football"] ] },
      { day: "Friday", blocks: [
        ["community: Open pickleball, 3 courts"],
        ["rental: Team, business and party rentals"],
        ["youth: Student open gym and turf"],
        ["ministry: Youth Night, 6:30 to 10, with a monthly lock-in"] ] },
      { day: "Saturday", blocks: [
        ["rental: Youth baseball camp, 7 to 9"],
        ["rental: Youth league games, 9 to 2", "youth: Kids sports clinic, 2 to 3"],
        ["rental: Birthday parties and private rentals"],
        ["community: Monthly Community Night", "rental: Rentals on other weeks"] ] },
    ],
    serves: [
      { title: "Church leaders",     text: "Family Night, men’s and women’s nights, youth group and Community Night" },
      { title: "Children and youth", text: "Leagues, clinics, baseball camp, after-school club and open gym" },
      { title: "Parents",            text: "Family open gym, Moms and tots, Family Night dinner and the café" },
      { title: "Seniors",            text: "Morning pickleball, fellowship lunch and senior badminton" },
      { title: "Neighbors",          text: "Free Sunday drop-in, homeschool PE, field trips and adult leagues" },
    ],

    // CREDIT
    credit: "This was a solo course project and a planning concept. I designed the layout, chose and priced the items, and identified the stakeholders the center had to serve. I used Claude, an AI assistant from Anthropic, for three parts of the work:",
    claudeHelped: [
      { title: "Renderings",      text: "Claude produced the images from my floor plan, budget and revision notes." },
      { title: "Budget check",    text: "Claude double-checked the math in the budget I built." },
      { title: "Weekly schedule", text: "Claude helped me build the schedule around the stakeholders I presented." },
    ],
  },
};
