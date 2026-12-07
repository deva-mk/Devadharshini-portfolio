import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "SCAMNEX",
    label: "THREAT INTELLIGENCE / AI",
    description:
      "A cross-channel framework for finding digital deception — connecting suspicious URLs, messages and brand impersonation into explainable threat intelligence.",
    tags: ["Machine learning", "NLP", "Explainable AI", "Threat graph"],
    visual: "scamnex",
    links: [{
      label: "GitHub",
      href: "https://github.com/deva-mk/Intelligent-Digital-Deception-Detection-and-Cross-Channel-Threat-Correlation-Framework",
    }],
  },
  {
    number: "02",
    title: "EDUNEXIS",
    label: "ADAPTIVE LEARNING / RAG",
    description:
      "A multimodal learning concept combining retrieval-augmented generation, adaptive recommendations and auditable student intelligence.",
    tags: ["RAG", "Adaptive learning", "Blockchain", "Multilingual"],
    visual: "edunexis",
    links: [{
      label: "GitHub",
      href: "https://github.com/deva-mk/Cognexa---Adaptive-Learning-Platform",
    }],
  },
  {
    number: "03",
    title: "MarineSight AI",
    label: "COMPUTER VISION / MARINE",
    description:
      "AI-assisted detection of marine debris and anomalies in side-scan sonar imagery, bringing a new perspective to underwater environments.",
    tags: ["Computer vision", "Sonar", "AI"],
    visual: "marine",
    links: [
      { label: "Live project", href: "https://marinesightai.onrender.com" },
      { label: "GitHub", href: "https://github.com/deva-mk/marinesightai" },
    ],
  },
  {
    number: "04",
    title: "VanRakshak",
    label: "TOURIST SAFETY / WEB",
    description:
      "A smart tourist safety and management system designed around trip identification, geofencing and emergency response support.",
    tags: ["GPS", "Geofencing", "Risk assessment"],
    visual: "vanrakshak",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/deva-mk/Vanrakshak--Smart-Tourist-Monitoring-Portal",
      },
    ],
  },
  {
    number: "05",
    title: "EthicaLearn",
    label: "GAMIFIED LEARNING / FIREBASE",
    description:
      "An AI-powered gamified learning platform built with JavaScript and Firebase, with bilingual support, interactive quizzes and role-based progress dashboards.",
    tags: ["Education", "Initiative"],
    visual: "ethica",
    links: [{ label: "GitHub", href: "https://github.com/deva-mk/EthicaLearn" }],
  },
];

const additionalProjects = [
  {
    title: "Smart Student Prediction System",
    date: "JUN 2026",
    description:
      "An AI-powered machine learning system that predicts student academic performance using data-driven insights and predictive analytics.",
    link: "https://github.com/deva-mk/Smart-Student-Preddiction-System.git",
  },
  {
    title: "Employee Attrition Prediction System",
    date: "JUN 2026",
    description:
      "A machine learning system that identifies employees at risk of leaving and supports data-informed retention strategies.",
    link: "https://github.com/deva-mk/Employee-Attrition-Prediction-System.git",
  },
  {
    title: "Fake News Detection System",
    date: "MAY — JUN 2026",
    description:
      "Detects fake news articles using NLP, TF-IDF vectorization and a Passive Aggressive Classifier.",
    link: "https://github.com/deva-mk/Fake-News-Detection-System.git",
  },
  {
    title: "Smart Health Monitoring System for Water Borne Diseases",
    date: "NOV 2025 — FEB 2026",
    description:
      "A rural health monitoring app for Northeast India with real-time tracking, basic medical guidance and low-cost online medicine ordering.",
    link: "https://github.com/deva-mk/aqua-alert-monitoring-system.git",
  },
  {
    title: "Vision Pro",
    date: "JUN — SEP 2025",
    description:
      "A Flask and OpenCV web app for real-time facial emotion detection, hand gestures, body pose estimation and object detection.",
    link: "https://github.com/deva-mk/visionpro-ai.git",
  },
  {
    title: "AquaAlert",
    date: "JAN — MAR 2025",
    description:
      "An offline, multilingual hydration assistant that estimates personalized needs for 41+ professions using biological and thermal models.",
    link: "https://github.com/deva-mk/aquaalert_innovators.git",
  },
  {
    title: "Email Automation",
    date: "OCT — DEC 2024",
    description:
      "A Python and SMTP system for sending personalized bulk emails and notifications.",
    link: "https://github.com/deva-mk/E-mail-automation.git",
  },
];

const skillGroups = [
  {
    label: "LANGUAGES & WEB",
    items: ["Python", "C", "C++", "Java", "JavaScript", "HTML", "CSS", "SQL", "React"],
  },
  {
    label: "TOOLS & PLATFORMS",
    items: [
      "Firebase", "Flask", "OpenCV", "SMTP", "MySQL", "Git", "GitHub", "VS Code",
      "Big Data Computing", "Vite", "FastAPI", "Node.js", "Express", "MongoDB",
    ],
  },
  {
    label: "DOMAINS",
    items: [
      "Artificial Intelligence", "Machine Learning", "Cloud Computing",
      "Data Analytics", "Data Science", "Computer Vision", "scikit-learn",
      "Pandas", "NumPy", "Matplotlib",
    ],
  },
  {
    label: "SOFT SKILLS",
    items: [
      "Agile Team Management & Leadership", "Quick Learning", "Team Collaboration",
      "Communication", "Time Management", "Adaptability",
    ],
  },
];

const experience = [
  { role: "AIML Intern", organization: "Cybernaut Edtech", date: "JUN 2026" },
  { role: "Data Science Intern", organization: "Corizo Edutech", date: "DEC 2025 — JAN 2026" },
  { role: "Artificial Intelligence Intern", organization: "Infosys Springboard", date: "OCT — DEC 2025" },
  { role: "Python Application Developer", organization: "Isysway Technologies", date: "JUN — JUL 2025" },
];

const education = [
  {
    course: "B.E. in CSE (AIML)",
    institution: "VSB Engineering College",
    date: "2024 — PRESENT",
    result: "Currently pursuing 3rd year · CGPA 8.77 / 10",
  },
  {
    course: "Honours Diploma in Computer Application",
    institution: "Computer Software College",
    date: "MAR 2024 — 2025",
    result: "Score 89.5 · Tamil Nadu",
  },
  {
    course: "Schooling",
    institution: "Vivekananda Vidhyalaya Matric School",
    date: "APR 2024",
    result: "Score 83.4 · Tamil Nadu",
  },
  {
    course: "Schooling",
    institution: "Shree Kamadhenu Matric Higher Sec School",
    date: "MAY 2022",
    result: "Score 84.3 · Tamil Nadu",
  },
];

const certifications = [
  { name: "Diploma Certification: C, C++, Python, Java & HTML", issuer: "Computer Software Center · Sep 2024" },
  { name: "Artificial Intelligence Primer", issuer: "Infosys Springboard" },
  { name: "Bug Hunters Champion · National-Level Symposium", issuer: "V.S.B. Engineering College · Jan 2025" },
  { name: "Elite Certificate in Big Data Analytics", issuer: "NPTEL / SWAYAM · 18 Aug 2025" },
  { name: "NaukriCampus CareerVerse", issuer: "NaukriCampus · Mar 2026" },
  { name: "Campus Crew 100K Milestone Certificate", issuer: "Campus Crew" },
  { name: "Build a Product Management Plan Framework", issuer: "Trello · Coursera" },
  { name: "Techathon 6.0", issuer: "EY" },
  { name: "TechA Python Developer Certification", issuer: "Infosys Springboard" },
  { name: "Statistics of Data Science", issuer: "Coursera" },
  { name: "AI Impact Summit Buildathon", issuer: "HCL GUVI · Mar 2026" },
  { name: "Introduction to IoT and Digital Transformation", issuer: "FutureSkills Prime · Mar 2026" },
  { name: "Mechnotron 2026", issuer: "Coimbatore Institute of Technology" },
  { name: "Get Started with Microsoft Teams", issuer: "Coursera" },
  { name: "GHCI Hackathon", issuer: "HCL GUVI" },
  { name: "CodHer'26 · 24-Hour Women's Hackathon", issuer: "Unstop · 2026" },
  { name: "Introduction to Generative AI", issuer: "Google Cloud" },
  { name: "SaWiT.AI Challenge", issuer: "HCL GUVI · Jan 2026" },
  { name: "Artificial Intelligence Certification", issuer: "ProductSpace" },
  { name: "Claude 101", issuer: "Anthropic Teams (Claude)" },
  { name: "Data Analytics with Python", issuer: "NPTEL" },
  { name: "Data Fundamentals", issuer: "IBM SkillsBuild" },
  { name: "Claude Master Class", issuer: "ProductSpace" },
  { name: "Introduction to IoT and Digital Transformation", issuer: "NASSCOM" },
];

const interests = [
  "Reading encyclopedias & research articles",
  "AI & machine learning exploration",
  "Participating in coding challenges",
  "Exploring human behavior & psychology",
  "Building interactive AI mini-projects",
];

const navItems = [
  ["Work", "#work"],
  ["About", "#approach"],
  ["Journey", "#journey"],
  ["Experience", "#resume"],
  ["Contact", "#contact"],
];

const highlights = [
  {
    number: "01",
    category: "SCAMNEX / THREAT INTELLIGENCE",
    title: "Signals, connected.",
    description:
      "Bringing URLs, messages and brand impersonation into one cross-channel view of digital deception.",
  },
  {
    number: "02",
    category: "EDUNEXIS / ADAPTIVE LEARNING",
    title: "Learning, made personal.",
    description:
      "Exploring how retrieval-augmented generation and adaptive recommendations can support a learner’s next step.",
  },
  {
    number: "03",
    category: "MARINESIGHT AI / COMPUTER VISION",
    title: "Looking beneath the surface.",
    description:
      "Applying AI to side-scan sonar imagery to identify marine debris and underwater anomalies.",
  },
  {
    number: "04",
    category: "VANRAKSHAK / TOURIST SAFETY",
    title: "A safer way to explore.",
    description:
      "Thinking through GPS monitoring, geofencing and emergency response as parts of one journey.",
  },
];

const milestones = [
  {
    number: "01",
    label: "EDUCATION",
    date: "MAR 2024 — 2025",
    title: "Honours Diploma in Computer Application",
    description: "Computer Software College · Score: 89.5.",
  },
  {
    number: "02",
    label: "EDUCATION",
    date: "CURRENT · 3RD YEAR",
    title: "B.E. in CSE (AIML)",
    description: "VSB Engineering College · Current CGPA: 8.77 / 10.",
  },
  {
    number: "03",
    label: "INTERNSHIP",
    date: "JUN 2026",
    title: "Cybernaut Edtech",
    description: "AIML Intern.",
  },
  {
    number: "04",
    label: "ACHIEVEMENT",
    date: "TOP 50 PARTICIPANTS · AIR",
    title: "Nexcarriner AIML Community",
    description: "Winner at the Nexcarriner AIML Community over 50 participants of AIR.",
  },
  {
    number: "05",
    label: "CERTIFICATION",
    date: "18 AUG 2025",
    title: "Elite Certificate in Big Data Analytics",
    description: "NPTEL / SWAYAM.",
  },
];

const faqItems = [
  {
    question: "What are you studying?",
    answer:
      "Computer Science and Engineering, with a focus on Artificial Intelligence and Machine Learning at V.S.B. Engineering College in Karur.",
  },
  {
    question: "What kinds of problems interest you?",
    answer:
      "AI and machine learning, computer vision, language technologies, smart prediction systems, privacy-first healthcare and gamified education.",
  },
  {
    question: "Can I collaborate with you?",
    answer:
      "Yes. I’m open to conversations, collaborations and opportunities to build thoughtful, useful technology. Use the contact form below to get in touch.",
  },
  {
    question: "How does the contact form work?",
    answer:
      "It sends your message to this portfolio’s API, which validates and stores it in MongoDB when the contact service has been configured by the site owner.",
  },
];

function Arrow({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow"
      viewBox="0 0 18 18"
      fill="none"
    >
      {diagonal ? (
        <path d="M4 14 14 4M5 4h9v9" />
      ) : (
        <path d="M2.5 9h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function ProjectArtwork({ type }) {
  if (type === "scamnex") {
    return (
      <div className="art art--scamnex" aria-label="Abstract threat-network illustration">
        <div className="art-caption">CROSS-CHANNEL SIGNALS / 001</div>
        <svg viewBox="0 0 600 420" role="img" aria-hidden="true">
          <path className="network-line" d="M105 250 220 130 352 176 472 86M105 250l190 94 57-168 112 112M220 130l75 214m57-168 112 28" />
          <path className="network-line network-line--dashed" d="m105 250 247-74 120 102-177-148" />
          <circle className="network-node" cx="105" cy="250" r="13" />
          <circle className="network-node" cx="220" cy="130" r="8" />
          <circle className="network-node network-node--hot" cx="352" cy="176" r="17" />
          <circle className="network-node" cx="472" cy="86" r="9" />
          <circle className="network-node" cx="295" cy="344" r="10" />
          <circle className="network-node" cx="472" cy="278" r="12" />
          <text x="75" y="286">URL</text>
          <text x="328" y="218">SIGNAL</text>
          <text x="427" y="320">ENTITY</text>
          <text x="444" y="60">MESSAGE</text>
        </svg>
        <div className="art-index">SIGNAL / RELATION / CONTEXT</div>
      </div>
    );
  }

  if (type === "edunexis") {
    return (
      <div className="art art--edunexis" aria-label="Abstract adaptive learning illustration">
        <div className="art-caption">LEARNING PATH / ADAPTIVE SYSTEM</div>
        <div className="learning-orbit">
          <span className="orbit orbit--one" />
          <span className="orbit orbit--two" />
          <span className="orbit orbit--three" />
          <span className="orbit-core">E</span>
          <span className="orbit-point orbit-point--one" />
          <span className="orbit-point orbit-point--two" />
          <span className="orbit-point orbit-point--three" />
          <span className="orbit-point orbit-point--four" />
          <span className="orbit-label orbit-label--one">LEARN</span>
          <span className="orbit-label orbit-label--two">REFLECT</span>
          <span className="orbit-label orbit-label--three">GROW</span>
        </div>
        <div className="art-index">INPUT → INSIGHT → NEXT STEP</div>
      </div>
    );
  }

  if (type === "marine") {
    return (
      <div className="art art--marine" aria-label="Abstract sonar-inspired marine illustration">
        <div className="art-caption">SIDE-SCAN / FIELD NOTES</div>
        <div className="sonar">
          <span className="sonar-ring sonar-ring--one" />
          <span className="sonar-ring sonar-ring--two" />
          <span className="sonar-ring sonar-ring--three" />
          <span className="sonar-sweep" />
          <span className="sonar-mark sonar-mark--one" />
          <span className="sonar-mark sonar-mark--two" />
          <span className="sonar-mark sonar-mark--three" />
          <span className="sonar-mark sonar-mark--four" />
          <span className="sonar-coord">SIDE-SCAN<br />VISUAL STUDY</span>
        </div>
        <div className="art-index">OBSERVE / IDENTIFY / UNDERSTAND</div>
      </div>
    );
  }

  if (type === "vanrakshak") {
    return (
      <div className="art art--vanrakshak" aria-label="Abstract route and terrain illustration">
        <div className="art-caption">FIELD GUIDE / SAFE JOURNEY</div>
        <svg viewBox="0 0 600 420" role="img" aria-hidden="true">
          <path className="terrain-line" d="M-20 89c86 29 104-50 183-9s108 49 164 5 119-64 293-4M-32 146c104 42 122-28 205 6s111 56 172 9 121-52 281-14M-10 216c69-13 110-65 187-25s104 67 172 30 134-45 270-9M-14 283c96 24 126-44 218-11s132 76 211 26 128-34 201-5M-10 359c113-43 143 7 211-14s109-53 187-22 104 56 224 8" />
          <path className="route-line" d="M126 307c55-47 20-96 81-109s80 34 134 3 35-77 111-73" />
          <circle className="route-pin" cx="126" cy="307" r="7" />
          <circle className="route-pin route-pin--end" cx="452" cy="128" r="10" />
          <circle className="route-halo" cx="452" cy="128" r="25" />
        </svg>
        <div className="art-index">LOCATION / AWARENESS / RESPONSE</div>
      </div>
    );
  }

  return (
    <div className="art art--ethica" aria-label="Abstract educational initiative illustration">
      <div className="art-caption">A PLACE FOR BETTER QUESTIONS</div>
      <div className="ethica-mark">E<span>.</span></div>
      <div className="ethica-lines">
        <i />
        <i />
        <i />
      </div>
      <div className="art-index">LEARN WITH INTENTION</div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState("idle");
  const [formMessage, setFormMessage] = useState("");
  const [cursorLabel, setCursorLabel] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [openFaq, setOpenFaq] = useState(-1);
  const cursorRef = useRef(null);
  const heroRef = useRef(null);
  const workRef = useRef(null);
  const projectTrackRef = useRef(null);
  const journeyRef = useRef(null);
  const lenisRef = useRef(null);

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navTargets = navItems
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean);
    let activeNavigationId = "";
    const updateActiveNavigation = () => {
      const marker = window.innerHeight * 0.45;
      const activeTarget = navTargets.find((target) => {
        const bounds = target.getBoundingClientRect();
        return bounds.top <= marker && bounds.bottom > marker;
      });
      if (activeTarget && activeTarget.id !== activeNavigationId) {
        activeNavigationId = activeTarget.id;
        setActiveSection(activeNavigationId);
      }
    };
    const lenis = reducedMotion
      ? null
      : new Lenis({ duration: 1.1, smoothWheel: true, smoothTouch: false });
    lenisRef.current = lenis;
    const tick = (time) => lenis?.raf(time * 1000);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add(
        {
          desktop: "(min-width: 761px)",
          mobile: "(max-width: 760px)",
          reducedMotion: "(prefers-reduced-motion: reduce)",
        },
        (match) => {
          const { desktop, mobile, reducedMotion: reduceMotion } = match.conditions;
          if (reduceMotion) {
            gsap.set(".intro", { display: "none" });
            return;
          }

        const magneticCleanups = [];
        const intro = gsap.timeline({ defaults: { ease: "power4.inOut" } });
        intro
          .to(".intro__word", { yPercent: -115, duration: 0.85, delay: 0.4 })
          .to(".intro", { yPercent: -100, duration: 0.9 }, "-=0.15")
          .set(".intro", { display: "none" })
          .from(
            ".hero__character",
            {
              yPercent: 120,
              duration: 1.05,
              stagger: 0.035,
              ease: "power4.out",
            },
            "-=0.55",
          )
          .from(
            ".hero__eyebrow, .hero__location, .hero__subline, .hero__meta, .scroll-cue",
            { y: 20, opacity: 0, duration: 0.75, stagger: 0.08, ease: "power3.out" },
            "-=0.55",
          );

        gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
          .to(".hero__title", { scale: 0.78, yPercent: -33, xPercent: -3, transformOrigin: "left center" }, 0)
          .to(".hero__orb", { yPercent: 58, xPercent: 22, scale: 0.72, rotate: 4 }, 0)
          .to(".hero__background", { yPercent: 32, scale: 1.16 }, 0)
          .to(".hero__topline", { y: -45, opacity: 0.25 }, 0)
          .to(".hero__bottom", { y: -85, opacity: 0.3 }, 0);

        gsap.utils.toArray(".statement__line-inner, .manifesto__title-line-inner").forEach((line) => {
          gsap.fromTo(
            line,
            { yPercent: 108 },
            {
              yPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: line.closest("section"),
                start: "top 75%",
                end: "bottom 52%",
                scrub: 0.55,
              },
            },
          );
        });

        gsap.to(".statement__aside", {
          y: -46,
          ease: "none",
          scrollTrigger: {
            trigger: ".statement",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".manifesto__backdrop", {
          yPercent: 28,
          ease: "none",
          scrollTrigger: {
            trigger: ".manifesto",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        if (desktop) {
          const track = projectTrackRef.current;
          const viewport = workRef.current?.querySelector(".project-window");
          const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
          const travelDistance = distance();
          const holdDistance = window.innerHeight;
          const travelShare = travelDistance / (travelDistance + holdDistance);
          const horizontalTween = gsap.timeline({
            scrollTrigger: {
              trigger: workRef.current.querySelector(".work__pin"),
              start: "top top",
              end: () => `+=${distance() + window.innerHeight}`,
              pin: true,
              pinSpacing: true,
              refreshPriority: 1,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          horizontalTween
            .to(track, { x: () => -distance(), duration: travelShare, ease: "none" })
            .to(track, { x: () => -distance(), duration: 1 - travelShare, ease: "none" });

          gsap.utils.toArray(".project-panel").forEach((panel) => {
            const artwork = panel.querySelector(".project-art .art");
            gsap.fromTo(
              artwork,
              { scale: 1.14 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: horizontalTween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              },
            );
            gsap.fromTo(
              panel.querySelector(".project-card__details"),
              { y: 28, autoAlpha: 0.65 },
              {
                y: 0,
                autoAlpha: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: horizontalTween,
                  start: "left 82%",
                  end: "left 38%",
                  scrub: true,
                },
              },
            );
          });

          const highlightTrack = document.querySelector(".highlights__track");
          gsap.to(highlightTrack, {
            x: () => -Math.max(0, highlightTrack.scrollWidth - highlightTrack.parentElement.clientWidth),
            ease: "none",
            scrollTrigger: {
              trigger: ".highlights",
              start: "top 68%",
              end: () => `+=${Math.max(highlightTrack.scrollWidth - highlightTrack.parentElement.clientWidth, 240)}`,
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          });
        } else if (mobile) {
          gsap.utils.toArray(".project-panel").forEach((panel) => {
            gsap.fromTo(
              panel.querySelector(".project-art .art"),
              { scale: 1.12 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  start: "top 95%",
                  end: "top 35%",
                  scrub: true,
                },
              },
            );
          });
        }

        const pathDrawings = gsap.utils.toArray(".journey-path");
        pathDrawings.forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: journeyRef.current,
              start: "top 72%",
              end: "bottom 70%",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          });
        });

        gsap.utils.toArray(".journey-card").forEach((card, index) => {
          gsap.fromTo(
            card,
            { y: index % 2 === 0 ? 44 : -44, autoAlpha: 0.42, scale: 0.96 },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                end: "center 52%",
                scrub: 0.65,
              },
            },
          );
        });

        gsap.to(".contact__glow", {
          yPercent: -28,
          scale: 1.15,
          ease: "none",
          scrollTrigger: {
            trigger: ".contact",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.fromTo(
          ".contact__title-line-inner",
          { yPercent: 105 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".contact",
              start: "top 78%",
              end: "top 26%",
              scrub: 0.65,
            },
          },
        );

        gsap.fromTo(
          ".site-footer",
          { y: 28, opacity: 0.55 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".site-footer",
              start: "top 100%",
              end: "bottom 80%",
              scrub: true,
            },
          },
        );

        ScrollTrigger.create({
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          onUpdate: ({ progress }) => {
            gsap.set(".scroll-progress", { scaleX: progress });
          },
        });

        gsap.utils.toArray("[data-magnetic]").forEach((element) => {
          const xTo = gsap.quickTo(element, "x", { duration: 0.36, ease: "power3.out" });
          const yTo = gsap.quickTo(element, "y", { duration: 0.36, ease: "power3.out" });
          const move = (event) => {
            const bounds = element.getBoundingClientRect();
            xTo((event.clientX - bounds.left - bounds.width / 2) * 0.18);
            yTo((event.clientY - bounds.top - bounds.height / 2) * 0.18);
          };
          const reset = () => {
            xTo(0);
            yTo(0);
          };
          element.addEventListener("pointermove", move);
          element.addEventListener("pointerleave", reset);
          magneticCleanups.push(() => {
            element.removeEventListener("pointermove", move);
            element.removeEventListener("pointerleave", reset);
          });
        });

        return () => magneticCleanups.forEach((cleanup) => cleanup());
      },
    );
    });

    const cursor = cursorRef.current;
    let quickX;
    let quickY;
    const moveCursor = (event) => {
      if (!cursor || reducedMotion) return;
      quickX ??= gsap.quickTo(cursor, "x", { duration: 0.28, ease: "power3" });
      quickY ??= gsap.quickTo(cursor, "y", { duration: 0.28, ease: "power3" });
      quickX(event.clientX);
      quickY(event.clientY);
    };
    const onEnter = (event) => {
      const target = event.target.closest("[data-cursor]");
      if (target) setCursorLabel(target.dataset.cursor);
    };
    const onLeave = (event) => {
      const target = event.target.closest("[data-cursor]");
      if (target) setCursorLabel("");
    };

    window.addEventListener("pointermove", moveCursor);
    window.addEventListener("scroll", updateActiveNavigation, { passive: true });
    document.addEventListener("pointerover", onEnter);
    document.addEventListener("pointerout", onLeave);
    updateActiveNavigation();

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("scroll", updateActiveNavigation);
      document.removeEventListener("pointerover", onEnter);
      document.removeEventListener("pointerout", onLeave);
      window.removeEventListener("load", refresh);
      media.revert();
      context.revert();
      if (lenis) {
        gsap.ticker.remove(tick);
        lenis.destroy();
      }
      lenisRef.current = null;
    };
  }, []);

  function navigateTo(event, href) {
    setMenuOpen(false);
    if (!href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    window.history.pushState(null, "", href);
    if (lenisRef.current) {
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - 18;
      lenisRef.current.scrollTo(targetPosition, { duration: 1.1 });
    } else {
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }
  async function handleSubmit(event) {
    event.preventDefault();
    setFormState("sending");
    setFormMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const apiBase = import.meta.env.VITE_API_URL ?? "";
      const response = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Your message could not be sent.");
      form.reset();
      setFormMessage(result.message);
      setFormState("success");
    } catch (error) {
      setFormMessage(
        error instanceof Error
          ? error.message
          : "The contact service is unavailable. Please try again later.",
      );
      setFormState("error");
    }
  }

  return (
    <>
      <div className="intro" aria-hidden="true">
        <div className="intro__inner">
          <span className="intro__eyebrow">PORTFOLIO / 2026</span>
          <div className="intro__name">
            <span className="intro__word">DEVADHARSHINI S.</span>
          </div>
          <span className="intro__footer">AI DEVELOPER — KARUR, INDIA</span>
        </div>
      </div>

      <div className="scroll-progress" aria-hidden="true" />
      <div ref={cursorRef} className={`custom-cursor${cursorLabel ? " is-active" : ""}`} aria-hidden="true">
        <span>{cursorLabel || "↗"}</span>
      </div>

      <header className={`site-header${menuOpen ? " is-open" : ""}`}>
        <a className="wordmark" href="#top" aria-label="Devadharshini, home" onClick={(event) => navigateTo(event, "#top")}>
          D<span>.</span>
        </a>
        <span className="header-note">PORTFOLIO / 2026</span>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navItems.map(([label, href], index) => (
            <a
              key={href}
              href={href}
              className={activeSection === href.slice(1) ? "is-active" : ""}
              aria-current={activeSection === href.slice(1) ? "location" : undefined}
              onClick={(event) => navigateTo(event, href)}
            >
              <span className="nav-index">0{index + 1}</span>
              {label}
            </a>
          ))}
          <a className="side-nav__cta" href="#contact" data-magnetic onClick={(event) => navigateTo(event, "#contact")}>
            <span>LET’S TALK</span><Arrow diagonal />
          </a>
        </nav>
        <span className="side-nav__caption">SCROLL / EXPLORE</span>
      </header>

      <main id="top">
        <section className="hero section-shell" ref={heroRef} aria-labelledby="hero-title">
          <div className="hero__background" aria-hidden="true" />
          <div className="hero__topline">
            <p className="hero__eyebrow">AI DEVELOPER <span>·</span> ENGINEERING STUDENT</p>
            <p className="hero__location">KARUR / INDIA<br />BUILDING WITH INTENTION</p>
          </div>
          <div className="hero__main">
            <div className="hero__orb hero__portrait">
              <img
                className="hero__portrait-image"
                src="/images/devadharshini-professional.png"
                alt="Portrait of Devadharshini S."
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <h1 className="hero__title" id="hero-title" aria-label="Devadharshini S.">
              <span className="hero__title-line">
                {Array.from("DEVADHARSHINI S.").map((character, index) => (
                  <span
                    className={`hero__character${character === " " ? " hero__character--space" : ""}`}
                    aria-hidden="true"
                    key={`${character}-${index}`}
                  >
                    {character === " " ? "\u00a0" : character}
                  </span>
                ))}
              </span>
            </h1>
          </div>
          <div className="hero__bottom">
            <p className="hero__subline">CODE. LEARN. IMPACT.</p>
            <p className="hero__meta">
              AI/ML student building thoughtful technology<br className="desktop-break" />
              and scalable applications for real-world problems.
            </p>
            <a href="#work" className="scroll-cue" data-cursor="Scroll">
              <span>SCROLL TO EXPLORE</span>
              <span className="scroll-cue__line" />
            </a>
          </div>
          <span className="hero__side-label">SELECTED WORK / FIVE PROJECTS</span>
        </section>

        <section className="statement section-shell" aria-label="Introduction">
          <div className="section-kicker reveal"><span>01 — A LITTLE ABOUT ME</span><span>THE WHY</span></div>
          <p className="statement__text reveal">
            <span className="statement__line"><span className="statement__line-inner">Curious by nature.</span></span>
            <span className="statement__line statement__line--muted"><span className="statement__line-inner">Building for a more</span></span>
            <span className="statement__line statement__line--accent"><span className="statement__line-inner">thoughtful future.</span></span>
          </p>
          <div className="statement__aside reveal">
            <span className="blue-rule" />
            <p>
              I’m Devadharshini, a second-year B.E. CSE (AI/ML) student at VSB
              Engineering College with a current CGPA of 8.77/10. I build
              AI-powered projects and scalable applications with Python,
              JavaScript, Firebase, Flask and OpenCV.
            </p>
            <a href="#approach" className="text-link" onClick={(event) => navigateTo(event, "#approach")}>
              MORE ABOUT ME <Arrow />
            </a>
          </div>
        </section>

        <section className="work section-shell" id="work" ref={workRef} aria-labelledby="work-title">
          <div className="work__pin">
            <div className="section-kicker work__kicker">
              <span>02 — SELECTED WORK</span>
              <span>SCROLL TO MOVE / 01—05</span>
            </div>
            <div className="work__heading">
              <h2 id="work-title">Ideas into <span>experiments.</span></h2>
              <p>A few projects shaped by curiosity,<br />care and a willingness to explore.</p>
            </div>
            <div className="project-window">
              <div className="project-list" ref={projectTrackRef}>
                {projects.map((project) => (
                  <article className="project-panel" key={project.number}>
                    <div className="project-card__top">
                      <span>{project.number} / {project.label}</span>
                      <span className="project-card__mark">SELECTED PROJECT</span>
                    </div>
                    <a
                      className={`project-art project-art--${project.visual}`}
                      href={project.links[0].href}
                      target={project.links[0].internal ? undefined : "_blank"}
                      rel={project.links[0].internal ? undefined : "noreferrer"}
                      onClick={project.links[0].internal ? (event) => navigateTo(event, project.links[0].href) : undefined}
                      data-cursor="Explore"
                      aria-label={`Explore ${project.title}`}
                    >
                      <ProjectArtwork type={project.visual} />
                    </a>
                    <div className="project-card__details">
                      <div className="project-card__title-wrap">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                      </div>
                      <div className="project-card__bottom">
                        <ul className="tag-list">
                          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                        </ul>
                        <div className="project-links">
                          {project.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target={link.internal ? undefined : "_blank"}
                              rel={link.internal ? undefined : "noreferrer"}
                              onClick={link.internal ? (event) => navigateTo(event, link.href) : undefined}
                            >
                              {link.label} <Arrow diagonal={!link.internal} />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="work__progress" aria-hidden="true">
              <span>01</span><i /><span>05</span>
            </div>
          </div>
          <div className="more-projects section-shell" aria-labelledby="more-projects-title">
            <div className="section-kicker">
              <span>PROJECT EXPERIENCE</span>
              <span>FROM THE RESUME</span>
            </div>
            <div className="more-projects__heading">
              <h2 id="more-projects-title">More work,<br /><span>more questions.</span></h2>
              <p>Experiments in prediction, health, computer vision and automation.</p>
            </div>
            <div className="more-projects__grid">
              {additionalProjects.map((project, index) => (
                <article className="more-project-card" key={project.title}>
                  <div className="more-project-card__top">
                    <span>0{index + 1} / PROJECT</span>
                    <span>{project.date}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    VIEW ON GITHUB <Arrow diagonal />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="manifesto section-shell" id="approach">
          <div className="manifesto__backdrop" aria-hidden="true" />
          <div className="section-kicker reveal"><span>03 — WHAT I’M HERE FOR</span><span>THE APPROACH</span></div>
          <div className="manifesto__grid">
            <h2 className="manifesto__title reveal">
              <span className="manifesto__title-line"><span className="manifesto__title-line-inner">Technology</span></span>
              <span className="manifesto__title-line"><span className="manifesto__title-line-inner">with intention.</span></span>
            </h2>
            <div className="manifesto__copy reveal">
              <p>
                My interests move between machine intelligence and human needs:
                computer vision, language, privacy-first healthcare, smart
                prediction and learning that feels more personal.
              </p>
              <div className="interest-list">
                <span>01 / ARTIFICIAL INTELLIGENCE</span>
                <span>02 / COMPUTER VISION + NLP</span>
                <span>03 / RESPONSIBLE HEALTHCARE</span>
                <span>04 / GAMIFIED EDUCATION</span>
                <span>05 / SMART PREDICTION SYSTEMS</span>
              </div>
            </div>
          </div>
          <div className="skills-block reveal">
            <div className="skills-block__label">SKILLS & TOOLKIT <span>— FROM MY RESUME</span></div>
            <div className="skills-groups">
              {skillGroups.map((group) => (
                <div className="skills-group" key={group.label}>
                  <p className="skills-group__label">{group.label}</p>
                  <div className="skills-list">
                    {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="highlights">
            <div className="highlights__heading">
              <span>FIELD NOTES / 04</span>
              <span>SCROLL TO FOLLOW THE THREAD</span>
            </div>
            <div className="highlights__window">
              <div className="highlights__track">
                {highlights.map((highlight) => (
                  <article className="highlight-card" key={highlight.number}>
                    <span className="highlight-card__number">{highlight.number}</span>
                    <span className="highlight-card__category">{highlight.category}</span>
                    <h3>{highlight.title}</h3>
                    <p>{highlight.description}</p>
                    <span className="highlight-card__arrow"><Arrow diagonal /></span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="journey section-shell" id="journey" ref={journeyRef} aria-labelledby="journey-title">
          <div className="section-kicker"><span>04 — THE JOURNEY SO FAR</span><span>A LINE THROUGH LEARNING</span></div>
          <div className="journey__heading">
            <h2 id="journey-title">Paths, people<br />&amp; <span>progress.</span></h2>
            <p>Each marker is one part of a longer<br />story still being written.</p>
          </div>
          <div className="journey__track">
            <svg className="journey__route journey__route--desktop" viewBox="0 0 1100 480" preserveAspectRatio="none" aria-hidden="true">
              <path className="journey-path" d="M100 242 C174 76 283 76 320 242 S468 407 545 242 S693 76 765 242 S913 407 985 242 S1077 91 1080 242" />
              <circle cx="100" cy="242" r="7" /><circle cx="320" cy="242" r="7" />
              <circle cx="545" cy="242" r="7" /><circle cx="765" cy="242" r="7" />
              <circle cx="985" cy="242" r="7" />
            </svg>
            <svg className="journey__route journey__route--mobile" viewBox="0 0 140 1000" preserveAspectRatio="none" aria-hidden="true">
              <path className="journey-path" d="M24 10 C110 115 110 125 24 220 S-25 325 24 430 S110 535 24 640 S-25 745 24 850 S110 940 24 990" />
              <circle cx="24" cy="10" r="6" /><circle cx="24" cy="220" r="6" />
              <circle cx="24" cy="430" r="6" /><circle cx="24" cy="640" r="6" />
              <circle cx="24" cy="850" r="6" />
            </svg>
            {milestones.map((milestone, index) => (
              <article className={`journey-card journey-card--${index + 1}`} key={milestone.number}>
                <span className="journey-card__number">{milestone.number}</span>
                <span className="journey-card__label">{milestone.label}</span>
                <span className="journey-card__date">{milestone.date}</span>
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </article>
            ))}
          </div>
          <p className="journey__note">Timeline dates and results reflect the supplied resume.</p>
        </section>

        <section className="resume-details section-shell" id="resume" aria-labelledby="resume-title">
          <div className="section-kicker"><span>05 — EXPERIENCE & EDUCATION</span><span>THE FULL PICTURE</span></div>
          <div className="resume-details__heading">
            <h2 id="resume-title">Learning through<br /><span>doing.</span></h2>
            <p>Internships, study and projects that keep building on one another.</p>
          </div>
          <div className="resume-details__grid">
            <div className="resume-details__column">
              <section className="resume-details__group" aria-labelledby="experience-title">
                <h3 id="experience-title">INTERNSHIP EXPERIENCE</h3>
                <div className="resume-entry-list">
                  {experience.map((item) => (
                    <article className="resume-entry" key={`${item.organization}-${item.role}`}>
                      <div>
                        <h4>{item.role}</h4>
                        <p>{item.organization}</p>
                      </div>
                      <span>{item.date}</span>
                    </article>
                  ))}
                </div>
              </section>
              <section className="resume-details__group" aria-labelledby="education-title">
                <h3 id="education-title">EDUCATION</h3>
                <div className="resume-entry-list">
                  {education.map((item) => (
                    <article className="resume-entry resume-entry--education" key={`${item.institution}-${item.course}`}>
                      <div>
                        <h4>{item.course}</h4>
                        <p>{item.institution}</p>
                        <small>{item.result}</small>
                      </div>
                      <span>{item.date}</span>
                    </article>
                  ))}
                </div>
              </section>
            </div>
            <div className="resume-details__column">
              <section className="resume-details__group" aria-labelledby="certifications-title">
                <h3 id="certifications-title">CERTIFICATIONS & EVENTS</h3>
                <div className="resume-certifications">
                  {certifications.map((item, index) => (
                    <article className="resume-certificate" key={`${item.name}-${item.issuer}`}>
                      <span className="resume-certificate__index">{String(index + 1).padStart(2, "0")}</span>
                      <h4>{item.name}</h4>
                      <p>{item.issuer}</p>
                    </article>
                  ))}
                </div>
              </section>
              <section className="resume-details__group resume-details__interests" aria-labelledby="interests-title">
                <h3 id="interests-title">HOBBIES & INTERESTS</h3>
                <div className="interest-tags">
                  {interests.map((interest) => <span key={interest}>{interest}</span>)}
                </div>
              </section>
            </div>
          </div>
          <a className="resume-download" href="/DEVADHARSHINI_S_Resume.pdf" download="Devadharshini-S-Resume.pdf">
            DOWNLOAD FULL RESUME <Arrow diagonal />
          </a>
        </section>

        <section className="faq section-shell" aria-labelledby="faq-title">
          <div className="section-kicker"><span>06 — GOOD QUESTIONS</span><span>QUICK ANSWERS</span></div>
          <div className="faq__grid">
            <div className="faq__heading">
              <p>THE SHORT VERSION</p>
              <h2 id="faq-title">A few things<br /><span>to know.</span></h2>
            </div>
            <div className="faq__list">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <article className={`faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${index}`}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      >
                        <span><i>0{index + 1}</i>{item.question}</span>
                        <span className="faq-item__icon" aria-hidden="true" />
                      </button>
                    </h3>
                    <div className="faq__answer" id={`faq-answer-${index}`} aria-hidden={!isOpen}>
                      <div className="faq__answer-inner"><p>{item.answer}</p></div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
          <div className="contact__glow" aria-hidden="true" />
          <div className="section-kicker reveal"><span>07 — YOUR TURN</span><span>LET’S CONNECT</span></div>
          <div className="contact__grid">
            <div className="contact__intro reveal">
              <p className="contact__eyebrow">HAVE A QUESTION OR IDEA?</p>
              <h2 id="contact-title">
                <span className="contact__title-line"><span className="contact__title-line-inner">Let’s make</span></span>
                <span className="contact__title-line"><span className="contact__title-line-inner">it matter.</span></span>
              </h2>
              <p className="contact__note">
                Open to conversations, collaborations and opportunities to
                build something useful.
              </p>
              <div className="contact__links">
                <a href="mailto:deva84862@gmail.com">deva84862@gmail.com</a>
                <a href="tel:9788324988">9788324988</a>
                <a href="https://www.linkedin.com/in/devadharshinisivakumar/" target="_blank" rel="noreferrer">
                  LINKEDIN <Arrow diagonal />
                </a>
              </div>
              <a className="resume-download" href="/DEVADHARSHINI_S_Resume.pdf" download="Devadharshini-S-Resume.pdf">
                DOWNLOAD RESUME <Arrow diagonal />
              </a>
              <span className="contact__signature">CODE. LEARN. IMPACT.</span>
            </div>
            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <label>
                <span>YOUR NAME</span>
                <input name="name" type="text" autoComplete="name" maxLength="100" required placeholder="How should I call you?" />
              </label>
              <label>
                <span>EMAIL ADDRESS</span>
                <input name="email" type="email" autoComplete="email" maxLength="254" required placeholder="you@example.com" />
              </label>
              <label>
                <span>YOUR MESSAGE</span>
                <textarea name="message" rows="3" maxLength="5000" minLength="10" required placeholder="Tell me a little about it..." />
              </label>
              <div className="contact-form__submit">
                <button className="magnetic-cta" data-magnetic type="submit" disabled={formState === "sending"}>
                  {formState === "sending" ? "SENDING..." : "SEND A MESSAGE"} <Arrow diagonal />
                </button>
                <span className={`form-message form-message--${formState}`} role="status" aria-live="polite">
                  {formMessage}
                </span>
              </div>
              <p className="contact-form__privacy">Messages are stored securely for the purpose of replying.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <a className="footer-mark" href="#top">D<span>.</span></a>
        <div className="footer-copy">
          <p>DEVADHARSHINI S.</p>
          <span>BUILT WITH CURIOSITY / KARUR, INDIA</span>
        </div>
        <div className="footer-links">
          <a href="https://github.com/deva-mk" target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></a>
          <a href="https://www.linkedin.com/in/devadharshinisivakumar/" target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></a>
          <a href="mailto:deva84862@gmail.com">EMAIL <Arrow diagonal /></a>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
        <span className="footer-year">© 2026</span>
      </footer>
    </>
  );
}

export default App;
