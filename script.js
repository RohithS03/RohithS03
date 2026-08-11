/* ==========================================================================
   ROHITH S - PORTFOLIO INTERACTIVE JAVASCRIPT
   Canvas Interactive Particles, Mouse Parallax, Live Search & Filter (30 Repos)
   ========================================================================== */

// All 30 GitHub Projects Dataset
const PROJECTS = [
    {
        id: "dhrishti-shravya",
        title: "DhrishtiShravya : Vision & Sound",
        category: "ai",
        categoryLabel: "Capstone AI",
        snippet: "Multimodal AI-Powered Assistive Navigation & Spatial Audio Platform for Visually & Hearing Impaired.",
        description: "Assitive artificial intelligence suite using spatial computer vision, Tesseract OCR text-to-speech, and Dlib Eye Aspect Ratio (EAR) drowsiness monitoring. Presented at AICDMD-2025 international conference.",
        stack: ["Python", "OpenCV", "dlib", "MediaPipe", "Tesseract OCR", "Pyttsx3"],
        highlights: [
            "Spatial object hazard detection with low-latency OpenCV frame processing.",
            "Tesseract OCR text extraction from signs and printed documents to voice feedback.",
            "Eye Aspect Ratio (EAR) fatigue monitoring engine via Dlib landmarks.",
            "AICDMD-2025 Paper Presentation Certified."
        ],
        github: "https://github.com/RohithS03/dhrishti-shravya"
    },
    {
        id: "placement-management-system",
        title: "Placement Management System",
        category: "web",
        categoryLabel: "Enterprise Web",
        snippet: "End-to-end campus recruitment and student placement portal with multi-module profiles.",
        description: "Full-stack PHP and MySQL platform featuring 4 portal modules (Student, Placement Officer, HOD, Principal), normalized database schema, placement analytics, and student profile tracking.",
        stack: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
        highlights: [
            "Normalized relational MySQL schema for 1,000+ student application records.",
            "Role-based authentication across 4 institutional profile portals.",
            "Automated placement eligibility verification and company drive notifications."
        ],
        github: "https://github.com/RohithS03/placement-management-system"
    },
    {
        id: "enterprisehub",
        title: "EnterpriseHub Operations Suite",
        category: "web",
        categoryLabel: "Enterprise Web",
        snippet: "Full-stack enterprise operations & database management suite with React and Python REST API.",
        description: "Modern enterprise operations platform with React frontend, normalized SQL database schemas, Python REST API backend, asset tracking, and role-based access control.",
        stack: ["React", "Python API", "SQL", "HTML/CSS", "REST"],
        highlights: [
            "Modular React dashboard for asset and user role administration.",
            "Flask RESTful microservice handling database CRUD workflows.",
            "Transactional SQL database architecture with integrity constraints."
        ],
        github: "https://github.com/RohithS03/enterprisehub"
    },
    {
        id: "temperature-monitoring-system",
        title: "Temperature Monitoring System",
        category: "iot",
        categoryLabel: "Embedded IoT",
        snippet: "3-Tier IoT environmental telemetry system from ESP32 edge sensors to .NET API and React.",
        description: "Real-time telemetry monitoring system engineered during L&T TS internship. Features ESP32 hardware sensors, .NET Web API microservices, DynamoDB storage, and ReactJS analytics UI.",
        stack: ["C# .NET", "React", "TypeScript", "ESP32", "AWS IoT", "DynamoDB"],
        highlights: [
            "Encrypted device communication with AWS IoT Core via MQTT protocol.",
            "Live streaming telemetry charts with custom threshold alert triggers.",
            ".NET Web API REST microservice integrated with DynamoDB database."
        ],
        github: "https://github.com/RohithS03/temperature-monitoring-system"
    },
    {
        id: "walmart-visitor-analytics",
        title: "Walmart Visitor Analytics Platform",
        category: "web",
        categoryLabel: "Enterprise Web",
        snippet: "Retail customer footfall analytics platform with Flask API, normalized SQL, and Chart.js.",
        description: "Full-stack analytics platform capturing, classifying, and visualizing in-store visitor demographics to optimize inventory allocation and footfall marketing strategy.",
        stack: ["Python", "Flask", "MySQL", "Chart.js", "Tailwind CSS"],
        highlights: [
            "Normalized relational MySQL database for high-concurrency interaction logs.",
            "Interactive Chart.js demographic segmentation and footfall trend charts.",
            "REST API backend delivering real-time executive analytics."
        ],
        github: "https://github.com/RohithS03/walmart-visitor-analytics"
    },
    {
        id: "diabetes-prediction-svm",
        title: "Diabetes Prediction via Support Vector Machines",
        category: "ai",
        categoryLabel: "Machine Learning",
        snippet: "Medical diagnostics machine learning pipeline using Support Vector Machines (SVM).",
        description: "ML risk assessment pipeline developed at Dotch Endeavours using the PIMA Indians Diabetes Dataset (768 patient records). Implements feature scaling, k-fold cross validation, and false-positive reduction.",
        stack: ["Python", "Scikit-learn", "SVM", "Pandas", "NumPy", "Jupyter"],
        highlights: [
            "Feature scaling and normalization to optimize SVM hyperplanes.",
            "K-fold cross-validation eliminating model overfitting.",
            "Evaluated using Precision, Recall, Accuracy, and F1-Score metrics."
        ],
        github: "https://github.com/RohithS03/diabetes-prediction-svm"
    },
    {
        id: "emotion-music-recommender",
        title: "Emotion-Based Music Recommender",
        category: "ai",
        categoryLabel: "Machine Learning",
        snippet: "Facial emotion recognition CNN integrated with automated music playlist recommendations.",
        description: "Deep learning computer vision app using Keras Convolutional Neural Networks to classify facial emotions in real-time and recommend matching audio tracks from a curated dataset.",
        stack: ["Python", "Keras", "OpenCV", "CNN", "Pandas"],
        highlights: [
            "Custom CNN architecture trained on facial emotion classification.",
            "OpenCV Haarcascade real-time webcam frame face tracking.",
            "Automated audio track mapping based on detected emotion confidence."
        ],
        github: "https://github.com/RohithS03/emotion-music-recommender"
    },
    {
        id: "bio-echolocation-intelligence",
        title: "Bio-Echolocation Intelligence",
        category: "iot",
        categoryLabel: "Embedded IoT",
        snippet: "Biomimetic acoustic echo ranging and signal processing platform.",
        description: "Signal processing engine modeling biological echolocation for obstacle ranging and spatial mapping, integrated with Python Flask and React visualizer.",
        stack: ["Python", "Signal Processing", "React", "SQL"],
        highlights: [
            "Acoustic impulse reflection time-of-flight distance calculation.",
            "Real-time visual radar oscilloscope rendered in React.",
            "Synthetic audio wave generation and digital filter algorithms."
        ],
        github: "https://github.com/RohithS03/bio-echolocation-intelligence"
    },
    {
        id: "aquatic-debris-robot-platform",
        title: "Aquatic Debris Cleaning Robot",
        category: "iot",
        categoryLabel: "Embedded IoT",
        snippet: "Autonomous water surface cleaning robot telemetry and control platform.",
        description: "Robotics management dashboard for autonomous water debris collection vessels with motor control protocols, battery telemetry, and React status UI.",
        stack: ["Python", "Robotics", "React", "C++", "SQL"],
        highlights: [
            "Serial payload telemetry parsing from hardware motor drivers.",
            "Real-time battery level, trash payload weight, and GPS route status.",
            "Emergency remote override protocols and sensor fault logging."
        ],
        github: "https://github.com/RohithS03/aquatic-debris-robot-platform"
    },
    {
        id: "embedded-ai-for-iot",
        title: "Embedded AI for IoT",
        category: "iot",
        categoryLabel: "Embedded IoT",
        snippet: "Edge machine learning audio & sensor classification on microcontrollers.",
        description: "C++ Arduino firmware suite running edge AI classification directly on resource-constrained microcontrollers for ambient sound and motion anomaly detection.",
        stack: ["C++", "Arduino IDE", "Edge ML", "Python", "Sensors"],
        highlights: [
            "Quantized neural network model deployment on microcontrollers.",
            "Low-power sensor sampling and real-time inference loop.",
            "Hardware test harnesses for MEMS microphones and accelerometers."
        ],
        github: "https://github.com/RohithS03/embedded-ai-for-iot"
    },
    {
        id: "voice-guided-ir-thermometer",
        title: "Voice-Guided IR Thermometer",
        category: "iot",
        categoryLabel: "Embedded IoT",
        snippet: "Non-contact infrared temperature measurement device with audio guidance.",
        description: "Biomedical Arduino firmware integrating MLX90614 non-contact infrared sensor with audio synthesizer for spoken temperature readings.",
        stack: ["Arduino C++", "Biomedical", "Hardware", "Sensors"],
        highlights: [
            "I2C bus communication with MLX90614 infrared temperature sensor.",
            "Real-time audio speech synthesis for accessibility.",
            "High-precision ambient compensation and fever threshold alerts."
        ],
        github: "https://github.com/RohithS03/voice-guided-ir-thermometer"
    },
    {
        id: "intelligent-traffic-management",
        title: "Intelligent Traffic Management",
        category: "ai",
        categoryLabel: "Machine Learning",
        snippet: "Computer vision traffic density monitoring and signal timing optimizer.",
        description: "Smart city traffic management platform using OpenCV vehicle detection to dynamically adjust intersection signal timers based on live lane density.",
        stack: ["Python", "OpenCV", "React", "SQL"],
        highlights: [
            "Contour vehicle count algorithm on multi-lane camera feeds.",
            "Adaptive traffic signal timing calculation reducing queue delays.",
            "React analytical dashboard displaying live traffic density metrics."
        ],
        github: "https://github.com/RohithS03/intelligent-traffic-management"
    },
    {
        id: "process-scheduler-analyzer",
        title: "Process Scheduler Analyzer",
        category: "systems",
        categoryLabel: "Systems & C",
        snippet: "Operating Systems CPU scheduling algorithms performance benchmarking engine.",
        description: "Modular C system implementing FCFS, SJF, Priority, and Round Robin scheduling algorithms with turnaround time, waiting time, and CPU utilization benchmarks.",
        stack: ["C", "Operating Systems", "POSIX", "Makefile"],
        highlights: [
            "Full implementation of FCFS, Shortest Job First, Priority, & Round Robin.",
            "Comparative turnaround time and process waiting time analytical engine.",
            "Clean modular C architecture with custom process queues."
        ],
        github: "https://github.com/RohithS03/process-scheduler-analyzer"
    },
    {
        id: "retail-inventory-manager",
        title: "Retail Inventory Manager",
        category: "systems",
        categoryLabel: "Systems & C",
        snippet: "High-performance stock management engine in C with binary file storage.",
        description: "CLI and binary file inventory control system featuring sales transaction tracking, low-stock threshold triggers, and structured record indexing.",
        stack: ["C", "Systems Programming", "File I/O"],
        highlights: [
            "Binary file I/O record persistence with random-access file pointers.",
            "Stock valuation, sales reporting, and item reorder analytics.",
            "Memory-safe struct handling and defensive error checking."
        ],
        github: "https://github.com/RohithS03/retail-inventory-manager"
    },
    {
        id: "discrete-math-engine",
        title: "Discrete Math & Graph Solver Engine",
        category: "systems",
        categoryLabel: "Systems & Algorithms",
        snippet: "Graph theory, symbolic logic, and discrete mathematics computational studio.",
        description: "Computational math engine evaluating graph traversal algorithms (BFS, DFS, Dijkstra), truth tables, set operations, and recurrence relations.",
        stack: ["Python", "React", "Graph Theory"],
        highlights: [
            "Graph adjacency matrix traversal and shortest path computation.",
            "Symbolic truth table and Boolean logic evaluator.",
            "Interactive React graph visualizer node rendering."
        ],
        github: "https://github.com/RohithS03/discrete-math-engine"
    },
    {
        id: "game-algorithms-playground",
        title: "Game Algorithms & Pathfinding Lab",
        category: "systems",
        categoryLabel: "Systems & Algorithms",
        snippet: "Interactive Minimax decision search and A* pathfinding algorithm lab.",
        description: "Algorithms playground featuring Minimax with Alpha-Beta pruning, A* grid pathfinding, Dijkstra, and game theory decision trees.",
        stack: ["Python", "React", "Algorithms"],
        highlights: [
            "Minimax search algorithm with Alpha-Beta pruning for zero-sum games.",
            "A* heuristic pathfinding algorithm with customizable grid obstacles.",
            "Step-by-step state traversal visualizer."
        ],
        github: "https://github.com/RohithS03/game-algorithms-playground"
    },
    {
        id: "numerical-cholesky-studio",
        title: "Numerical Cholesky Factorization Studio",
        category: "systems",
        categoryLabel: "Systems & Math",
        snippet: "Positive-definite matrix decomposition (A = L L^T) linear algebra studio.",
        description: "Java mathematical engine performing Cholesky matrix decomposition, positive-definiteness testing, and linear equation system solving.",
        stack: ["Java", "JavaScript", "HTML/CSS"],
        highlights: [
            "Cholesky lower triangular matrix decomposition algorithm.",
            "Positive-definite matrix condition verification.",
            "Interactive web frontend for matrix input and step-by-step factorization."
        ],
        github: "https://github.com/RohithS03/numerical-cholesky-studio"
    },
    {
        id: "matlab-engineering-studio",
        title: "MATLAB Control Systems Studio",
        category: "systems",
        categoryLabel: "Systems & Simulation",
        snippet: "Linear control systems & numerical engineering simulation workspace.",
        description: "Collection of MATLAB scripts and Python Flask web visualizers for feedback control loop stability, Bode plots, step responses, and transfer functions.",
        stack: ["MATLAB", "Python", "Flask", "HTML"],
        highlights: [
            "Transfer function step response and frequency domain simulation.",
            "State-space matrix transformation scripts.",
            "Python Flask bridge converting MATLAB plots into interactive charts."
        ],
        github: "https://github.com/RohithS03/matlab-engineering-studio"
    },
    {
        id: "enterprise-cicd-platform",
        title: "Enterprise CI/CD Automation Platform",
        category: "web",
        categoryLabel: "Enterprise Web",
        snippet: "DevOps automation pipeline dashboard for build, test, and container release.",
        description: "DevOps pipeline management interface featuring build logs monitoring, automated test status, Docker container registry telemetry, and deployment metrics.",
        stack: ["React", "Python", "Docker", "DevOps"],
        highlights: [
            "Build log stream viewer and test pass/fail breakdown.",
            "Docker image version tagging and release history.",
            "Flask microservice backend simulating build pipeline triggers."
        ],
        github: "https://github.com/RohithS03/enterprise-cicd-platform"
    },
    {
        id: "titanic-survival-analytics",
        title: "Titanic Predictive Analytics Studio",
        category: "ai",
        categoryLabel: "Machine Learning",
        snippet: "Exploratory data analysis and machine learning survival classifier.",
        description: "Data science workspace conducting feature engineering, missing value imputation, and classification modeling on the classic Titanic dataset.",
        stack: ["Python", "Pandas", "React", "Seaborn"],
        highlights: [
            "Comprehensive Exploratory Data Analysis (EDA) charts.",
            "Feature correlation matrices and demographic survival factors.",
            "React interactive visualizer dashboard."
        ],
        github: "https://github.com/RohithS03/titanic-survival-analytics"
    },
    {
        id: "db-admin-dashboard",
        title: "Database Administration Dashboard",
        category: "web",
        categoryLabel: "Enterprise Web",
        snippet: "Lightweight database monitoring & administration interface in Flask.",
        description: "Flask administrative dashboard providing SQL database table statistics, active query inspection, table schemas, and quick data export.",
        stack: ["Python", "Flask", "SQL", "HTML5"],
        highlights: [
            "Live database table row count and storage usage metrics.",
            "Secure read-only SQL query runner.",
            "Clean HTML5/CSS3 admin UI layout."
        ],
        github: "https://github.com/RohithS03/db-admin-dashboard"
    },
    {
        id: "ml-algorithm-suite",
        title: "ML Algorithms Implemented From Scratch",
        category: "ai",
        categoryLabel: "Machine Learning",
        snippet: "Pure Python & NumPy implementations of fundamental machine learning algorithms.",
        description: "Educational ML library building KNN, ID3 Decision Tree, Naive Bayes, Linear Regression, Backpropagation Neural Network, and K-Means from scratch without high-level ML frameworks.",
        stack: ["Python", "NumPy", "Algorithms"],
        highlights: [
            "K-Nearest Neighbors distance metric algorithms.",
            "ID3 Decision Tree information gain entropy calculator.",
            "Multi-layer perceptron backpropagation gradient descent loop."
        ],
        github: "https://github.com/RohithS03/ml-algorithm-suite"
    },
    {
        id: "android-java-lab-suite",
        title: "Android Architecture Suite (Java)",
        category: "labs",
        categoryLabel: "Practice Labs",
        snippet: "Android mobile application suite using Java 17, SQLite, and Activities.",
        description: "Collection of native Android mobile apps demonstrating Activity lifecycles, SQLite databases, custom Adapters, Fragments, and UI design patterns.",
        stack: ["Java", "Android SDK", "SQLite", "XML"],
        highlights: [
            "SQLite helper classes for offline mobile database CRUD.",
            "Custom RecyclerView Adapters with view holder pattern.",
            "Explicit and implicit Intent resolution."
        ],
        github: "https://github.com/RohithS03/android-java-lab-suite"
    },
    {
        id: "android-kotlin-lab-suite",
        title: "Android Jetpack Suite (Kotlin/Java)",
        category: "labs",
        categoryLabel: "Practice Labs",
        snippet: "Android Jetpack architecture, ViewModel, Repository, and Sealed UI States.",
        description: "Mobile app suite showcasing MVVM architecture, ViewModel data binding, Repository patterns, and sealed state handling for Android apps.",
        stack: ["Kotlin", "Java", "Jetpack", "MVVM"],
        highlights: [
            "MVVM architecture decoupling UI from business logic.",
            "Sealed class UI state modeling (Loading, Success, Error).",
            "LiveData state observation."
        ],
        github: "https://github.com/RohithS03/android-kotlin-lab-suite"
    },
    {
        id: "c-programming-algorithmic-lab",
        title: "C Algorithmic Data Structures Suite",
        category: "labs",
        categoryLabel: "Practice Labs",
        snippet: "Core data structures & pointer memory management algorithms in C.",
        description: "Comprehensive C laboratory implementing Linked Lists, Binary Search Trees, Stacks, Queues, Hash Tables, and Sorting algorithms with manual dynamic memory allocation.",
        stack: ["C", "Data Structures", "Pointers"],
        highlights: [
            "Pointers and dynamic memory allocation (`malloc`/`free`) safety.",
            "BST insertion, deletion, and tree traversal algorithms.",
            "Comparative time complexity benchmarking."
        ],
        github: "https://github.com/RohithS03/c-programming-algorithmic-lab"
    },
    {
        id: "cpp-oop-sales-laboratory",
        title: "C++ OOP Sales Engineering Lab",
        category: "labs",
        categoryLabel: "Practice Labs",
        snippet: "Object-oriented design patterns, inheritance, and file storage in C++.",
        description: "C++ software suite demonstrating inheritance, polymorphism, operator overloading, template classes, and persistent file logging.",
        stack: ["C++", "OOP", "Templates", "CMake"],
        highlights: [
            "Abstract base classes and virtual function polymorphism.",
            "C++ template functions for generic data structures.",
            "CMake build system configuration."
        ],
        github: "https://github.com/RohithS03/cpp-oop-sales-laboratory"
    },
    {
        id: "java-dsa-suite",
        title: "Java Data Structures & Algorithms",
        category: "labs",
        categoryLabel: "Practice Labs",
        snippet: "Fundamental DSA implementations in Java 17.",
        description: "Java algorithms suite containing Stack, Queue, Singly/Doubly Linked Lists, QuickSort, MergeSort, and Binary Search with JUnit unit tests.",
        stack: ["Java", "DSA", "Algorithms"],
        highlights: [
            "QuickSort and MergeSort divide-and-conquer recursion.",
            "Generics-based Stack and Queue collections.",
            "JUnit assertion test cases."
        ],
        github: "https://github.com/RohithS03/java-dsa-suite"
    },
    {
        id: "java-oop-foundations",
        title: "Java Object-Oriented Foundations",
        category: "labs",
        categoryLabel: "Practice Labs",
        snippet: "Object-oriented design principles and class hierarchies in Java.",
        description: "Object-oriented software design laboratory showcasing encapsulation, interface implementation, exception handling, and composition.",
        stack: ["Java", "OOP", "Design Patterns"],
        highlights: [
            "Clean interface contracts and loose coupling.",
            "Custom exception handling hierarchies.",
            "Composition over inheritance examples."
        ],
        github: "https://github.com/RohithS03/java-oop-foundations"
    },
    {
        id: "mysuru-dasara-web-app",
        title: "Mysuru Dasara Cultural Portal",
        category: "labs",
        categoryLabel: "Practice Labs",
        snippet: "Cultural heritage tourism and event management web app for Mysuru Dasara.",
        description: "Web application highlighting Mysuru Dasara festival schedule, heritage sights, event venues, and virtual tourist information.",
        stack: ["HTML5", "CSS3", "Python", "Flask"],
        highlights: [
            "Responsive festival schedule cards and venue locator.",
            "Python Flask route handling and static assets.",
            "Clean CSS grid gallery layout."
        ],
        github: "https://github.com/RohithS03/mysuru-dasara-web-app"
    },
    {
        id: "web-development-practice-lab",
        title: "Web Development Practice Lab",
        category: "labs",
        categoryLabel: "Practice Labs",
        snippet: "Responsive layout design templates and HTML5/CSS3 components.",
        description: "Collection of clean HTML5 semantic pages, CSS Flexbox and Grid layouts, navigation menus, and form styling practice modules.",
        stack: ["HTML5", "CSS3", "Flexbox", "Grid"],
        highlights: [
            "Semantic HTML5 structural elements.",
            "Fluid responsive breakpoints without third-party frameworks.",
            "CSS custom properties color theme system."
        ],
        github: "https://github.com/RohithS03/web-development-practice-lab"
    }
];

// Document Ready Initialization
document.addEventListener("DOMContentLoaded", () => {
    initCanvasParticles();
    initCursorFollower();
    init3DTilt();
    renderProjects(PROJECTS);
    initFilterAndSearch();
    initThemeToggle();
    initMobileNav();
    initScrollSpy();
});

/* ==========================================================================
   1. MOUSE-REACTIVE INTERACTIVE CANVAS PARTICLE MESH
   ========================================================================== */
function initCanvasParticles() {
    const canvas = document.getElementById("bgCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const mouse = { x: width / 2, y: height / 2, radius: 140 };

    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        
        // Update ambient glow position
        const glow = document.getElementById("ambientGlow");
        if (glow) {
            glow.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
        }
    });

    // Generate Particle Nodes
    const particleCount = Math.min(Math.floor(width / 18), 75);
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6,
            radius: Math.random() * 2 + 1,
            baseAlpha: Math.random() * 0.4 + 0.2
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Update & Render Particles
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];

            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            // Draw Dot
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(0, 242, 254, 0.4)";
            ctx.fill();

            // Connect to nearby mouse
            const dxMouse = mouse.x - p.x;
            const dyMouse = mouse.y - p.y;
            const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

            if (distMouse < mouse.radius) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(mouse.x, mouse.y);
                const alpha = (1 - distMouse / mouse.radius) * 0.4;
                ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }

            // Connect to nearby nodes
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    const alpha = (1 - dist / 100) * 0.15;
                    ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================================================
   2. CUSTOM CURSOR FOLLOWER
   ========================================================================== */
function initCursorFollower() {
    const dot = document.getElementById("cursorDot");
    const follower = document.getElementById("cursorFollower");

    if (!dot || !follower) return;

    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    window.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
    });

    function loop() {
        posX += (mouseX - posX) * 0.15;
        posY += (mouseY - posY) * 0.15;

        follower.style.left = `${posX}px`;
        follower.style.top = `${posY}px`;

        requestAnimationFrame(loop);
    }

    loop();
}

/* ==========================================================================
   3. 3D MOUSE PARALLAX TILT EFFECT
   ========================================================================== */
function init3DTilt() {
    const heroCard = document.getElementById("heroCard");
    const heroSection = document.getElementById("hero");

    if (!heroCard || !heroSection) return;

    heroSection.addEventListener("mousemove", (e) => {
        const rect = heroCard.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const deltaX = (e.clientX - centerX) / (rect.width / 2);
        const deltaY = (e.clientY - centerY) / (rect.height / 2);

        const rotateX = -deltaY * 10;
        const rotateY = deltaX * 10;

        heroCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    heroSection.addEventListener("mouseleave", () => {
        heroCard.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
}

/* ==========================================================================
   4. RENDER & FILTER 30 PROJECTS
   ========================================================================== */
function renderProjects(items) {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    if (items.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px; color: var(--text-muted);">
                <i class="fa-solid fa-folder-open" style="font-size: 3rem; margin-bottom: 16px; display: block;"></i>
                <p>No projects match your current search or filter query.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = items.map(p => `
        <div class="project-card glass-card" onclick="openProjectModal('${p.id}')">
            <div>
                <div class="project-card-header">
                    <span class="project-category-tag">${p.categoryLabel}</span>
                    <i class="fa-brands fa-github" style="color: var(--text-muted); font-size: 1.2rem;"></i>
                </div>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-snippet">${p.snippet}</p>
            </div>
            
            <div class="project-card-footer">
                <div class="project-stack-mini">
                    ${p.stack.slice(0, 3).map(s => `<span class="stack-mini-tag">${s}</span>`).join('')}
                    ${p.stack.length > 3 ? `<span class="stack-mini-tag">+${p.stack.length - 3}</span>` : ''}
                </div>
                <span style="font-size: 0.85rem; color: var(--accent-cyan); font-weight: 600;">Details &rarr;</span>
            </div>
        </div>
    `).join('');
}

function initFilterAndSearch() {
    const searchInput = document.getElementById("projectSearch");
    const filterBtns = document.querySelectorAll(".filter-btn");

    let currentCategory = "all";
    let searchQuery = "";

    function filterData() {
        let filtered = PROJECTS;

        if (currentCategory !== "all") {
            filtered = filtered.filter(p => p.category === currentCategory);
        }

        if (searchQuery.trim() !== "") {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(p => 
                p.title.toLowerCase().includes(q) ||
                p.snippet.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q) ||
                p.stack.some(s => s.toLowerCase().includes(q))
            );
        }

        renderProjects(filtered);
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value;
            filterData();
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            currentCategory = btn.getAttribute("data-category");
            filterData();
        });
    });
}

/* ==========================================================================
   5. PROJECT MODAL POPUP
   ========================================================================== */
function openProjectModal(id) {
    const p = PROJECTS.find(item => item.id === id);
    if (!p) return;

    const modal = document.getElementById("projectModal");
    document.getElementById("modalCategory").textContent = p.categoryLabel;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalDescription").textContent = p.description;

    const modalTech = document.getElementById("modalTech");
    modalTech.innerHTML = p.stack.map(s => `<span class="tag">${s}</span>`).join('');

    const modalHighlights = document.getElementById("modalHighlightsList");
    modalHighlights.innerHTML = p.highlights.map(h => `<li>${h}</li>`).join('');

    document.getElementById("modalRepoBtn").href = p.github;

    modal.classList.add("active");
}

function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (modal) modal.classList.remove("active");
}

/* ==========================================================================
   6. CAPSTONE INTERACTIVE SIMULATOR TABS
   ========================================================================== */
function switchSimTab(tabName) {
    const tabs = document.querySelectorAll(".sim-tab");
    tabs.forEach(t => t.classList.remove("active"));

    event.target.classList.add("active");

    document.getElementById("simVision").classList.add("hidden");
    document.getElementById("simOCR").classList.add("hidden");
    document.getElementById("simEAR").classList.add("hidden");

    if (tabName === 'vision') document.getElementById("simVision").classList.remove("hidden");
    if (tabName === 'ocr') document.getElementById("simOCR").classList.remove("hidden");
    if (tabName === 'ear') document.getElementById("simEAR").classList.remove("hidden");
}

function openCapstoneDemoModal() {
    openProjectModal("dhrishti-shravya");
}

/* ==========================================================================
   7. THEME & UTILITIES
   ========================================================================== */
function initThemeToggle() {
    const toggleBtn = document.getElementById("themeToggle");
    if (!toggleBtn) return;

    const savedTheme = localStorage.getItem("portfolio_theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);

    toggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("portfolio_theme", next);
        updateThemeIcon(next);
    });
}

function updateThemeIcon(theme) {
    const toggleBtn = document.getElementById("themeToggle");
    if (!toggleBtn) return;
    toggleBtn.innerHTML = theme === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}

function initMobileNav() {
    const toggle = document.getElementById("mobileToggle");
    const menu = document.getElementById("navMenu");

    if (toggle && menu) {
        toggle.addEventListener("click", () => {
            menu.classList.toggle("mobile-active");
        });
    }
}

function initScrollSpy() {
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });
}

function handleFormSubmit(e) {
    e.preventDefault();
    alert("Thank you for reaching out! Rohith will get back to you shortly at your email.");
    e.target.reset();
}
