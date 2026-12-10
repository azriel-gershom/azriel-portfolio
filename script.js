// ==========================================================================
// AZRIEL GERSHOM RAJ — AUTONOMOUS CYBER-DOSSIER PORTFOLIO
// Technology: Vanilla JS, GSAP + ScrollTrigger, Lenis Smooth Scroll, Web Audio
// ==========================================================================

// ===== AUTHENTIC ENGINEERING PROJECTS DOSSIER =====
const PROJECTS = [
    {
        id: "01",
        title: "WhatNxt",
        type: "AI Career Intelligence Platform",
        category: "AI & Full Stack",
        isAcademic: true,
        client: "Karunya Institute of Technology and Sciences",
        duration: "4 Months",
        date: "2026",
        tags: ["AI Roadmap", "NLP", "Computer Vision", "FastAPI", "Next.js", "Career Analytics"],
        stack: ["Python", "FastAPI", "Next.js", "Computer Vision", "Tailwind CSS", "Scikit-Learn"],
        intro: "An intelligent career blueprint synthesizer that bridges academic curricula with evolving engineering market requirements.",
        description: "WhatNxt is an end-to-end AI career companion tailored for undergraduate engineering students. The platform synthesizes dynamic semester-by-semester learning roadmaps based on user-targeted engineering disciplines (AI Engineer, Cloud Architect, Systems Specialist), benchmarks realistic entry-level compensation expectations (12-30 LPA), and features a Vision AI Scanner that analyzes certificates to extract and verify technical credentials.",
        contexte: "Developed at Karunya Institute of Technology and Sciences to eliminate career ambiguity for computer science undergraduates, providing actionable milestones and competency tracking.",
        role: "Lead Full-Stack AI Engineer: Designed the end-to-end architecture, engineered roadmap synthesis algorithms, integrated computer vision certificate parsing, and crafted the responsive dark UI dashboard.",
        img: "./assets/1_1.png",
        inner1: "./assets/1_2.png",
        inner2: "./assets/1_3.png",
        link: "https://github.com/azriel-gershom/WhatNxt",
        credits: [
            "Azriel Gershom Raj — Lead AI & Full-Stack Architect",
            "Karunya University — Academic & Innovation Support"
        ],
        usefulLinks: [
            { label: "GitHub Repository", url: "https://github.com/azriel-gershom/WhatNxt" },
            { label: "Live System Preview", url: "https://azriel-portfolio.vercel.app/" }
        ],
        gallery: [
            "./assets/1_1.png",
            "./assets/1_2.png",
            "./assets/1_3.png",
            "./assets/1_4.png",
            "./assets/1_5.png",
            "./assets/1_6.png"
        ]
    },

    {
        id: "02",
        title: "AgroCast AI",
        type: "Smart Mandi Price & Logistics Advisory Platform",
        category: "AI & AgriTech Logistics",
        isAcademic: true,
        client: "Aurelion Hackathon — Karunya University",
        duration: "Hackathon Build",
        date: "2026",
        tags: ["AgriTech", "Voice Advisory", "Bilingual AI", "Logistics Routing", "REST APIs", "Streamlit"],
        stack: ["Python", "FastAPI", "Streamlit", "DeepSeek V3", "Geopy", "OSRM", "Agmarknet API", "Open-Meteo API"],
        intro: "An AI-powered agricultural advisory platform built at the Aurelion Hackathon (Karunya University) to help farmers make data-driven crop market decisions.",
        description: "AgroCast AI empowers farmers with real-time market intelligence and route-aware logistics pricing. A FastAPI backend processes voice input, fetches live mandi commodity prices from the Government Agmarknet REST API alongside Open-Meteo weather forecasts, computes transport logistics costs with Geopy and OSRM, and generates bilingual crop recommendations powered by DeepSeek V3 inside a multilingual Streamlit dashboard.",
        contexte: "Built during the Aurelion Hackathon at Karunya University to bridge regional market price asymmetry and help farmers evaluate net returns across nearby mandis.",
        role: "Backend & AI Developer: Engineered the FastAPI voice-processing and data-aggregation backend, integrated Agmarknet and Open-Meteo APIs, implemented Geopy/OSRM transport cost calculation, and designed the multilingual Streamlit dashboard.",
        img: "./assets/3_1.png",
        inner1: "./assets/3_2.png",
        inner2: "./assets/3_3.png",
        link: "https://github.com/azriel-gershom/AgroCast-AI",
        credits: [
            "Azriel Gershom Raj — Backend & AI Architecture",
            "Aurelion Hackathon — Karunya University",
            "Government Agmarknet & Open-Meteo APIs"
        ],
        usefulLinks: [
            { label: "GitHub Repository", url: "https://github.com/azriel-gershom/AgroCast-AI" }
        ],
        gallery: [
            "./assets/3_1.png",
            "./assets/3_2.png",
            "./assets/3_3.png",
            "./assets/3_4.png",
            "./assets/3_5.png",
            "./assets/3_6.png"
        ]
    },

    {
        id: "03",
        title: "Personal Portfolio Website",
        type: "Interactive Web Architecture",
        category: "Frontend Engineering & UI",
        isAcademic: false,
        client: "Personal Engineering Showcase",
        duration: "Ongoing",
        date: "2026",
        tags: ["Responsive Design", "Smooth Scroll", "Interactive UI", "Git Workflow", "Certifications Showcase"],
        stack: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub / GitHub Pages"],
        intro: "A fully responsive developer portfolio showcasing engineering projects, cloud experience, and verified certifications with smooth-scroll animations.",
        description: "Designed and built a responsive personal portfolio website featuring smooth-scroll animations, interactive UI transitions, dual-mode project exploration (Slider and List archives), and structured sections for technical skills, multi-cloud internship experience, and industry certifications. Maintained through a Git-based continuous deployment workflow.",
        contexte: "Created to present engineering projects, cloud internships, and certifications in a cohesive, responsive web experience.",
        role: "Sole Architect & Designer: Built the responsive HTML5/CSS3/JavaScript interface, implemented smooth-scroll and interactive dossier navigation, and configured Git-based deployment.",
        img: "./assets/2_1.png",
        inner1: "./assets/2_2.png",
        inner2: "./assets/2_3.png",
        link: "https://azriel-portfolio.vercel.app/",
        credits: [
            "Azriel Gershom Raj — Conception, Design & Engineering"
        ],
        usefulLinks: [
            { label: "Live Portfolio", url: "https://azriel-portfolio.vercel.app/" },
            { label: "GitHub Repository", url: "https://github.com/azriel-gershom/azriel-portfolio" }
        ],
        gallery: [
            "./assets/2_1.png",
            "./assets/2_2.png",
            "./assets/2_3.png",
            "./assets/2_4.png"
        ]
    },

    {
        id: "04",
        title: "Intelligent Keep-Alive Management for Battery-Powered IoT Devices",
        type: "IoT & Power Management Systems",
        category: "IoT & Embedded Systems",
        isAcademic: true,
        client: "Academic Research & Prototyping",
        duration: "3 Months",
        date: "2025–2026",
        tags: ["IoT", "Adaptive Heartbeat", "MQTT", "Raspberry Pi", "Power Optimization"],
        stack: ["Python", "MQTT", "Raspberry Pi", "Power Management Algorithms"],
        intro: "An adaptive keep-alive algorithm for battery-powered IoT devices that dynamically tunes heartbeat intervals to extend battery longevity.",
        description: "Designed an adaptive keep-alive management algorithm in Python for Raspberry Pi IoT nodes communicating over MQTT. By continuously evaluating real-time battery level, signal strength, and device activity, the system dynamically adjusts heartbeat intervals—reducing unnecessary network transmissions during low-activity periods while preserving connectivity reliability.",
        contexte: "Developed as an IoT systems project to minimize power drain in battery-constrained remote deployments without sacrificing link availability.",
        role: "IoT Systems Developer: Designed the adaptive keep-alive algorithm, implemented MQTT heartbeat modulation in Python on Raspberry Pi, and evaluated transmission frequency across activity states.",
        img: "./assets/1_2.png",
        inner1: "./assets/1_1.png",
        inner2: "./assets/2_2.png",
        link: "https://github.com/azriel-gershom",
        credits: [
            "Azriel Gershom Raj — IoT & Power Management Designer"
        ],
        usefulLinks: [
            { label: "GitHub Profile", url: "https://github.com/azriel-gershom" }
        ],
        gallery: [
            "./assets/1_2.png",
            "./assets/1_1.png",
            "./assets/2_2.png"
        ]
    },

    {
        id: "05",
        title: "Cache Memory Analyzer with Interactive Visualization",
        type: "Computer Systems & Visualization",
        category: "Core CS & Simulation",
        isAcademic: true,
        client: "Systems Programming & Visualization Tool",
        duration: "2 Months",
        date: "2025–2026",
        tags: ["Cache Simulation", "LRU / FIFO / LFU", "Data Structures", "Desktop GUI", "Visualization"],
        stack: ["Python", "Matplotlib", "Tkinter", "Data Structures"],
        intro: "A Python desktop tool simulating cache behavior across LRU, FIFO, and LFU replacement policies with real-time graphical performance metrics.",
        description: "Built an interactive desktop analyzer using Python, Tkinter, and Matplotlib to simulate CPU cache behavior. Users can evaluate hit/miss ratios and compare LRU, FIFO, and LFU replacement policies through a real-time graphical dashboard displaying block mappings and performance metrics.",
        contexte: "Developed to make cache memory behavior, block mapping, and replacement policy trade-offs visually inspectable and interactively testable.",
        role: "Systems Developer: Implemented LRU, FIFO, and LFU cache replacement algorithms in Python using core data structures and built the real-time Tkinter and Matplotlib visualization dashboard.",
        img: "./assets/1_3.png",
        inner1: "./assets/1_4.png",
        inner2: "./assets/2_3.png",
        link: "https://github.com/azriel-gershom",
        credits: [
            "Azriel Gershom Raj — Systems & Visualization Developer"
        ],
        usefulLinks: [
            { label: "GitHub Profile", url: "https://github.com/azriel-gershom" }
        ],
        gallery: [
            "./assets/1_3.png",
            "./assets/1_4.png",
            "./assets/2_3.png"
        ]
    }
];

// ===== TOUCH DETECTION =====
const IS_TOUCH = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
if (IS_TOUCH) document.body.classList.add('is-touch');

// ===== SOUND EFFECTS & AUDIO ENGINE =====
const SFX = (() => {
    let enabled = false;
    let muted = localStorage.getItem('azr_audio_muted') === 'true';
    let thetaCtx = null;
    let thetaSource = null;
    let thetaGain = null;

    const sounds = {
        hover: new Audio('./audio/sfx/hover.mp3'),
        click: new Audio('./audio/sfx/click.mp3'),
        open: new Audio('./audio/sfx/open.mp3'),
        close: new Audio('./audio/sfx/close.mp3'),
        glitch: new Audio('./audio/sfx/glitch.mp3'),
        scan: new Audio('./audio/sfx/scan.mp3'),
    };

    // Preload audio gracefully
    Object.values(sounds).forEach(s => {
        s.preload = 'auto';
        try { s.load(); } catch (e) { }
    });

    function enable() {
        if (enabled) return;
        enabled = true;
        if (!muted) startTheta();
    }

    function toggleMute() {
        muted = !muted;
        localStorage.setItem('azr_audio_muted', muted ? 'true' : 'false');
        if (thetaGain && thetaCtx) {
            try {
                thetaGain.gain.setValueAtTime(muted ? 0 : 0.04, thetaCtx.currentTime);
            } catch (e) { }
        }
        updateAudioButtonUI();
        return muted;
    }

    function isAudioMuted() {
        return muted;
    }

    function updateAudioButtonUI() {
        const btn = document.getElementById('hudAudioToggle');
        if (!btn) return;
        const icon = btn.querySelector('.audio-icon');
        const text = btn.querySelector('.audio-text');
        if (muted) {
            btn.classList.add('muted');
            if (icon) icon.textContent = '◇';
            if (text) text.textContent = 'SFX: OFF';
        } else {
            btn.classList.remove('muted');
            if (icon) icon.textContent = '◈';
            if (text) text.textContent = 'SFX: ON';
        }
    }

    function play(name, vol = 0.3) {
        if (!enabled || muted) return;
        const s = sounds[name];
        if (!s) return;
        try {
            s.currentTime = 0;
            s.volume = vol;
            s.play().catch(() => { });
        } catch (e) { }
    }

    function hoverIn() { play('hover', 0.25); }
    function hoverOut() { }
    function click() { play('click', 0.45); }
    function openPanel() { play('open', 0.5); }
    function closePanel() { play('close', 0.5); }
    function glitch() { play('glitch', 0.4); }
    function scanBeep() { play('scan', 0.25); }
    function navTick() { play('click', 0.4); }
    function systemReady() { play('open', 0.45); }

    function startTheta() {
        if (muted) return;
        try {
            thetaCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (thetaCtx.state === 'suspended') thetaCtx.resume();

            fetch('./audio/theta.mp3')
                .then(r => {
                    if (!r.ok) throw new Error('Audio file not found');
                    return r.arrayBuffer();
                })
                .then(buf => thetaCtx.decodeAudioData(buf))
                .then(decoded => {
                    thetaSource = thetaCtx.createBufferSource();
                    thetaGain = thetaCtx.createGain();
                    thetaSource.buffer = decoded;
                    thetaSource.loop = true;
                    thetaGain.gain.setValueAtTime(0, thetaCtx.currentTime);
                    thetaSource.connect(thetaGain);
                    thetaGain.connect(thetaCtx.destination);
                    thetaSource.start(0);
                    // Gentle ambient background fade-in
                    thetaGain.gain.linearRampToValueAtTime(0.04, thetaCtx.currentTime + 3);
                })
                .catch(() => { });
        } catch (e) { }
    }

    return {
        enable,
        play,
        hoverIn,
        hoverOut,
        click,
        openPanel,
        closePanel,
        scanBeep,
        systemReady,
        navTick,
        glitch,
        toggleMute,
        isAudioMuted,
        updateAudioButtonUI
    };
})();

// Unlock audio on first user gesture
document.addEventListener('click', () => SFX.enable(), { once: true });
document.addEventListener('keydown', () => SFX.enable(), { once: true });

// ===== LENIS SMOOTH SCROLL =====
const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    smoothTouch: false
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop(); // Temporarily stop scroll while preloader runs

// ===== FAST OPTIMIZED PRELOADER WITH DIRECT SKIP =====
(function initLoader() {
    const counter = document.getElementById('loaderCounter');
    const status = document.getElementById('loaderStatus');
    const terminal = document.getElementById('loaderTerminal');
    const matrix = document.getElementById('loaderMatrix');
    const freqNum = document.getElementById('loaderFreqNum');
    const polygraphLine = document.getElementById('polygraphLine');
    const radarCoords = document.getElementById('radarCoords');
    const radarStatus = document.getElementById('radarStatus');
    const skipBtn = document.getElementById('loaderSkipBtn');

    let loaderCompleted = false;

    const logMessages = [
        'INIT_PROTOCOL: v4.2.1',
        'CONNECTING_NODE: 10.9368°N, 76.7441°E',
        'AUTH: TOKEN_VALID // AZRIEL_GERSHOM',
        'AI_SUBSYSTEMS: INITIALIZING',
        'TELEMETRY_STREAM: ONLINE',
        'SYSTEM_INTEGRITY: 100% VERIFIED',
    ];

    if (matrix) {
        for (let i = 0; i < 16; i++) {
            const cell = document.createElement('div');
            cell.className = 'matrix-cell';
            cell.textContent = Math.random().toString(16).substr(2, 4).toUpperCase();
            matrix.appendChild(cell);
        }
    }

    if (freqNum) {
        freqNum.textContent = '14.2';
    }

    if (radarCoords) {
        radarCoords.textContent = 'COIMBATORE // CSE_AI_ML';
    }

    let logIdx = 0;
    const logInterval = setInterval(() => {
        if (terminal && logIdx < logMessages.length) {
            const line = document.createElement('div');
            line.className = 'log-line';
            line.textContent = logMessages[logIdx++];
            terminal.appendChild(line);
        }
    }, 150);

    // Polygraph line drawing
    let pathD = 'M0,100';
    const svgW = window.innerWidth || 1200;
    const segCount = 40;
    const segW = svgW / segCount;
    let currentSeg = 0;

    function animatePolygraph() {
        if (currentSeg >= segCount) return;
        const y = 80 + (Math.random() * 30 - 15);
        pathD += ` L${currentSeg * segW},${y}`;
        currentSeg++;
        if (polygraphLine) polygraphLine.setAttribute('d', pathD);
        requestAnimationFrame(animatePolygraph);
    }
    animatePolygraph();

    // Fast counter (1.1s duration for snappy load)
    const duration = 1100;
    const startTime = performance.now();

    function animateCounter(now) {
        if (loaderCompleted) return;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(easedProgress * 100);

        if (counter) counter.textContent = String(currentValue).padStart(2, '0') + '%';

        if (status) {
            if (currentValue < 40) status.textContent = 'SIGNAL TRACING...';
            else if (currentValue < 80) status.textContent = 'SYNCHRONIZING AI MODELS...';
            else status.textContent = 'DOSSIER ACCESS GRANTED';
        }
        if (radarStatus) radarStatus.textContent = currentValue < 70 ? 'ENCRYPTED' : 'DECRYPTED';

        if (progress < 1) {
            requestAnimationFrame(animateCounter);
        } else {
            finishLoader();
        }
    }
    // Allow instant bypass via hash link or skip query param (e.g. from resume or direct anchor)
    if (window.location.search.includes('skip') || window.location.hash) {
        finishLoader();
        return;
    }

    requestAnimationFrame(animateCounter);

    function finishLoader() {
        if (loaderCompleted) return;
        loaderCompleted = true;
        clearInterval(logInterval);
        openCurtains();
    }

    if (skipBtn) {
        skipBtn.addEventListener('click', () => {
            SFX.click();
            finishLoader();
        });
    }

    document.addEventListener('keydown', (e) => {
        if ((e.key === 'Escape' || e.key === ' ') && !document.body.classList.contains('is-loaded')) {
            finishLoader();
        }
    });

    function openCurtains() {
        const loader = document.getElementById('loader');
        const curtainTop = document.querySelector('.curtain-top');
        const curtainBottom = document.querySelector('.curtain-bottom');

        if (curtainTop) {
            curtainTop.style.transition = 'transform 0.8s cubic-bezier(.77,0,.18,1)';
            curtainTop.style.transform = 'scaleY(0)';
        }
        if (curtainBottom) {
            curtainBottom.style.transition = 'transform 0.8s cubic-bezier(.77,0,.18,1)';
            curtainBottom.style.transform = 'scaleY(0)';
        }
        SFX.systemReady();

        setTimeout(() => {
            if (loader) {
                loader.style.transition = 'opacity 0.4s';
                loader.style.opacity = '0';
            }
            setTimeout(() => {
                if (loader) loader.style.display = 'none';
                document.body.classList.add('is-loaded');
                lenis.start();
                animateHeroIn();
                initScrollReveals();
                initNavbarSpy();
                SFX.updateAudioButtonUI();

                // If URL has a hash anchor, scroll to target section
                if (window.location.hash) {
                    try {
                        const target = document.querySelector(window.location.hash);
                        if (target) {
                            setTimeout(() => {
                                lenis.scrollTo(target, { offset: -70, immediate: true });
                            }, 300);
                        }
                    } catch (e) {
                        console.warn('Invalid hash target:', e);
                    }
                }
            }, 400);
        }, 800);
    }
})();

// ===== HERO SECTION ENTRANCE =====
function animateHeroIn() {
    const label = document.getElementById('heroLabel');
    const back = document.getElementById('heroBack');
    const front = document.getElementById('heroFront');
    const sub = document.getElementById('heroSub');
    const ctas = document.getElementById('heroCtas');
    const scanner = document.querySelector('.scanner-line');
    const floats = document.querySelectorAll('.float-item');

    if (label) {
        setTimeout(() => {
            label.style.transition = 'all 0.8s cubic-bezier(.19,1,.22,1)';
            label.style.opacity = '1';
        }, 100);
    }
    if (back) {
        setTimeout(() => {
            back.style.transition = 'all 1.2s cubic-bezier(.19,1,.22,1)';
            back.style.opacity = '1';
            back.style.filter = 'blur(0)';
            back.style.transform = 'scale(1)';
        }, 250);
    }
    if (front) {
        setTimeout(() => {
            front.style.transition = 'all 1.2s cubic-bezier(.19,1,.22,1)';
            front.style.opacity = '1';
            front.style.filter = 'blur(0)';
            front.style.transform = 'scale(1)';
        }, 400);
    }
    if (sub) {
        setTimeout(() => {
            sub.style.transition = 'all 0.9s cubic-bezier(.19,1,.22,1)';
            sub.style.opacity = '1';
            sub.style.transform = 'translateY(0)';
        }, 650);
    }
    if (ctas) {
        setTimeout(() => {
            ctas.style.transition = 'all 0.9s cubic-bezier(.19,1,.22,1)';
            ctas.style.opacity = '1';
            ctas.style.transform = 'translateY(0)';
        }, 850);
    }
    if (scanner) {
        setTimeout(() => { scanner.style.opacity = '1'; }, 900);
    }

    floats.forEach((f, i) => {
        setTimeout(() => {
            f.style.transition = 'all 1.2s cubic-bezier(.19,1,.22,1)';
            f.style.opacity = '0.85';
            f.style.transform = 'scale(1)';
        }, 900 + i * 150);
    });
}

// ===== GSAP SCROLL REVEALS =====
function initScrollReveals() {
    gsap.registerPlugin(ScrollTrigger);

    // Text reveals
    document.querySelectorAll('.reveal-text').forEach(el => {
        gsap.fromTo(el,
            { opacity: 0, y: 30 },
            {
                opacity: 1, y: 0,
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    // Line reveals
    document.querySelectorAll('.reveal-line').forEach(el => {
        gsap.fromTo(el,
            { scaleX: 0 },
            {
                scaleX: 1,
                duration: 1,
                ease: 'power3.inOut',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    // Contact terminal entrance
    const contactTerminalEl = document.querySelector('.contact-terminal');
    if (contactTerminalEl) {
        gsap.fromTo(contactTerminalEl,
            { opacity: 0, y: 50, scale: 0.96 },
            {
                opacity: 1, y: 0, scale: 1,
                duration: 1.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: contactTerminalEl,
                    start: 'top 82%',
                    toggleActions: 'play none none none'
                }
            }
        );
    }

    // Profiler modules in About
    gsap.utils.toArray('.profiler-module').forEach((mod, i) => {
        gsap.fromTo(mod,
            { opacity: 0, y: 40, scale: 0.98 },
            {
                opacity: 1, y: 0, scale: 1,
                duration: 0.9,
                delay: i * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: mod,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    // Tech chips pop-in
    gsap.utils.toArray('.chips-grid').forEach(grid => {
        const chips = grid.querySelectorAll('.tech-chip');
        if (chips.length === 0) return;
        gsap.fromTo(chips,
            { opacity: 0, scale: 0.85, y: 8 },
            {
                opacity: 1, scale: 1, y: 0,
                duration: 0.45,
                stagger: 0.03,
                ease: 'back.out(1.4)',
                scrollTrigger: {
                    trigger: grid,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    // Background marquee scrub
    const bgMarquee = document.querySelector('.bg-marquee');
    if (bgMarquee) {
        gsap.to(bgMarquee, {
            x: 180,
            ease: 'none',
            scrollTrigger: {
                trigger: '.contact-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    }
}

// ===== HUD TIME TELEMETRY =====
(function initHudTime() {
    const hudTime = document.getElementById('hudTime');
    if (!hudTime) return;
    function updateTime() {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        const ms = String(Math.floor(now.getMilliseconds() / 10)).padStart(2, '0');
        hudTime.textContent = `${hh}:${mm}:${ss}:${ms}`;
    }
    setInterval(updateTime, 50);
})();

// ===== CUSTOM CURSOR RETICLE =====
(function initCursor() {
    if (IS_TOUCH) return;

    const cursorMain = document.getElementById('cursorMain');
    const cursorData = document.getElementById('cursorData');
    const cursorTextVal = cursorData?.querySelector('.cursor-text-val');
    let mouseX = 0, mouseY = 0, cx = 0, cy = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cx += (mouseX - cx) * 0.45;
        cy += (mouseY - cy) * 0.45;
        if (cursorMain) {
            cursorMain.style.left = cx + 'px';
            cursorMain.style.top = cy + 'px';
        }
        if (cursorData) {
            cursorData.style.left = cx + 'px';
            cursorData.style.top = cy + 'px';
        }
        if (cursorTextVal) {
            cursorTextVal.textContent = `X: ${Math.round(mouseX)} Y: ${Math.round(mouseY)}`;
        }
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverTargets = 'a, button, .project-strip, .project-list-item, .contact-btn, .status-wrapper, .tech-chip, .img-display, .close-btn, .slider-arrow, .nav-btn, .lightbox-close, .lightbox-nav-btn, .icta-btn, .view-mode-btn, .hud-audio-btn, .hero-btn';

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverTargets)) {
            document.body.classList.add('is-hovering');
            SFX.hoverIn();
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(hoverTargets)) {
            document.body.classList.remove('is-hovering');
            SFX.hoverOut();
        }
    });
})();

// ===== SPOTLIGHT MASK =====
(function initSpotlight() {
    if (IS_TOUCH) return;
    const mask = document.getElementById('spotlightMask');
    if (!mask) return;

    document.addEventListener('mousemove', (e) => {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        const rect = hero.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mask.style.setProperty('--x', x + '%');
        mask.style.setProperty('--y', y + '%');
    });
})();

// ===== SLIDER LOGIC (5 DISTINCT PROJECTS) =====
(function initSlider() {
    const track = document.getElementById('sliderTrack');
    const container = document.getElementById('sliderContainer');
    if (!track || !container) return;

    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;
    let velocity = 0;
    let lastX = 0;
    let lastTime = 0;
    let animId = null;
    let currentOffset = 0;

    const strips = track.querySelectorAll('.project-strip');
    const STRIP_COUNT = 5; // 5 genuine projects per set

    function getStripWidth() {
        return strips[0] ? strips[0].offsetWidth : 260;
    }

    function getOneSetWidth() {
        return getStripWidth() * STRIP_COUNT;
    }

    function initPosition() {
        currentOffset = -getOneSetWidth();
        track.style.transform = `translateX(${currentOffset}px)`;
    }

    function checkLoop() {
        const oneSet = getOneSetWidth();
        if (currentOffset > 0) {
            currentOffset -= oneSet;
        } else if (currentOffset < -oneSet * 2) {
            currentOffset += oneSet;
        }
    }

    function onPointerDown(e) {
        isDragging = true;
        document.body.classList.add('is-slider-dragging');
        startX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        scrollLeft = currentOffset;
        lastX = startX;
        lastTime = performance.now();
        velocity = 0;
        if (animId) cancelAnimationFrame(animId);
        track.style.transition = 'none';
    }

    function onPointerMove(e) {
        if (!isDragging) return;
        const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const dx = x - startX;
        const now = performance.now();
        const dt = now - lastTime;
        if (dt > 0) velocity = (x - lastX) / dt;
        lastX = x;
        lastTime = now;
        currentOffset = scrollLeft + dx;
        checkLoop();
        track.style.transform = `translateX(${currentOffset}px)`;
    }

    function onPointerUp() {
        if (!isDragging) return;
        isDragging = false;
        document.body.classList.remove('is-slider-dragging');

        function momentum() {
            velocity *= 0.95;
            if (Math.abs(velocity) < 0.01) return;
            currentOffset += velocity * 16;
            checkLoop();
            track.style.transform = `translateX(${currentOffset}px)`;
            animId = requestAnimationFrame(momentum);
        }
        momentum();
    }

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    container.addEventListener('touchstart', onPointerDown, { passive: true });
    container.addEventListener('touchmove', onPointerMove, { passive: true });
    container.addEventListener('touchend', onPointerUp);

    document.getElementById('sliderPrev')?.addEventListener('click', () => {
        SFX.navTick();
        const stripW = getStripWidth();
        currentOffset += stripW;
        checkLoop();
        track.style.transition = 'transform 0.5s cubic-bezier(.19,1,.22,1)';
        track.style.transform = `translateX(${currentOffset}px)`;
        setTimeout(() => { track.style.transition = 'none'; }, 500);
    });

    document.getElementById('sliderNext')?.addEventListener('click', () => {
        SFX.navTick();
        const stripW = getStripWidth();
        currentOffset -= stripW;
        checkLoop();
        track.style.transition = 'transform 0.5s cubic-bezier(.19,1,.22,1)';
        track.style.transform = `translateX(${currentOffset}px)`;
        setTimeout(() => { track.style.transition = 'none'; }, 500);
    });

    window.addEventListener('load', initPosition);
    window.addEventListener('resize', initPosition);
})();

// ===== VIEW MODE TOGGLE (SLIDER / LIST) =====
(function initViewToggle() {
    const sliderBtn = document.getElementById('viewSlider');
    const listBtn = document.getElementById('viewList');
    const sliderContainer = document.getElementById('sliderContainer');
    const listContainer = document.getElementById('projectsList');
    const sliderControls = document.querySelector('.slider-controls');

    if (!sliderBtn || !listBtn) return;

    sliderBtn.addEventListener('click', () => {
        SFX.click();
        sliderBtn.classList.add('active');
        listBtn.classList.remove('active');
        sliderBtn.setAttribute('aria-selected', 'true');
        listBtn.setAttribute('aria-selected', 'false');
        if (sliderContainer) sliderContainer.classList.remove('view-hidden');
        if (listContainer) listContainer.classList.add('view-hidden');
        if (sliderControls) sliderControls.style.display = '';
    });

    listBtn.addEventListener('click', () => {
        SFX.click();
        listBtn.classList.add('active');
        sliderBtn.classList.remove('active');
        listBtn.setAttribute('aria-selected', 'true');
        sliderBtn.setAttribute('aria-selected', 'false');
        if (listContainer) listContainer.classList.remove('view-hidden');
        if (sliderContainer) sliderContainer.classList.add('view-hidden');
        if (sliderControls) sliderControls.style.display = 'none';
    });
})();

// ===== PROJECT VIEWER DOSSIER MODAL =====
(function initProjectViewer() {
    const viewer = document.getElementById('projectViewer');
    const closeBtn = document.getElementById('closeViewer');
    const controlsHeader = document.querySelector('.controls-header');
    const navBtns = document.querySelectorAll('.nav-btn');

    if (!viewer) return;

    let currentProjectIdx = 0;
    let _overlayWheelHandler = null;

    function openProject(idx) {
        SFX.openPanel();
        const p = PROJECTS[idx];
        if (!p) return;
        currentProjectIdx = idx;

        const viewerBg = viewer.querySelector('.viewer-bg');
        if (viewerBg) viewerBg.src = p.img;

        const overlayId = viewer.querySelector('.overlay-id');
        if (overlayId) overlayId.textContent = `EVIDENCE FILE #${p.id}`;

        const overlayType = viewer.querySelector('.overlay-type');
        if (overlayType) overlayType.textContent = p.type;

        const overlayDate = viewer.querySelector('.overlay-date');
        if (overlayDate) overlayDate.textContent = p.date;

        const overlayCadre = viewer.querySelector('.overlay-cadre');
        if (overlayCadre) overlayCadre.textContent = p.category;

        const overlayClient = viewer.querySelector('.overlay-ecole-client');
        if (overlayClient) overlayClient.textContent = p.client;

        const labelEcole = viewer.querySelector('.label-ecole-client');
        if (labelEcole) labelEcole.textContent = p.isAcademic ? 'INSTITUTION' : 'CONTEXT';

        const overlayDuree = viewer.querySelector('.overlay-duree');
        if (overlayDuree) overlayDuree.textContent = p.duration;

        const overlayDesc = viewer.querySelector('.overlay-desc');
        if (overlayDesc) overlayDesc.textContent = p.description;

        const overlayContext = viewer.querySelector('.overlay-context');
        if (overlayContext) overlayContext.textContent = p.contexte;

        const overlayRole = viewer.querySelector('.overlay-role');
        if (overlayRole) overlayRole.textContent = p.role;

        const overlayImg1 = viewer.querySelector('.overlay-img-1');
        if (overlayImg1) {
            overlayImg1.src = p.inner1;
            overlayImg1.alt = `${p.title} Architecture Preview`;
        }

        const overlayImg2 = viewer.querySelector('.overlay-img-2');
        if (overlayImg2) {
            overlayImg2.src = p.inner2;
            overlayImg2.alt = `${p.title} System Telemetry`;
        }

        // Stacks
        const stackContainer = viewer.querySelector('.overlay-stack');
        if (stackContainer) {
            stackContainer.innerHTML = '';
            (p.stack || []).forEach(s => {
                const chip = document.createElement('div');
                chip.className = 'tech-chip';
                chip.textContent = s;
                stackContainer.appendChild(chip);
            });
        }

        // Tags
        const tagsContainer = viewer.querySelector('.overlay-tags');
        if (tagsContainer) {
            tagsContainer.innerHTML = '';
            (p.tags || []).forEach(t => {
                const chip = document.createElement('div');
                chip.className = 'tech-chip text-accent';
                chip.textContent = t;
                tagsContainer.appendChild(chip);
            });
        }

        // Credits list
        const creditsList = viewer.querySelector('.overlay-credits-list');
        if (creditsList) {
            creditsList.innerHTML = '';
            (p.credits || []).forEach(c => {
                const li = document.createElement('li');
                li.textContent = c;
                creditsList.appendChild(li);
            });
        }

        // Useful links
        const usefulLinks = viewer.querySelector('.overlay-useful-links');
        if (usefulLinks) {
            usefulLinks.innerHTML = '';
            (p.usefulLinks || []).forEach(l => {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = l.url;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.innerHTML = `<span class="text-accent">[▷]</span> ${l.label} <span class="link-arrow">↗</span>`;
                li.appendChild(a);
                usefulLinks.appendChild(li);
            });
        }

        // Gallery
        const evidenceGrid = viewer.querySelector('.evidence-grid');
        if (evidenceGrid) {
            evidenceGrid.innerHTML = '';
            (p.gallery || []).forEach(src => {
                const img = document.createElement('img');
                img.src = src;
                img.alt = `Evidence Dossier Archive - ${p.title}`;
                img.loading = 'lazy';
                img.className = 'expandable-img';
                evidenceGrid.appendChild(img);
            });
        }

        // Project Primary Link
        const overlayLink = viewer.querySelector('.overlay-link');
        if (overlayLink) {
            overlayLink.href = p.link;
            overlayLink.textContent = p.link.includes('github') ? 'VIEW GITHUB REPOSITORY' : 'LAUNCH LIVE DEMO';
            overlayLink.style.display = p.link ? '' : 'none';
        }

        const detailsOverlay = viewer.querySelector('.project-details-overlay');
        if (detailsOverlay) {
            detailsOverlay.style.overflowY = 'auto';
            detailsOverlay.scrollTop = 0;
        }

        viewer.style.display = 'block';
        viewer.style.position = 'fixed';
        viewer.style.inset = '0';
        viewer.style.zIndex = '100';
        document.body.classList.add('project-open');
        lenis.stop();

        if (_overlayWheelHandler) {
            document.removeEventListener('wheel', _overlayWheelHandler, { capture: true });
        }
        _overlayWheelHandler = (e) => {
            const overlay = viewer.querySelector('.project-details-overlay');
            if (!overlay) return;
            const inside = overlay === e.target || overlay.contains(e.target);
            if (!inside) return;
            e.stopImmediatePropagation();
            e.preventDefault();
            overlay.scrollTop += e.deltaY;
        };
        document.addEventListener('wheel', _overlayWheelHandler, { capture: true, passive: false });

        const animItems = viewer.querySelectorAll('.anim-item');
        animItems.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(16px)';
        });

        requestAnimationFrame(() => {
            viewer.style.transition = 'opacity 0.4s';
            viewer.style.opacity = '1';
            if (controlsHeader) {
                controlsHeader.style.transition = 'opacity 0.3s 0.2s';
                controlsHeader.style.opacity = '1';
            }
            navBtns.forEach(btn => {
                btn.style.transition = 'opacity 0.3s 0.2s';
                btn.style.opacity = '1';
            });

            setTimeout(() => {
                animItems.forEach((el, i) => {
                    setTimeout(() => {
                        el.style.transition = 'opacity 0.5s cubic-bezier(.19,1,.22,1), transform 0.5s cubic-bezier(.19,1,.22,1)';
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }, i * 80);
                });
            }, 150);
        });
    }

    function closeProject() {
        SFX.closePanel();
        viewer.style.opacity = '0';
        if (controlsHeader) controlsHeader.style.opacity = '0';
        navBtns.forEach(btn => { btn.style.opacity = '0'; });

        if (_overlayWheelHandler) {
            document.removeEventListener('wheel', _overlayWheelHandler, { capture: true });
            _overlayWheelHandler = null;
        }

        setTimeout(() => {
            viewer.style.display = 'none';
            document.body.classList.remove('project-open');
            lenis.start();
        }, 400);
    }

    document.addEventListener('click', (e) => {
        const strip = e.target.closest('.project-strip');
        const listItem = e.target.closest('.project-list-item');
        const target = strip || listItem;
        if (!target) return;
        if (document.body.classList.contains('is-slider-dragging')) return;

        const idx = parseInt(target.dataset.project);
        if (!isNaN(idx)) openProject(idx);
    });

    if (closeBtn) closeBtn.addEventListener('click', closeProject);

    document.querySelector('.prev-btn')?.addEventListener('click', () => {
        SFX.navTick();
        currentProjectIdx = (currentProjectIdx - 1 + PROJECTS.length) % PROJECTS.length;
        openProject(currentProjectIdx);
    });
    document.querySelector('.next-btn')?.addEventListener('click', () => {
        SFX.navTick();
        currentProjectIdx = (currentProjectIdx + 1) % PROJECTS.length;
        openProject(currentProjectIdx);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.body.classList.contains('project-open')) {
            closeProject();
        }
        if (document.body.classList.contains('project-open')) {
            if (e.key === 'ArrowLeft') {
                currentProjectIdx = (currentProjectIdx - 1 + PROJECTS.length) % PROJECTS.length;
                openProject(currentProjectIdx);
            } else if (e.key === 'ArrowRight') {
                currentProjectIdx = (currentProjectIdx + 1) % PROJECTS.length;
                openProject(currentProjectIdx);
            }
        }
    });

    viewer.addEventListener('click', (e) => {
        const img = e.target.closest('.expandable-img');
        if (img && img.src && !img.src.includes('data:image/gif')) {
            openLightbox(img.src);
        }
    });
})();

// ===== LIGHTBOX OVERLAY =====
function openLightbox(src) {
    const overlay = document.querySelector('.lightbox-overlay');
    const content = overlay?.querySelector('.lightbox-content');
    if (!overlay || !content) return;

    content.innerHTML = `<img src="${src}" class="lightbox-img" alt="Evidence Dossier Magnification">`;
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'auto';
    SFX.openPanel();
}

function closeLightbox() {
    const overlay = document.querySelector('.lightbox-overlay');
    if (!overlay) return;
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    SFX.closePanel();
}

document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
document.querySelector('.lightbox-overlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLightbox();
});

// ===== PROCEDURAL SVG THREAD LINE =====
(function initThread() {
    gsap.registerPlugin(ScrollTrigger);

    function drawThread(animate) {
        const line = document.getElementById('redLine');
        const startPin = document.getElementById('startPin');
        const endPin = document.getElementById('endPin');
        const heroPinAnchor = document.getElementById('heroPinAnchor');
        if (!line || !startPin || !endPin || !heroPinAnchor) return;

        const W = window.innerWidth;
        const pageH = document.body.scrollHeight;
        const viewH = window.innerHeight;

        const container = document.querySelector('.thread-container');
        const svg = document.getElementById('threadSvg');
        if (container) container.style.height = pageH + 'px';
        if (svg) svg.style.height = pageH + 'px';

        const heroRect = heroPinAnchor.getBoundingClientRect();
        const startX = heroRect.left + heroRect.width / 2;
        const startY = heroRect.top + window.scrollY + heroRect.height / 2;

        const endY = pageH - 0.75 * viewH;
        const endX = 0.5 * W;

        startPin.setAttribute('cx', String(startX));
        startPin.setAttribute('cy', String(startY));
        endPin.setAttribute('cx', String(endX));
        endPin.setAttribute('cy', String(endY));

        const d = `M ${startX},${startY} C ${startX - 180},${startY + 450} ${0.12 * W},${0.32 * pageH} ${0.5 * W},${0.5 * pageH} S ${0.88 * W},${0.75 * pageH} ${endX},${endY}`;
        line.setAttribute('d', d);

        const totalLength = line.getTotalLength();
        line.style.strokeDasharray = totalLength;
        line.style.strokeDashoffset = totalLength;

        if (animate) {
            gsap.set(startPin, { attr: { r: 0 }, opacity: 0 });
            gsap.to(startPin, {
                attr: { r: 6 },
                opacity: 0.9,
                duration: 0.6,
                ease: 'back.out(2)',
                delay: 0.4
            });

            gsap.to(line, {
                strokeDashoffset: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: 'body',
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1
                }
            });
        }

        gsap.set(endPin, { opacity: 0 });
        gsap.to(endPin, {
            opacity: 0.9,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.contact-section',
                start: 'top 70%'
            }
        });
    }

    setTimeout(() => drawThread(true), 1500);

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            ScrollTrigger.getAll().forEach(st => st.kill());
            drawThread(true);
        }, 200);
    });
})();

// ===== FLOATING HUD NAVBAR & SCROLL SPY =====
function initNavbarSpy() {
    const navLinks = document.querySelectorAll('.hud-nav-link');
    const audioToggle = document.getElementById('hudAudioToggle');
    const mobileToggle = document.getElementById('mobileNavToggle');
    const hudNav = document.getElementById('hudNav');

    // Audio SFX Toggle
    if (audioToggle) {
        audioToggle.addEventListener('click', (e) => {
            e.preventDefault();
            SFX.toggleMute();
            SFX.click();
        });
    }

    // Mobile Hamburger Toggle
    if (mobileToggle && hudNav) {
        mobileToggle.addEventListener('click', () => {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', !isExpanded);
            hudNav.classList.toggle('mobile-open');
            SFX.click();
        });

        // Close on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hudNav.classList.remove('mobile-open');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Smooth scroll for nav links via Lenis
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                SFX.navTick();
                lenis.scrollTo(targetEl, { offset: -60, duration: 1.2 });
            }
        });
    });

    // Active Section Spy (robust viewport-relative)
    const sections = ['hero', 'projects', 'about', 'skills', 'contact'];
    function updateActiveSection() {
        let currentSection = 'hero';
        const viewportPivot = window.innerHeight * 0.35;

        for (const id of sections) {
            const el = document.getElementById(id);
            if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top <= viewportPivot && rect.bottom > 0) {
                    currentSection = id;
                }
            }
        }

        navLinks.forEach(link => {
            const sectionTarget = link.getAttribute('data-section');
            if (sectionTarget === currentSection) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    lenis.on('scroll', updateActiveSection);
    updateActiveSection();
}

// ===== PARALLAX FLOATING ITEMS IN HERO =====
(function initParallax() {
    if (IS_TOUCH) return;
    const floats = document.querySelectorAll('.float-item');
    if (floats.length === 0) return;

    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        floats.forEach((f, i) => {
            const speed = 8 + i * 6;
            const rotX = y * 2.5;
            const rotY = -x * 2.5;
            f.style.transform = `translate(${x * speed}px, ${y * speed}px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        });
    });
})();

// ===== STATUS WRAPPER CLICK TO CONTACT =====
(function initStatusWrapperClick() {
    const statusWrapper = document.querySelector('.status-wrapper');
    if (!statusWrapper) return;
    statusWrapper.style.cursor = 'pointer';
    statusWrapper.addEventListener('click', () => {
        SFX.scanBeep();
        const contactSection = document.getElementById('contact');
        if (contactSection) lenis.scrollTo(contactSection, { offset: -40, duration: 1.2 });
    });
})();

// ===== HUD CAMERA CLICK EASTER EGG =====
(function initHudCamClick() {
    const camTrigger = document.querySelector('.hud-tl');
    if (!camTrigger) return;
    camTrigger.style.pointerEvents = 'auto';
    let camNum = 4;
    camTrigger.addEventListener('click', () => {
        SFX.click();
        camNum = (camNum % 9) + 1;
        const span = camTrigger.querySelector('span');
        if (span) span.textContent = `CAM_0${camNum} [REC]`;
    });
})();
