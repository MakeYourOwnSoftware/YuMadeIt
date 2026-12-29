/*
  HOW TO ADD A PROJECT
  Copy one block, paste it into the list (keep the commas between blocks),
  and change the details.

  Fields:
    title     Project name
    url       Live link
    tagline   One short line
    desc      One or two sentences
    category  One of: "Learning" | "Games" | "Jobs" | "Classroom Tools" | "Teacher Prep" | "Languages"
              To list a project in more than one, use a list: ["Games", "Jobs"]
    grades    e.g. "K-2", "3-5", "K-5", "Teachers", "All ages"
    tags      Short labels (also used by the search box)
    color     Card color (hex)
    mark      1 to 3 letters shown on the card when there is no screenshot
    image     Optional. Leave "" and a screenshot of the live site is taken
              automatically. Add your own file (e.g. "assets/projects/ant-town.webp")
              only when you want a nicer, hand-picked view.
    guide     Optional. Link to this tool's guide page in tools/, e.g. "tools/ant-town/".
              Adds a "More info" link on the card.
    shot      Optional date, e.g. "2026-11-18". After you update a site, change
              this date to get a fresh automatic screenshot.

  Cards appear in the order listed here. Put new projects at the top
  of the gallery list so the newest tools show first.
*/

// Flagship sites shown in their own section at the top
window.FEATURED = [
  {
    title: "Wonder Pond",
    guide: "tools/wonder-pond/",
    url: "https://wonderpond.github.io/",
    tagline: "Where curiosity comes to play",
    desc: "A free K-5 learning game site with minute-long rounds built for big screens and interactive whiteboards. No ads, sign-ups, or installs.",
    points: ["Games across 13 subjects, from math and reading to coding and Spanish", "Class tools: timer, random picker, scoreboard, group maker, voice meter", "Guided by mascots Edie, Hop, and Skip"],
    grades: "K-5",
    color: "#1FA2B8",
    mark: "WP",
    image: "assets/projects/wonder-pond.webp"
  },
  {
    title: "AI Now",
    guide: "tools/ai-now/",
    url: "https://hyeonhoyu.github.io/ai-now/",
    tagline: "Thinking together about AI",
    desc: "Sixteen free interactive lecture decks on AI in education and society, across two seasons. Run a deck in the browser and students join from their phones with a QR code, no logins.",
    points: ["Live class voting and discussion prompts built into every deck", "Students join by QR code on their phones, with no accounts", "Turn class results into a draft social post to share"],
    grades: "Teachers",
    color: "#6C5CE7",
    mark: "AI",
    image: "",
    shot: "2026-11-27"
  }
];

// Gallery
window.PROJECTS = [
  {
    title: "Tabcraft",
    guide: "tools/tabcraft/",
    url: "https://hyeonhoyu.github.io/Tabcraft/",
    tagline: "Make voices, songs, pictures, and movies in your browser",
    desc: "Four AI studios in one page. Turn a script into narration in 31 languages or in your own voice, write lyrics and get a full song, describe a scene and pick a picture style, then join it all into one captioned video. The AI runs on your own computer, so there is no account, key, or usage limit. Songs and pictures need a powerful computer with Chrome or Edge.",
    category: ["Teacher Prep", "Classroom Tools"],
    grades: "Teachers",
    tags: ["AI", "Text to speech", "Narration", "Voice", "Song maker", "Music", "Image maker", "Video maker", "Storytelling", "Captions", "Multilingual"],
    color: "#D9532F",
    mark: "TC",
    image: "",
    shot: "2026-12-29"
  },
  {
    title: "AI Agent Office",
    guide: "tools/ai-agent-office/",
    url: "https://hyeonhoyu.github.io/AI-Agent-Office/",
    tagline: "A 3D office where six AI executives meet on your agenda",
    desc: "Type an agenda and convene a meeting: six AI executives leave their desks, walk to a 3D meeting room, and their discussion appears as live meeting minutes you can copy. Runs with prewritten demo lines, or with your own free Gemini API key for real discussions. Five camera views and five languages (English, Korean, Spanish, Japanese, Chinese). No login.",
    category: "Teacher Prep",
    grades: "Teachers",
    tags: ["AI", "AI agents", "AI literacy", "3D", "Meeting", "Brainstorm", "Gemini", "Multilingual", "Simulation"],
    color: "#2D3A8C",
    mark: "AO",
    image: "",
    shot: "2026-12-16"
  },
  {
    title: "Both Sides of AI",
    guide: "tools/both-sides-of-ai/",
    url: "https://hyeonhoyu.github.io/both-sides-of-ai/",
    tagline: "AI ethics discussions for college classes, framed as two-sided tensions",
    desc: "An open teaching collection for college instructors with twelve AI ethics issues framed as tensions between two values. Each comes with warm-up prompts, two timed activities, discipline lenses, facilitator notes, and sources. Collect items into a session kit and copy it as Markdown for your LMS or as a share link. No login or tracking.",
    category: "Teacher Prep",
    grades: "College",
    tags: ["AI", "AI ethics", "AI literacy", "Discussion", "Higher education", "Faculty", "Activities", "Facilitator notes", "LMS", "Canvas", "Open educational resource"],
    color: "#1E3A6E",
    mark: "BS",
    image: "",
    shot: "2026-12-14"
  },
  {
    title: "Award Studio",
    guide: "tools/award-studio/",
    url: "https://bsu-tc.github.io/Award-Studio/",
    tagline: "Certificates and awards, from kindergarten to college",
    desc: "Pick awards from a grade-level library or write your own, paste a class list, and make a certificate for every student with your choice of frame, medal, and color. Add a second signer and a school logo, keep several classes, save your design to reuse next year, and download as PNG or PDF, or run an awards-night ceremony with a drumroll, name reveal, and confetti. Works in eight languages, and class lists stay in your browser.",
    category: "Classroom Tools",
    grades: "All ages",
    tags: ["Awards", "Certificates", "Celebration", "Ceremony", "Printable", "PDF", "Class list", "Multilingual", "Spanish", "Korean", "Chinese", "Vietnamese", "Arabic"],
    color: "#C9A227",
    mark: "AS",
    image: "",
    shot: "2026-12-10"
  },
  {
    title: "Score Player",
    guide: "tools/score-player/",
    url: "https://hyeonhoyu.github.io/score-player/",
    tagline: "Upload sheet music, hear it played",
    desc: "Upload a photo or PDF of sheet music and AI reads the notes, redraws the score, and plays it back on a lit-up piano keyboard. Give each part its own instrument, like recorder with piano, adjust tempo and looping, add a count-in, and save parts or a piano-only accompaniment as an MP3.",
    category: ["Classroom Tools", "Teacher Prep"],
    grades: "All ages",
    tags: ["Music", "Sheet music", "Playback", "Piano", "Recorder", "Accompaniment", "MP3", "AI"],
    color: "#2E86AB",
    mark: "SP",
    image: "",
    shot: "2026-12-10"
  },
  {
    title: "Decodable Text Maker",
    guide: "tools/decodable-text-maker/",
    url: "https://hyeonhoyu.github.io/Decodable-Text-Maker/",
    tagline: "Stories built only from the sounds your readers know",
    desc: "Teachers tap the phonograms and heart words their readers have learned, pick a grade, length, and topic, and get a short decodable story with every word checked against those sounds. Add three read-aloud questions, browse the Word Bank, and save favorite texts. Uses a free Gemini API key kept in your browser.",
    category: "Learning",
    grades: "K-2",
    tags: ["Decodable text", "Phonics", "Phonograms", "Heart words", "Early literacy", "Reading", "Science of reading", "AI", "Frog Baby"],
    color: "#E07A2F",
    mark: "DT",
    image: "",
    shot: "2026-12-09"
  },
  {
    title: "Sound Box Studio",
    guide: "tools/sound-box-studio/",
    url: "https://hyeonhoyu.github.io/Sound-Box-Studio/",
    tagline: "Elkonin sound boxes with Frog Baby",
    desc: "Students hear a word, push Frog Baby into a box for each sound, then match the sounds to letters. Teachers build their own word lists, adjust speaking speed and challenge mode, and share one student link. Sounds come from Phonogram Studio.",
    category: "Learning",
    grades: "K-2",
    tags: ["Phonemic awareness", "Elkonin boxes", "Sound boxes", "Phonics", "Segmenting", "Early literacy", "Reading", "Frog Baby"],
    color: "#3BA55C",
    mark: "SB",
    image: "",
    shot: "2026-12-09"
  },
  {
    title: "Pause & Ponder",
    guide: "tools/pause-and-ponder/",
    url: "https://bsu-tc.github.io/Pause-Ponder/",
    tagline: "Interactive video lessons with Frog Baby",
    desc: "Turn any YouTube video into a lesson that pauses at chosen moments for multiple choice, written, or note questions. Set feedback, second tries, and no skipping ahead, then share one student link. Students need no account, and results come back through Canvas. A free, Edpuzzle-style option.",
    category: ["Classroom Tools", "Teacher Prep"],
    grades: "All ages",
    tags: ["Interactive video", "YouTube", "Questions", "Formative assessment", "Canvas", "Frog Baby", "Edpuzzle alternative"],
    color: "#2A9D8F",
    mark: "P&P",
    image: "",
    shot: "2026-12-09"
  },
  {
    title: "AI Use Label Studio",
    guide: "tools/ai-use-label-studio/",
    url: "https://hyeonhoyu.github.io/AI-use-facts/",
    tagline: "Nutrition-facts-style labels for honest AI use disclosure",
    desc: "Students answer a short guided form about how AI helped with an assignment and get a label to download as a PNG, plus a QR code, a shareable link, and an APA 7 style AI use statement. Nothing is stored on a server, and teaching prompts on authorship are included.",
    category: ["Classroom Tools", "Teacher Prep"],
    grades: "All ages",
    tags: ["AI", "AI disclosure", "Academic integrity", "Authorship", "APA 7", "Digital citizenship", "QR code", "Canvas"],
    color: "#1D3557",
    mark: "AI",
    image: "",
    shot: "2026-12-09"
  },
  {
    title: "Turbo Kart",
    url: "https://hyeonhoyu.github.io/turbo-kart/",
    tagline: "A 3D math race powered by right answers",
    desc: "The kart drives itself while math problems pop up beside the track, and every correct answer fires a turbo boost. Pick a grade from K to 6, race computer rivals solo, or join a teacher-hosted class race with a live map and leaderboard.",
    category: ["Games", "Learning"],
    grades: "K-6",
    tags: ["Math", "Racing", "3D", "Math facts", "Multiplayer", "Class race", "Leaderboard"],
    color: "#E63946",
    mark: "TK",
    image: "",
    shot: "2026-12-08"
  },
  {
    title: "Quiz Kart Grand Prix",
    url: "https://hyeonhoyu.github.io/quiz-kart/",
    tagline: "Race karts by answering quiz questions",
    desc: "A kart racing quiz game: correct answers earn a turbo boost and an item, while wrong answers bring a slowing snail. Teachers write their own questions and host a class race that students join.",
    category: ["Games", "Classroom Tools"],
    grades: "All ages",
    tags: ["Quiz", "Racing", "Review game", "Multiplayer", "Custom questions", "Any subject"],
    color: "#F2A900",
    mark: "QK",
    image: "",
    shot: "2026-12-07"
  },
  {
    title: "Whistle Playbook",
    url: "https://hyeonhoyu.github.io/whistle-playbook/",
    tagline: "Original PE games for K-12",
    desc: "Original physical education games with court diagrams, standards, \"I can\" statements, and ready-made adaptations. A sister site to Whistle: Rules Made Easy, free for teachers.",
    category: ["Classroom Tools", "Games"],
    grades: "K-12",
    tags: ["PE", "Physical education", "Games", "Lesson ideas", "Standards", "Adaptations"],
    color: "#E0533D",
    mark: "WP",
    image: "",
    shot: "2026-12-07"
  },
  {
    title: "Office File Editor",
    url: "https://bsu-tc.github.io/office-file-editor/",
    tagline: "Edit Word, Excel, and PowerPoint files right in your browser",
    desc: "Open a .docx, .xlsx, or .pptx file, make quick edits, and save it back in its original format with fonts, colors, images, and tables kept intact. Files stay on your device and are never uploaded, and no Office install is needed.",
    category: "Classroom Tools",
    grades: "Teachers",
    tags: ["Word", "Excel", "PowerPoint", "Office", "Documents", "Editor", "Privacy", "No install"],
    color: "#2B579A",
    mark: "OFE",
    image: "",
    shot: "2026-12-06"
  },
  {
    title: "Elementary Education Walk",
    url: "https://bsu-tc.github.io/elementary-education-walk/",
    tagline: "Walk Ball State's campus with Frog Baby to explore elementary education courses",
    desc: "Guide Frog Baby through the campus gateway to the Elementary Education department, pick the undergraduate (K-6 teaching major) or graduate (MAE) path, and tap course signs for short descriptions. A See every course list covers both programs, based on the current Ball State catalogs.",
    category: "Teacher Prep",
    grades: "All ages",
    tags: ["Ball State", "Elementary education", "Courses", "Undergraduate", "Graduate", "Frog Baby", "3D", "Advising"],
    color: "#BA0C2F",
    mark: "EEW",
    image: "",
    shot: "2026-12-05"
  },
  {
    title: "Student Teaching Journey",
    url: "https://bsu-tc.github.io/student-teaching-lab/",
    tagline: "A virtual practicum where you play Frog Baby, a student teacher",
    desc: "Walk the halls of Cardinal Creek Elementary as a student teacher. Talk with the principal, your mentor teacher, students, and families, handle recess duty, PLCs, and an IEP meeting, and make choices that fill your Teacher Gauge. Finish with a printable Ready for the Classroom certificate.",
    category: ["Teacher Prep", "Games"],
    grades: "Teachers",
    tags: ["Student teaching", "Practicum", "Simulation", "Preservice teachers", "Frog Baby", "Ball State", "Decision making"],
    color: "#C8102E",
    mark: "STJ",
    image: "",
    shot: "2026-12-05"
  },
  {
    title: "Whitely Community Guide",
    url: "https://whitely-community.github.io/guide/",
    tagline: "History, places, and people of Muncie's Whitely neighborhood",
    desc: "An independent guide to Whitely, a historic Black neighborhood on Muncie's northeast side. Explore a timeline from the 1880s gas boom to today, landmarks like Shaffer Chapel and the Roy C. Buley Center, community resources, events, and ways to get involved, with a source for every fact.",
    category: "Learning",
    grades: "All ages",
    tags: ["Muncie", "Whitely", "Local history", "Black history", "Community", "Social studies", "Indiana"],
    color: "#B5651D",
    mark: "WCG",
    image: "",
    shot: "2026-12-04"
  },
  {
    title: "Relationship Pond",
    url: "https://hyeonhoyu.github.io/relationship-pond/",
    tagline: "Grow real connections in your classroom",
    desc: "Relationship building activities from trusted education sources, rewritten as step-by-step guides. Filter by grade, time, and class moment or let Pick for me choose, then plan a Welcome, Connect, and Close routine based on CASEL's SEL 3 Signature Practices.",
    category: "Classroom Tools",
    grades: "All ages",
    tags: ["Relationships", "SEL", "Community", "CASEL", "Developmental Relationships", "Routines", "Timer"],
    color: "#4FA3C7",
    mark: "RP",
    image: "",
    shot: "2026-12-03"
  },
  {
    title: "Video Feedback Studio",
    url: "https://hyeonhoyu.github.io/video-feedback-studio/",
    tagline: "Give time-stamped feedback on student YouTube videos",
    desc: "Paste a student's YouTube link, pause to add time-stamped comments, and score a rubric as you watch. Export the feedback as a PDF or Word file to share. A free, GoReact-style option with no video uploads.",
    category: ["Teacher Prep", "Classroom Tools"],
    grades: "Teachers",
    tags: ["Video feedback", "YouTube", "Rubric", "Time-stamped comments", "Teaching demo", "PDF", "Word"],
    color: "#2E86DE",
    mark: "VFS",
    image: "",
    shot: "2026-12-02"
  },
  {
    title: "Family Newsletter Studio",
    guide: "tools/family-newsletter-studio/",
    url: "https://hyeonhoyu.github.io/newsletter-studio/",
    tagline: "Build a classroom newsletter families will read",
    desc: "Make a family newsletter from text and image blocks you can drag, rearrange, and set side by side. Pick a color theme and easy-to-read fonts, then export to PDF or PNG, print, or copy the text for email. Work saves in the browser, with an optional self-check page for course submission.",
    category: ["Teacher Prep", "Classroom Tools"],
    grades: "Teachers",
    tags: ["Newsletter", "Family communication", "Student teaching", "Practicum", "PDF", "Print", "Templates"],
    color: "#D9577A",
    mark: "FNS",
    image: "",
    shot: "2026-12-01"
  },
  {
    title: "Team Building Pond",
    guide: "tools/team-building-pond/",
    url: "https://hyeonhoyu.github.io/teambuilding/",
    tagline: "Hop into teamwork at Team Building Pond",
    desc: "Team building games, icebreakers, and challenges for classrooms, clubs, and staff meetings. Filter by age and time or let Pick for me suggest one, then follow the steps, materials, facilitation tip, and debrief question with a built-in timer.",
    category: "Classroom Tools",
    grades: "All ages",
    tags: ["Team building", "Icebreakers", "SEL", "Community", "Staff meetings", "Timer", "Randomizer"],
    color: "#3BA55C",
    mark: "TBP",
    image: "",
    shot: "2026-11-30"
  },
  {
    title: "Every Body Plays",
    url: "https://hyeonhoyu.github.io/every-body-plays/",
    tagline: "Plan PE lessons where every student plays for real",
    desc: "A simulation game for preservice teachers. As a student teacher, learn about your students from the IEP, family, and adapted PE specialist, plan adaptations with the STEP model, watch the lesson run in a live gym, and get feedback on participation, safety, and belonging. Four weeks of lessons end with a certificate.",
    category: ["Teacher Prep", "Games"],
    grades: "Teachers",
    tags: ["Adapted PE", "Physical education", "Inclusion", "Special education", "IEP", "STEP model", "Simulation"],
    color: "#E2603B",
    mark: "EBP",
    image: "",
    shot: "2026-11-28"
  },
  {
    title: "Brain Break Roulette",
    guide: "tools/brain-break-roulette/",
    url: "https://hyeonhoyu.github.io/Brain-Break-Roulette/",
    tagline: "Spin. Move. Learn better.",
    desc: "Spin a wheel to pick a quick, no-equipment movement break students can do at or beside their desks. About 80 activities sorted by length and energy level, with a voice coach, timer, class sticker board, and printable cards. Works offline in English, Korean, and Spanish.",
    category: "Classroom Tools",
    grades: "K-5",
    tags: ["Brain break", "Movement", "PE", "SEL", "Classroom management", "Timer", "Spinner"],
    color: "#E8A800",
    mark: "BBR",
    image: "",
    shot: "2026-11-28"
  },
  {
    title: "Easy Score Maker",
    url: "https://hyeonhoyu.github.io/Easy-Score-Maker/",
    tagline: "Tap the keys, hear the notes, print the score",
    desc: "Write sheet music by tapping a piano keyboard and hearing each note as you add it. Set the clef, key, and time signature, add rests and accidentals, then export to PDF or Word. Frog Baby guides a built-in tutorial.",
    category: ["Classroom Tools", "Teacher Prep"],
    grades: "All ages",
    tags: ["Music", "Sheet music", "Notation", "Piano", "Composing", "PDF", "Word"],
    color: "#7B5CD6",
    mark: "ESM",
    image: "",
    shot: "2026-11-27"
  },
  {
    title: "Notes to Map",
    url: "https://hyeonhoyu.github.io/Note-to-Map/",
    tagline: "Rough notes in. A clean doc and a living map out.",
    desc: "Paste or type rough notes and get an organized document you can copy as Markdown, plus a mind map or infographic that updates as you add more. Choose on-device AI, cloud AI, or a basic mode with no AI. Free, with no account.",
    category: "Classroom Tools",
    grades: "All ages",
    tags: ["Note taking", "Mind map", "Infographic", "Summarizing", "Study skills", "AI"],
    color: "#2A9D8F",
    mark: "N2M",
    image: "",
    shot: "2026-11-26"
  },
  {
    title: "Puffin Island Post",
    url: "https://hyeonhoyu.github.io/Puffin-Island-Post/",
    tagline: "One bike, one mailbag, six neighbors, five days of letters",
    desc: "A cozy game where you are the island's mail carrier. Ride your bike around Puffin Island and deliver letters to six neighbors over five days. Roads are faster than grass, so plan your route.",
    category: ["Games", "Jobs"],
    grades: "All ages",
    tags: ["Mail carrier", "Community helpers", "Map skills", "Route planning", "Bike"],
    color: "#2E86AB",
    mark: "PIP",
    image: ""
  },
  {
    title: "Sunny Side Bakery",
    url: "https://hyeonhoyu.github.io/Sunny-Side-Bakery/",
    tagline: "Run Grandma Rose's bakery for five days",
    desc: "A cozy story game where you keep Grandma Rose's Main Street bakery running while she rests. Bake muffins, donuts, cinnamon rolls, and pies, serve the regulars, and uncover a sweet small-town love story. Two bonus games, Secret Recipe Hunt and Bake Buddies, are included.",
    category: ["Games", "Jobs"],
    grades: "All ages",
    tags: ["Bakery", "Time management", "Story", "Puzzles", "Merge game"],
    color: "#E8A33D",
    mark: "SSB",
    image: "assets/projects/sunny-side-bakery.webp"
  },
  {
    title: "Slides to Canvas Video Guide",
    url: "https://hyeonhoyu.github.io/Slides-to-Canvas-Video-Guide/",
    tagline: "From slides to Canvas: your presentation video in three steps",
    desc: "A step-by-step guide for students to record a narrated slide presentation with their face on screen, upload it to YouTube as Unlisted, and submit it in Canvas. Includes a link and embed maker, troubleshooting tips, and a final checklist.",
    category: "Teacher Prep",
    grades: "College students",
    tags: ["Video presentation", "Canvas", "YouTube", "PowerPoint", "Recording", "How-to"],
    color: "#C8553D",
    mark: "S2C",
    image: "",
    shot: "2026-11-21"
  },
  {
    title: "Lily Pad Lab",
    url: "https://hyeonhoyu.github.io/Lily-Pad-Lab/",
    tagline: "Snap blocks. Make Lily move.",
    desc: "A Scratch-style block coding site where students snap blocks together to make Lily the frog move, draw, talk, and score. Six guided missions build from a first hop to a catch-and-score game, and projects save in the browser.",
    category: "Learning",
    grades: "K-5",
    tags: ["Coding", "Block coding", "Computer science", "Scratch-style", "Missions"],
    color: "#3E9B5F",
    mark: "LP",
    image: "",
    shot: "2026-11-20"
  },
  {
    title: "CommonRoom",
    url: "https://hyeonhoyu.github.io/CommonRoom/",
    tagline: "A shared classroom on the web",
    desc: "A virtual classroom where students and teachers walk around as avatars, chat, and talk with people nearby by voice. Includes a stage that reaches the whole room, private group rooms, and teacher controls to gather, mute, or lock the class.",
    category: "Classroom Tools",
    grades: "All grades",
    tags: ["Virtual classroom", "Voice chat", "Avatars", "Group rooms", "Online class"],
    color: "#3A6EA5",
    mark: "CR",
    image: "",
    shot: "2026-11-20"
  },
  {
    title: "AI Escape Lab",
    url: "https://hyeonhoyu.github.io/ai-escape-lab/",
    tagline: "An escape-room team challenge about AI in education",
    desc: "Teams pick one of four missions on deepfakes, algorithmic bias, academic integrity, or student data privacy. They make a branching choice, crack locks using real and practice case evidence, and finish with a mission report to teach back to the class.",
    category: "Teacher Prep",
    grades: "College students",
    tags: ["AI literacy", "Escape room", "Media literacy", "Bias", "Privacy", "Academic integrity", "Team activity"],
    color: "#241A5E",
    mark: "AI",
    image: "",
    shot: "2026-11-19"
  },
  {
    title: "Dr. Yu's APA 7 Paper Checker",
    url: "https://hyeonhoyu.github.io/APA-Format-Checker/",
    tagline: "Check your paper before final submission",
    desc: "Upload a .docx or PDF to check APA 7 format on the title page, abstract, body, and references. Each problem shows the page, where it is, and how to fix it in Word or Google Docs. Files stay in your browser.",
    category: "Teacher Prep",
    grades: "College students",
    tags: ["APA 7", "Writing", "Research paper", "Citations", "Formatting"],
    color: "#7A3E9D",
    mark: "APA",
    image: "",
    shot: "2026-11-19"
  },
  {
    title: "Pick a Time",
    url: "https://pick-a-time.github.io/",
    tagline: "Find the time that works for everyone",
    desc: "A Doodle-style scheduling poll. Make one link, share it, and everyone marks the times that work for them in their own time zone, with no sign-in.",
    category: "Classroom Tools",
    grades: "Teachers",
    tags: ["Scheduling", "Meetings", "Poll", "Time zones", "Productivity"],
    color: "#2D7FF9",
    mark: "PaT",
    image: "",
    shot: "2026-11-19-1030"
  },
  {
    title: "DayBrief",
    url: "https://hyeonhoyu.github.io/DayBrief/web/DayBrief.html",
    tagline: "Your day at a glance",
    desc: "A personal daily board for busy teachers. Keep meetings, to-dos with priorities, birthdays and anniversaries, and notes in one place, and see the next 7 days when you start your day.",
    category: "Classroom Tools",
    grades: "Teachers",
    tags: ["Planner", "To-do", "Calendar", "Birthdays", "Productivity"],
    color: "#F28C28",
    mark: "DB",
    image: "",
    shot: "2026-11-18"
  },
  {
    title: "ClassLive",
    guide: "tools/classlive/",
    url: "https://hyeonhoyu.github.io/ClassLive/",
    tagline: "Live activities for your class",
    desc: "Run a live word cloud, sticky note board, poll, or anonymous Q&A. Students join with a room code or QR code, with no accounts or apps.",
    category: "Classroom Tools",
    grades: "All grades",
    tags: ["Polls", "Word cloud", "Q&A", "Engagement"],
    color: "#E2574C",
    mark: "CL",
    image: "",
    shot: "2026-11-18-1724"
  },
  {
    title: "Classroom Management Studio",
    url: "https://hyeonhoyu.github.io/classroom-management-studio/",
    tagline: "A self-study guide for elementary preservice teachers",
    desc: "Twelve chapters on rules, routines, praise, responding to misbehavior, restorative practices, and working with families, with research-based strategies, sample scripts, and practice scenarios.",
    category: "Teacher Prep",
    grades: "Preservice teachers",
    tags: ["Classroom management", "Student teaching", "Behavior"],
    color: "#4E8F3A",
    mark: "CM",
    image: ""
  },
  {
    title: "Literacy Quest",
    url: "https://literacyquest.github.io/",
    tagline: "Read, discover, create",
    desc: "A K-5 literacy site with 80 original lessons connected to CKLA units, plus a Sound Lab for practicing letter sounds.",
    category: "Learning",
    grades: "K-5",
    tags: ["Literacy", "Reading", "CKLA"],
    color: "#1D6FE0",
    mark: "LQ",
    image: ""
  },
  {
    title: "Pai Thiao: Thai for Bangkok",
    url: "https://iohsk.github.io/Pai-Thiao/",
    tagline: "Practical Thai for a trip to Bangkok",
    desc: "Ten-minute daily Thai lessons that follow a Bangkok trip from the airport to departure, with a pocket phrasebook, slow audio, and a speaking checker. Free in English and Korean.",
    category: "Languages",
    grades: "Adults",
    tags: ["Thai", "Travel", "Phrasebook"],
    color: "#0E5E5B",
    mark: "PT",
    image: ""
  },
  {
    title: "Little Explorers Safari Adventure",
    url: "safari/",
    tagline: "Drive a jeep and find 8 safari animals",
    desc: "A 3D safari where students drive through the savanna, follow a radar, and spot animals with binoculars to fill their field journal. Finding all 8 earns a printable explorer certificate.",
    category: "Games",
    grades: "K-3",
    tags: ["Science", "Animals", "Habitats"],
    color: "#2F7D5B",
    mark: "Saf",
    image: "assets/projects/safari.webp"
  },
  {
    title: "Cosmo's Planet Expedition",
    url: "cosmo/",
    tagline: "Fly the starship Cosmo across the solar system",
    desc: "Pilot a starship from the Sun out to Pluto and land on each planet to open an observation card with real data and facts. Visit all 8 planets to finish the mission.",
    category: "Games",
    grades: "2-5",
    tags: ["Science", "Space", "Solar system"],
    color: "#5A4BD6",
    mark: "Cos",
    image: "assets/projects/cosmo.webp"
  },
  {
    title: "Phonogram Studio",
    guide: "tools/phonogram-studio/",
    url: "https://hyeonhoyu.github.io/Phonogram-Studio/",
    tagline: "Practice phonogram sounds with Frog Baby",
    desc: "Explore and practice phonogram sounds and keywords at an adjustable speed. Teachers can record their own pronunciation.",
    category: "Learning",
    grades: "K-2",
    tags: ["Literacy", "Phonics", "Audio"],
    color: "#5BAA4C",
    mark: "ph",
    image: "assets/projects/phonogram.webp"
  },
  {
    title: "Ant Town",
    guide: "tools/ant-town/",
    url: "https://hyeonhoyu.github.io/Ant-Town/",
    tagline: "Watch a queen start a brand new colony",
    desc: "An interactive ant farm with a live colony count, life cycle guide, tappable body diagrams, and a quiz. Includes teacher resources.",
    category: "Learning",
    grades: "2-4",
    tags: ["Science", "Life cycles", "Simulation"],
    color: "#C9772E",
    mark: "Ant",
    image: "assets/projects/ant-town.webp"
  },
  {
    title: "MCS K-5 Scope & Sequence",
    url: "https://hyeonhoyu.github.io/mcs-k5-scope-sequence/",
    tagline: "What are MCS kids learning?",
    desc: "Pick a grade to see the year in ELA, math, and PLTW side by side, then explore cross-subject unit ideas. Downloadable as Word.",
    category: "Teacher Prep",
    grades: "K-5",
    tags: ["Curriculum", "Unit planning", "Student teaching"],
    color: "#2E9C8F",
    mark: "K-5",
    image: "assets/projects/mcs-k5.webp"
  },
  {
    title: "Group Maker",
    guide: "tools/group-maker/",
    url: "https://hyeonhoyu.github.io/group-maker/",
    tagline: "Groups, timers, stations, and points with Frog Baby",
    desc: "Make groups with a shuffle or spinning wheel, rotate stations, keep score, and set presentation order. Hidden settings let teachers place students.",
    category: "Classroom Tools",
    grades: "Teachers",
    tags: ["Grouping", "Timer", "Classroom management"],
    color: "#3F8F4A",
    mark: "GM",
    image: "assets/projects/group-maker.webp"
  },
  {
    title: "Luli and the Language of Tea",
    url: "https://hyeonhoyu.github.io/Luli-Language-of-Tea/",
    tagline: "Ten teacups. Ten ways to say tea.",
    desc: "Explore how cultures around the world say tea, with original 3D teacups in each country's traditional style. Inspired by the picture book by Andrea Wang.",
    category: "Languages",
    grades: "All ages",
    tags: ["Picture book", "World cultures", "Social studies"],
    color: "#8A6F4E",
    mark: "Tea",
    image: "assets/projects/luli.webp"
  },
  {
    title: "Bubble Cove",
    url: "https://hyeonhoyu.github.io/BubbleCove/",
    tagline: "Trap sea critters in bubbles and clear the cove",
    desc: "A one- or two-player arcade game. Classroom mode adds math, reading, science, and social studies questions, or play arcade only.",
    category: "Games",
    grades: "K-5",
    tags: ["Arcade", "Review game", "Two players"],
    color: "#2F7FD8",
    mark: "BC",
    image: "assets/projects/bubble-cove.webp"
  },
  {
    title: "Whistle",
    url: "https://hyeonhoyu.github.io/whistle-sports-rulebook/",
    tagline: "Rules made easy, explained by a referee cat",
    desc: "Plain-language rules for 49 sports, with diagrams you can tap. Free, with no accounts, ads, or paywalls.",
    category: "Learning",
    grades: "All ages",
    tags: ["PE", "Sports", "Rules"],
    color: "#E0533D",
    mark: "Wh",
    image: "assets/projects/whistle.webp"
  },
  {
    title: "Dal Tokki",
    url: "https://hyeonhoyu.github.io/daltokki/",
    tagline: "Korean for kids, a little each night",
    desc: "Seven monthly units of 10-minute nightly lessons, starting with Hangul. Includes family tasks and printable worksheets. English and Spanish versions.",
    category: "Languages",
    grades: "Kids",
    tags: ["Korean", "Hangul", "Families"],
    color: "#3B4A8C",
    mark: "달",
    image: "assets/projects/daltokki.webp"
  },
  {
    title: "MusicEd Design Studio",
    url: "https://musiced-design-studio.github.io/",
    tagline: "K-6 music pedagogy studio",
    desc: "Preservice teachers pick a grade, explore a concept, and draft a music lesson with guided reflection prompts. Links to a student Rhythm Lab.",
    category: "Teacher Prep",
    grades: "Preservice",
    tags: ["Music", "Lesson planning", "Reflection"],
    color: "#B0457A",
    mark: "ME",
    image: "assets/projects/musiced.webp"
  }
];
