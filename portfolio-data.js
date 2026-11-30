/**
 * ============================================================================
 * VICKEY CHAUDHARY — PORTFOLIO CONTENT DATA STORE
 * Verified Academic Profile, S&AI Contributions & Technical Projects
 * ============================================================================
 * Meets all 6 core criteria from the S&AI Project Portfolio Guidelines:
 * 1. About Me: Degree, academic year, technical focus, and professional objectives.
 * 2. Skills: Categorized with direct hyperlinks to relevant project code / PRs.
 * 3. S&AI Open-Source Contributions: Base repo, fork, and all 10 PRs with Task IDs,
 *    code modification details, technical rationales, and active URLs.
 * 4. Projects: Problem statement, architecture, tech stack, contributions, and links.
 * 5. Education & Achievements: Verified academic background and distinctions with dates & URLs.
 * 6. Contact: Functional email, GitHub (matching course submissions), and LinkedIn.
 * ============================================================================
 */

const PORTFOLIO_DATA = {
  personal: {
    fullName: "Vickey Chaudhary",
    monogram: "VC",
    role: "Aspiring Software Engineer & Developer",
    issueLabel: "VOL. 01 — PUNE, INDIA — 2026",
    statusBadge: "First-Year Computer Science Student • Newton School of Technology",
    enrollmentNo: "E26B07F0545",
    degree: "Bachelor of Technology (B.Tech) — Computer Science & Technology",
    college: "Newton School of Technology",
    university: "Ajeenkya DY Patil University",
    expectedGraduation: 2030,
    academicYear: "First-Year Undergraduate (2026–2030)",
    location: "Pune, Maharashtra, India",
    email: "vickeychaudhary855@gmail.com",
    githubUrl: "https://github.com/vickeychaudhary855-art",
    githubHandle: "vickeychaudhary855-art",
    linkedinUrl: "https://www.linkedin.com/in/vickey-chaudhary-796892423/",
    linkedinHandle: "vickey-chaudhary",
    whatsappUrl: "https://wa.me/919216856536",
    whatsappDisplay: "+91 9216856536",
    saiRepoUrl: "https://github.com/S-AI-Projects/DL-Simplified",
    saiForkUrl: "https://github.com/vickeychaudhary855-art/DL-Simplified",
    heroIntro: "First-year Computer Science undergraduate at Newton School of Technology (ADPU, Pune). Author of 10 verified pull requests for the S&AI open-source deep learning repository, builder of systems projects in Python and TypeScript, and focused on reproducible software engineering.",
    curatorIndex: [
      { num: "01", label: "DISCIPLINE", value: "Systems & ML Pipelines" },
      { num: "02", label: "ACADEMICS", value: "Newton School of Tech (ADPU)" },
      { num: "03", label: "S&AI PRS", value: "10 Verified Contributions" },
      { num: "04", label: "LOCATION", value: "Pune, Maharashtra, India" }
    ]
  },

  about: {
    heading: "Academic Background, Focus & Objectives",
    badge: "01 // ABOUT ME",
    lead: "Originally from Jaipur, Rajasthan, I am a first-year undergraduate student pursuing a Bachelor of Technology (B.Tech) in Computer Science & Technology (Class of 2026–2030, Enrollment No: E26B07F0545) at Newton School of Technology, Ajeenkya DY Patil University, Pune.",
    paragraphs: [
      "Originally from Jaipur, Rajasthan, I am a first-year undergraduate student pursuing a Bachelor of Technology (B.Tech) in Computer Science & Technology (Class of 2026–2030, Enrollment No: E26B07F0545) at Newton School of Technology, Ajeenkya DY Patil University, Pune.",
      "My technical focus centers on systems programming, Python and TypeScript development, algorithmic problem solving, and building data validation and reproducibility pipelines for machine learning workflows.",
      "Through hands-on open-source contributions—including authoring 10 deep learning verification pipelines in the S&AI ecosystem—I build reliable, reproducible software and peeled back abstractions like Git internals and n-gram language models from scratch.",
      "My professional objective is to secure software engineering internships and technical roles where I can contribute to backend systems, developer tooling, and applied machine learning infrastructure."
    ],
    principles: [
      {
        num: "01",
        title: "Rigorous Data Contracts",
        description: "Enforcing strict input schema validation, deterministic split isolation, and numerical tolerance checks before runtime."
      },
      {
        num: "02",
        title: "From-Scratch Understanding",
        description: "Peeling back opaque abstractions—implementing Git's loose object store and n-gram probability matrices by hand."
      },
      {
        num: "03",
        title: "Open-Source Verifiability",
        description: "Maintaining clear git commit histories, reproducible test fixtures, and publicly verifiable pull requests."
      }
    ]
  },

  skills: {
    heading: "Technical Skills & Applied Evidence",
    badge: "02 // SKILLS",
    subtitle: "Categorized competencies where every skill directly links to production code, test suites, or open-source pull requests.",
    categories: [
      {
        categoryName: "Programming Languages",
        skills: [
          {
            name: "Python 3",
            level: "Proficient Practice",
            detail: "Object modeling, hashing, binary serialization, struct parsing, and unit testing.",
            projectTitle: "minigit & S&AI Tasks R42-T031–T040",
            proofUrl: "https://github.com/vickeychaudhary855-art/minigit"
          },
          {
            name: "TypeScript",
            level: "Applied Development",
            detail: "Type-safe interfaces, statistical tokenization state, and React event architectures.",
            projectTitle: "Perplexity AI Bigram Keyboard",
            proofUrl: "https://github.com/vickeychaudhary855-art/perplexity_bigram/blob/main/src/App.tsx"
          },
          {
            name: "JavaScript (ES6+)",
            level: "Working Knowledge",
            detail: "DOM manipulation, decoupled data store hydration, async clipboard API, and WCAG AA accessibility.",
            projectTitle: "Portfolio Engine (script.js)",
            proofUrl: "https://github.com/vickeychaudhary855-art/portfolio1/blob/main/script.js"
          },
          {
            name: "HTML5 & Semantic Web",
            level: "Working Knowledge",
            detail: "Semantic document structure, aria landmarks, accessible interactive dialogs, and SVG iconography.",
            projectTitle: "Portfolio Structure (index.html)",
            proofUrl: "https://github.com/vickeychaudhary855-art/portfolio1/blob/main/index.html"
          },
          {
            name: "Modern CSS3",
            level: "Working Knowledge",
            detail: "CSS custom properties, CSS Grid, Flexbox, media queries, print styles, and responsive editorial layout.",
            projectTitle: "Design System (style.css)",
            proofUrl: "https://github.com/vickeychaudhary855-art/portfolio1/blob/main/style.css"
          }
        ]
      },
      {
        categoryName: "Frameworks & Web Technologies",
        skills: [
          {
            name: "React 19",
            level: "Applied Practice",
            detail: "Component hierarchy, state-driven virtual keyboard layout, and real-time suggestion rendering.",
            projectTitle: "Perplexity Bigram Keyboard",
            proofUrl: "https://github.com/vickeychaudhary855-art/perplexity_bigram/blob/main/package.json"
          },
          {
            name: "Tailwind CSS 3.4",
            level: "Applied Practice",
            detail: "Utility-first typography, fluid layouts, custom color tokens, and responsive mobile adaptations.",
            projectTitle: "Perplexity Bigram Layout",
            proofUrl: "https://github.com/vickeychaudhary855-art/perplexity_bigram/blob/main/tailwind.config.js"
          },
          {
            name: "Vite 6 Tooling",
            level: "Applied Practice",
            detail: "Fast HMR, module bundling, modern build targets, and dev server configurations.",
            projectTitle: "Vite Configuration (vite.config.ts)",
            proofUrl: "https://github.com/vickeychaudhary855-art/perplexity_bigram/blob/main/vite.config.ts"
          },
          {
            name: "Deep Learning Pipelines (PyTorch)",
            level: "Coursework & Labs",
            detail: "CNN architectures, autoencoders, spectrogram analysis, and bounded forward/backward training steps.",
            projectTitle: "S&AI Lab Task R42-T036",
            proofUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/66"
          }
        ]
      },
      {
        categoryName: "Systems & Machine Learning Engineering",
        skills: [
          {
            name: "Data Contracts & Schema Validation",
            level: "Applied Practice",
            detail: "Strict per-record schema validators catching corrupted inputs and malformed pixel dimensions.",
            projectTitle: "S&AI Task R42-T031 (PR #61)",
            proofUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/61"
          },
          {
            name: "Split Leakage Prevention",
            level: "Applied Practice",
            detail: "Deterministic split manifests guaranteeing disjoint train/val/test splits preserving group isolation.",
            projectTitle: "S&AI Task R42-T032 (PR #62)",
            proofUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/62"
          },
          {
            name: "Saved Pipelines & Safe JSON Serialization",
            level: "Applied Practice",
            detail: "Safe JSON parameter storage eliminating insecure pickle vulnerabilities with 1e-6 numerical tolerance checks.",
            projectTitle: "S&AI Task R42-T040 (PR #70)",
            proofUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/70"
          },
          {
            name: "Statistical NLP (n-gram Modeling)",
            level: "Applied Practice",
            detail: "Laplace-smoothed bigram/trigram probabilistic transition matrices and Levenshtein distance autocorrect.",
            projectTitle: "Perplexity Bigram Model Engine",
            proofUrl: "https://github.com/vickeychaudhary855-art/perplexity_bigram"
          },
          {
            name: "Git Internals & Content Hashing",
            level: "Applied Practice",
            detail: "SHA-1 content addressing, zlib loose object storage, tree DAGs, and binary index file parsing.",
            projectTitle: "minigit Repository Engine",
            proofUrl: "https://github.com/vickeychaudhary855-art/minigit"
          }
        ]
      },
      {
        categoryName: "Developer Tools & Testing Practices",
        skills: [
          {
            name: "Git & Collaborative Pull Requests",
            level: "Coursework & Open Source",
            detail: "Feature branching, conflict resolution, atomic commits, pull request documentation, and peer review.",
            projectTitle: "S-AI-Projects 10 PRs Hub",
            proofUrl: "https://github.com/S-AI-Projects/DL-Simplified/pulls?q=is:pr+author:vickeychaudhary855-art"
          },
          {
            name: "Automated Unit Testing (unittest / pytest)",
            level: "Applied Practice",
            detail: "Deterministic test suites, edge case assertion, synthetic test fixtures, and CPU-bounded execution.",
            projectTitle: "S&AI Task R42-T034 (PR #64)",
            proofUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/64"
          },
          {
            name: "Synthetic Fixture Design & Perturbation Tests",
            level: "Applied Practice",
            detail: "Crafting deterministic test fixtures with declared IDs to evaluate model robustness under permutation.",
            projectTitle: "S&AI Task R42-T039 (PR #69)",
            proofUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/69"
          },
          {
            name: "Technical Specification & Documentation",
            level: "Applied Practice",
            detail: "Writing comprehensive READMEs, usage contracts, mathematical explanations, and architecture guides.",
            projectTitle: "minigit Architecture README",
            proofUrl: "https://github.com/vickeychaudhary855-art/minigit/blob/main/README.md"
          }
        ]
      }
    ]
  },

  saiContributions: {
    heading: "S&AI Open-Source Contributions",
    badge: "03 // S&AI ECOSYSTEM",
    lead: "Verified contributions to the official S-AI-Projects/DL-Simplified repository. Every submission includes a distinct Task ID, code modifications, technical rationale, and passed test verification.",
    baseRepo: {
      name: "S-AI-Projects/DL-Simplified",
      url: "https://github.com/S-AI-Projects/DL-Simplified"
    },
    forkRepo: {
      name: "vickeychaudhary855-art/DL-Simplified",
      url: "https://github.com/vickeychaudhary855-art/DL-Simplified"
    },
    studentInfo: {
      name: "Vickey Chaudhary",
      urn: "E26B07F0545",
      branchPrefix: "student/e26b07f0545/"
    },
    tasks: [
      {
        taskId: "R42-T031",
        prNumber: 61,
        title: "Validate the data contract: Kuzushiji-MNIST – CNN",
        prUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/61",
        category: "Data Contract & Schema",
        branch: "student/e26b07f0545/R42-T031",
        description: "Implements a strict schema validator for image input fields (record_id, group_id, pixels, label) with explicit failure reporting per record without silently dropping any records.",
        changesMade: [
          "Created `course-labs/r42-t031/pipeline.py` with core dataset contract implementation.",
          "Added synthetic fixture in `course-labs/r42-t031/fixture_data.json` with declared record and group IDs.",
          "Implemented unit tests in `course-labs/r42-t031/test_pipeline.py` covering valid inputs and failure cases.",
          "Documented component usage and contract limits in `course-labs/r42-t031/README.md` and linked from repository root.",
          "Saved test execution evidence in `work/R42-T031/check_results.json`."
        ],
        rationale: "Deep learning models frequently fail in opaque ways or silently degrade when corrupted, malformed, or missing input fields enter training pipelines. A strict upfront schema validator intercepts corrupt records with explicit diagnostics, preventing bad data from entering the tensor pipeline.",
        testing: "Ran `python3 -m unittest discover -s course-labs/r42-t031 -p \"test_*.py\"` — all tests passed; verified schema validation on valid and invalid synthetic records."
      },
      {
        taskId: "R42-T032",
        prNumber: 62,
        title: "Prevent split leakage: Dropout vs batch-norm ablation – CIFAR-10",
        prUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/62",
        category: "Split Leakage & Isolation",
        branch: "student/e26b07f0545/R42-T032",
        description: "Implements a deterministic split manifest generator preserving group isolation. Train, validation, and test record sets are guaranteed strictly disjoint; repeated runs produce identical manifests; overlapping IDs/groups are rejected.",
        changesMade: [
          "Created `course-labs/r42-t032/pipeline.py` with core leakage-free splitting implementation.",
          "Added synthetic fixture in `course-labs/r42-t032/fixture_data.json` with declared record and group IDs.",
          "Implemented unit tests in `course-labs/r42-t032/test_pipeline.py` verifying split disjointness and determinism.",
          "Documented contract limits and group isolation rules in `course-labs/r42-t032/README.md`.",
          "Saved test execution evidence in `work/R42-T032/check_results.json`."
        ],
        rationale: "Data leakage between training, validation, and evaluation splits causes severe optimistic bias in model benchmarks. Generating deterministic split manifests based on group IDs guarantees zero overlap between splits across repeated experiment runs.",
        testing: "Ran `python3 -m unittest discover -s course-labs/r42-t032 -p \"test_*.py\"` — all tests passed; verified zero ID intersection across train/val/test splits."
      },
      {
        taskId: "R42-T033",
        prNumber: 63,
        title: "Compare a minimal baseline: Variational autoencoder – Fashion-MNIST",
        prUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/63",
        category: "Baseline Benchmarking",
        branch: "student/e26b07f0545/R42-T033",
        description: "Implements a deterministic minimal baseline comparison model against which the complex variational autoencoder reconstruction loss is benchmarked.",
        changesMade: [
          "Created `course-labs/r42-t033/pipeline.py` with deterministic baseline reconstruction logic (mean pixel projection).",
          "Added synthetic fixture in `course-labs/r42-t033/fixture_data.json`.",
          "Implemented unit tests in `course-labs/r42-t033/test_pipeline.py` comparing VAE reconstruction against baseline error.",
          "Documented comparative evaluation criteria in `course-labs/r42-t033/README.md`.",
          "Saved test execution evidence in `work/R42-T033/check_results.json`."
        ],
        rationale: "Complex neural architectures like VAEs can appear to train successfully while merely matching marginal pixel averages. Establishing an explicit trivial baseline confirms that latent representations learn genuine semantic structure over dataset statistics.",
        testing: "Ran `python3 -m unittest discover -s course-labs/r42-t033 -p \"test_*.py\"` — all tests passed; confirmed baseline loss calculation and metric boundaries."
      },
      {
        taskId: "R42-T034",
        prNumber: 64,
        title: "Verify the evaluation metric: Speech commands – audio CNN",
        prUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/64",
        category: "Metric Verification",
        branch: "student/e26b07f0545/R42-T034",
        description: "Implements independent multiclass evaluation metric calculations (accuracy, macro balanced accuracy, and per-class recall) with edge case zero-division handling.",
        changesMade: [
          "Created `course-labs/r42-t034/pipeline.py` with standalone metric verification logic.",
          "Added synthetic confusion matrix fixtures in `course-labs/r42-t034/fixture_data.json`.",
          "Implemented unit tests in `course-labs/r42-t034/test_pipeline.py` covering unbalanced classes and zero-division cases.",
          "Documented metric formulation and boundary conditions in `course-labs/r42-t034/README.md`.",
          "Saved test execution evidence in `work/R42-T034/check_results.json`."
        ],
        rationale: "Off-the-shelf evaluation metrics can hide critical failures on skewed audio datasets. Writing explicit metric verification logic guarantees that minority voice command classes are fairly weighted and edge cases like missing predictions never throw unhandled exceptions.",
        testing: "Ran `python3 -m unittest discover -s course-labs/r42-t034 -p \"test_*.py\"` — all tests passed; verified edge-case zero predictions and unbalanced class recall."
      },
      {
        taskId: "R42-T035",
        prNumber: 65,
        title: "Make preprocessing explicit: SMS spam – LSTM",
        prUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/65",
        category: "Deterministic Preprocessing",
        branch: "student/e26b07f0545/R42-T035",
        description: "Implements an explicit, deterministic text preprocessing sequence (tokenization, lowercase normalization, vocabulary mapping, truncation, and padding) without hidden state or black-box dependencies.",
        changesMade: [
          "Created `course-labs/r42-t035/pipeline.py` with pure-Python tokenization and integer sequence encoding.",
          "Added synthetic SMS fixtures in `course-labs/r42-t035/fixture_data.json`.",
          "Implemented unit tests in `course-labs/r42-t035/test_pipeline.py` verifying identical preprocessing between train and inference.",
          "Documented preprocessing stages and token rules in `course-labs/r42-t035/README.md`.",
          "Saved test execution evidence in `work/R42-T035/check_results.json`."
        ],
        rationale: "Implicit or non-serialized text preprocessing causes severe train/serving skew when models are deployed. Making preprocessing stages explicit and verifiable ensures that raw strings are transformed identically during training and downstream inference.",
        testing: "Ran `python3 -m unittest discover -s course-labs/r42-t035 -p \"test_*.py\"` — all tests passed; verified token sequence mapping and padding bounds."
      },
      {
        taskId: "R42-T036",
        prNumber: 66,
        title: "Add a bounded CPU smoke run: Malaria cell images – CNN",
        prUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/66",
        category: "Smoke Testing & CI/CD",
        branch: "student/e26b07f0545/R42-T036",
        description: "Implements a lightweight, CPU-bounded smoke execution script running 1 epoch over a mini-batch with strict runtime (< 10 seconds) and memory limits, verifying pipeline end-to-end viability without GPU hardware.",
        changesMade: [
          "Created `course-labs/r42-t036/pipeline.py` with bounded forward-backward execution routines.",
          "Added lightweight synthetic cell image tensors in `course-labs/r42-t036/fixture_data.json`.",
          "Implemented unit tests in `course-labs/r42-t036/test_pipeline.py` asserting runtime finishes within 10 seconds.",
          "Documented execution constraints and CPU resource bounds in `course-labs/r42-t036/README.md`.",
          "Saved test execution evidence in `work/R42-T036/check_results.json`."
        ],
        rationale: "Automated continuous integration runners cannot afford long GPU training loops. A bounded CPU smoke run verifies that layers connect properly, shapes match, loss computes, and metrics update without requiring dedicated GPU infrastructure.",
        testing: "Ran `python3 -m unittest discover -s course-labs/r42-t036 -p \"test_*.py\"` — all tests passed within CPU timeout constraint (< 10s)."
      },
      {
        taskId: "R42-T037",
        prNumber: 67,
        title: "Record reproducible configuration: Denoising autoencoder – MNIST",
        prUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/67",
        category: "Reproducibility & Metadata",
        branch: "student/e26b07f0545/R42-T037",
        description: "Creates an immutable configuration manifest recorder capturing random seeds, noise distribution parameters, learning rates, and system environment metadata into structured JSON.",
        changesMade: [
          "Created `course-labs/r42-t037/pipeline.py` implementing configuration schema enforcement and manifest recording.",
          "Added reference configuration fixture in `course-labs/r42-t037/fixture_data.json`.",
          "Implemented unit tests in `course-labs/r42-t037/test_pipeline.py` verifying bit-for-bit repeatability across identical seeds.",
          "Documented hyperparameter serialization format in `course-labs/r42-t037/README.md`.",
          "Saved test execution evidence in `work/R42-T037/check_results.json`."
        ],
        rationale: "Scientific reproducibility requires exact tracking of random noise seeds, hyperparameter combinations, and execution environments. A frozen configuration manifest ensures any researcher can reproduce identical training results.",
        testing: "Ran `python3 -m unittest discover -s course-labs/r42-t037 -p \"test_*.py\"` — all tests passed; confirmed configuration schema validation and seed repeatability."
      },
      {
        taskId: "R42-T038",
        prNumber: 68,
        title: "Explain an error case: GTZAN music genres – CNN",
        prUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/68",
        category: "Error Analysis & Diagnostics",
        branch: "student/e26b07f0545/R42-T038",
        description: "Implements an automated error inspection module that isolates high-confidence misclassifications, logging spectrogram slice IDs, predicted vs ground-truth probabilities, and confusion patterns.",
        changesMade: [
          "Created `course-labs/r42-t038/pipeline.py` with error explanation and misclassification diagnostic logic.",
          "Added synthetic genre prediction fixture in `course-labs/r42-t038/fixture_data.json`.",
          "Implemented unit tests in `course-labs/r42-t038/test_pipeline.py` validating correct identification of top confusion pairs.",
          "Documented diagnostic output schema in `course-labs/r42-t038/README.md`.",
          "Saved test execution evidence in `work/R42-T038/check_results.json`."
        ],
        rationale: "High top-level accuracy figures frequently mask systematic failures between acoustically similar genres (such as rock vs blues). Automated error case analysis illuminates model blind spots and provides clear actionable diagnostic logs for engineering improvements.",
        testing: "Ran `python3 -m unittest discover -s course-labs/r42-t038 -p \"test_*.py\"` — all tests passed; verified error identification and reporting on synthetic predictions."
      },
      {
        taskId: "R42-T039",
        prNumber: 69,
        title: "Test an input perturbation: Chest X-ray pneumonia – CNN",
        prUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/69",
        category: "Model Robustness & Invariance",
        branch: "student/e26b07f0545/R42-T039",
        description: "Tests a stated robustness property: verifies that batch record-order permutations with stable IDs preserve identical classification outputs after ID alignment, while explicitly rejecting shape mismatches.",
        changesMade: [
          "Created `course-labs/r42-t039/pipeline.py` implementing permutation invariance testing and shape validation.",
          "Added synthetic chest X-ray tensor fixtures in `course-labs/r42-t039/fixture_data.json`.",
          "Implemented unit tests in `course-labs/r42-t039/test_pipeline.py` asserting output equivalence under record shuffle.",
          "Documented robustness assumptions and contract limits in `course-labs/r42-t039/README.md`.",
          "Saved test execution evidence in `work/R42-T039/check_results.json`."
        ],
        rationale: "In clinical imaging pipelines, model inference must remain mathematically invariant to batch item ordering or input reshuffling. Verifying order-invariance ensures predictions are purely sample-dependent and free from batch-state leakage.",
        testing: "Ran `python3 -m unittest discover -s course-labs/r42-t039 -p \"test_*.py\"` — all tests passed; verified output equality under shuffled record order."
      },
      {
        taskId: "R42-T040",
        prNumber: 70,
        title: "Define a saved-pipeline interface: Image colourisation – autoencoder",
        prUrl: "https://github.com/S-AI-Projects/DL-Simplified/pull/70",
        category: "Serialization & Security",
        branch: "student/e26b07f0545/R42-T040",
        description: "Saves and reloads small image pipeline configuration/parameters via safe JSON (banning untrusted pickle files). Before and after reload predictions agree within explicit tolerance (1e-6); schema/version mismatches fail clearly.",
        changesMade: [
          "Created `course-labs/r42-t040/pipeline.py` implementing safe JSON parameter serialization and reload contracts.",
          "Added synthetic model weight fixture in `course-labs/r42-t040/fixture_data.json`.",
          "Implemented unit tests in `course-labs/r42-t040/test_pipeline.py` asserting numerical agreement within 1e-6.",
          "Documented interface contracts and security considerations in `course-labs/r42-t040/README.md`.",
          "Saved test execution evidence in `work/R42-T040/check_results.json`."
        ],
        rationale: "Python pickle serialization presents extreme remote-code execution vulnerabilities when loading weights from unverified sources. Enforcing a safe JSON schema contract eliminates arbitrary code execution risks while maintaining exact numerical prediction fidelity.",
        testing: "Ran `python3 -m unittest discover -s course-labs/r42-t040 -p \"test_*.py\"` — all tests passed; verified numerical fidelity within 1e-6 tolerance on CPU-only fixture."
      }
    ]
  },

  projects: [
    {
      id: "minigit",
      index: "PROJECT 01",
      title: "minigit — Pure Python Git Implementation from Scratch",
      status: "Featured / Open Source",
      featured: true,
      category: "Systems & Developer Tooling",
      problem: "Understanding version control requires looking past high-level abstractions. Git's internal plumbing (SHA-1 hashing, loose object stores, tree graphs, and staging indexes) is often treated as a black box. The engineering objective was to implement a fully functional Git from scratch in pure Python with zero third-party dependencies, creating specification-compliant Git objects that can be directly read by the official Git binary.",
      architecture: "Architected a modular systems codebase mirroring Git's object model: content-addressable storage with SHA-1 hashing and zlib compression (.minigit/objects); binary index file parser and serializer to stage changes; tree graph builder translating directory structures into hierarchical trees; and standard porcelain CLI commands (init, hash-object, cat-file, add, commit) verified by running `GIT_DIR=.minigit git log`.",
      contribution: "Solo architect and engineer. Designed and built the complete object store, binary index staging mechanism, commit DAG construction, CLI commands, and automated pytest validation suite.",
      technologies: ["Python 3.10+", "SHA-1 / hashlib", "zlib", "struct", "pytest", "POSIX CLI"],
      githubUrl: "https://github.com/vickeychaudhary855-art/minigit",
      liveUrl: null,
      documentationUrl: "https://github.com/vickeychaudhary855-art/minigit#readme",
      takeaway: "Mastered low-level binary data serialization, content-addressable hashing, acyclic directed graph traversal, and building production-grade developer tooling."
    },
    {
      id: "perplexity-bigram",
      index: "PROJECT 02",
      title: "Perplexity AI Bigram Keyboard & Statistical Language Model",
      status: "Featured / Interactive",
      featured: true,
      category: "Natural Language Processing & Web",
      problem: "Mobile and virtual typing assistants require instantaneous next-word suggestions and text refinement without incurring round-trip network delays and cloud API costs on every single keystroke. The goal was to build a real client-side statistical language model capable of zero-latency, on-device probability estimation and intelligent text generation.",
      architecture: "Engineered an in-browser n-gram statistical language model trained on text corpora with Laplace-smoothed conditional probability distributions: P(w2|w1) = (Count(w1,w2)+α)/(Count(w1)+α×V). Integrated a 3-level hybrid prediction engine (trigram → bigram → unigram fallback), real-time autocorrect using Levenshtein edit distance, an AI writing assistant suite (rephrase, grammar check, expand, shorten), and a live model diagnostic dashboard rendering vocabulary distributions.",
      contribution: "Solo architect and developer. Implemented the mathematical tokenization pipeline, conditional probability matrices, suggestion ranking algorithms, and responsive Gboard-inspired touch keyboard UI in React and TypeScript.",
      technologies: ["React 19", "TypeScript 5.6", "Tailwind CSS 3.4", "Vite 6", "Statistical NLP"],
      githubUrl: "https://github.com/vickeychaudhary855-art/perplexity_bigram",
      liveUrl: null,
      documentationUrl: "https://github.com/vickeychaudhary855-art/perplexity_bigram#readme",
      takeaway: "Deepened practical mastery of statistical language modeling, probabilistic matrix estimation, client-side state performance, and responsive UI craft."
    },
    {
      id: "dl-simplified-pipelines",
      index: "PROJECT 03",
      title: "DL-Simplified: Deep Learning Verification & Data Contract Suite",
      status: "Course Labs / Open Source",
      featured: true,
      category: "Machine Learning & Verification",
      problem: "Production machine learning repositories frequently suffer from unvalidated input formats, split data leakage, non-deterministic random seeds, and unsafe pickle serialization during deployment. The objective was to design verifiable, CPU-bounded pipelines with strict data contracts across 10 diverse machine learning tasks.",
      architecture: "Developed 10 standalone Python lab components under `course-labs/r42-t031` through `r42-t040` in S-AI-Projects/DL-Simplified. Enforced strict schema contracts, deterministic split generation, synthetic test fixtures, baseline benchmarking, invariant perturbation tests, and safe JSON parameter serialization with unit tests guaranteeing numerical prediction fidelity within 1e-6 tolerance.",
      contribution: "Authored all 10 task implementations, synthetic fixtures, test suites, and documentation across tasks R42-T031 through R42-T040 as part of course pull request contributions.",
      technologies: ["Python 3", "PyTorch", "unittest", "JSON Schema", "Data Validation", "Git Workflow"],
      githubUrl: "https://github.com/S-AI-Projects/DL-Simplified/pulls?q=is:pr+author:vickeychaudhary855-art",
      liveUrl: "https://github.com/vickeychaudhary855-art/DL-Simplified",
      documentationUrl: "https://github.com/S-AI-Projects/DL-Simplified",
      takeaway: "Solidified production practices in machine learning engineering, data isolation, automated regression testing, and collaborative open-source workflows."
    }
  ],

  achievements: [
    {
      num: "01",
      title: "S&AI Open-Source Engineering Milestone (10 Pull Requests)",
      category: "Open Source Engineering",
      date: "November 2026",
      verificationUrl: "https://github.com/S-AI-Projects/DL-Simplified/pulls?q=is:pr+author:vickeychaudhary855-art",
      description: "Authored and submitted 10 comprehensive pull requests (Tasks R42-T031 to R42-T040) for S-AI-Projects/DL-Simplified, covering data contracts, split leakage prevention, CPU smoke runs, and model serialization."
    },
    {
      num: "02",
      title: "Hello FOSS 2026 Open-Source Contributor (minigit)",
      category: "Open Source Systems",
      date: "October 2026",
      verificationUrl: "https://github.com/vickeychaudhary855-art/minigit",
      description: "Engineered minigit, an educational Git implementation written in pure Python that creates valid Git objects readable by official Git, accepted as an open-source project under Hello FOSS 2026."
    },
    {
      num: "03",
      title: "Academic Admission & Merit Selection — Newton School of Technology",
      category: "Academic Selection",
      date: "August 2026",
      verificationUrl: "https://www.newtonschool.co/",
      description: "Selected into the competitive B.Tech in Computer Science & Technology program (Class of 2030) at Newton School of Technology (ADPU) through entrance examinations evaluating algorithmic and quantitative skills."
    }
  ],

  education: {
    institution: "Newton School of Technology",
    university: "Ajeenkya DY Patil University",
    location: "Pune, Maharashtra, India",
    degree: "Bachelor of Technology (B.Tech) — Computer Science & Technology",
    timeline: "2026 – 2030 (Expected: May 2030)",
    currentYear: "First-Year Undergraduate",
    enrollmentNo: "URN / Enrollment No: E26B07F0545",
    note: "Undergraduate curriculum covering data structures, algorithmic problem solving, computer architecture, artificial intelligence, and software engineering methodology."
  },

  contact: {
    email: "vickeychaudhary855@gmail.com",
    githubUrl: "https://github.com/vickeychaudhary855-art",
    githubHandle: "vickeychaudhary855-art",
    linkedinUrl: "https://www.linkedin.com/in/vickey-chaudhary-796892423/",
    linkedinHandle: "vickey-chaudhary",
    whatsappUrl: "https://wa.me/919216856536",
    whatsappDisplay: "+91 9216856536"
  }
};

// Make accessible to browser window or module exports
if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO_DATA;
}
