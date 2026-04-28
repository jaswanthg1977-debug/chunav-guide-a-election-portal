// ===== Indian Election Data =====
const TIMELINE_DATA = [
  {
    icon: "🏛️", label: "ECI Announces",
    title: "Election Commission Announcement",
    date: "Several weeks before polling",
    description: "The Election Commission of India (ECI) announces the election schedule, triggering the Model Code of Conduct (MCC). From this moment, the ruling government cannot announce new policies, projects, or make transfers that could influence voters. The ECI sets dates for nominations, scrutiny, withdrawal, and polling phases.",
    points: [
      "The Model Code of Conduct comes into immediate effect upon announcement",
      "The ECI is an autonomous constitutional body under Article 324",
      "Election schedule includes dates for nomination, scrutiny, withdrawal & polling",
      "Multi-phase polling is common for Lok Sabha elections to manage scale"
    ]
  },
  {
    icon: "📋", label: "Voter Enrollment",
    title: "Voter Registration & Electoral Roll",
    date: "Ongoing — updated before each election",
    description: "Every Indian citizen aged 18 or above can register as a voter. The ECI maintains the electoral roll, which is revised periodically. Voters receive an EPIC (Elector's Photo Identity Card) commonly known as a Voter ID. Registration can be done online through the NVSP portal or at local offices.",
    points: [
      "Must be an Indian citizen, at least 18 years old on the qualifying date",
      "Register via NVSP portal (nvsp.in) or Form 6 at local ERO office",
      "EPIC / Voter ID is the primary identification for voting",
      "NRIs can also register as overseas voters under Section 20A of the RP Act"
    ]
  },
  {
    icon: "📝", label: "Nominations",
    title: "Nomination & Scrutiny of Candidates",
    date: "As per ECI schedule (after announcement)",
    description: "Candidates file nomination papers with the Returning Officer of their constituency. Nominations are scrutinized for eligibility — age, citizenship, disqualifications, and valid signatures. Candidates can withdraw their nominations before the deadline. Symbols are allotted to candidates by the ECI.",
    points: [
      "Candidates must be at least 25 years old for Lok Sabha / State Assembly",
      "A security deposit of ₹25,000 (General) or ₹12,500 (SC/ST) is required",
      "Nominations must be supported by registered voters (proposers) of the constituency",
      "Recognized parties have reserved symbols; independents are allotted free symbols"
    ]
  },
  {
    icon: "📢", label: "Campaigning",
    title: "Election Campaign Period",
    date: "Ends 48 hours before polling day",
    description: "Candidates and parties campaign through rallies, door-to-door canvassing, social media, and advertisements. The ECI enforces strict spending limits and monitors campaign activities. All campaigning must stop 48 hours before polling to allow voters a 'silent period' for reflection.",
    points: [
      "Spending limit: ₹95 lakh for Lok Sabha, ₹40 lakh for Assembly (varies by state)",
      "No appeals to religion, caste, or communal feelings are allowed",
      "Campaign silence period of 48 hours before polling begins",
      "Paid news, fake news, and hate speech can lead to disqualification"
    ]
  },
  {
    icon: "🗳️", label: "Polling Day",
    title: "Polling Day — Casting Your Vote",
    date: "As per ECI schedule (single or multi-phase)",
    description: "Voters visit their assigned polling booth, verify their identity, and cast their vote using an Electronic Voting Machine (EVM). India uses EVMs paired with VVPAT (Voter Verifiable Paper Audit Trail) slips for transparency. Polling typically runs from 7 AM to 6 PM, with indelible ink applied to prevent duplicate voting.",
    points: [
      "India uses tamper-proof EVMs — no paper ballots in general elections since 2004",
      "VVPAT provides a paper receipt so voters can verify their choice",
      "Indelible ink is applied to the left index finger after voting",
      "Booth-level officers, observers, and paramilitary forces ensure free & fair polling"
    ]
  },
  {
    icon: "📊", label: "Counting",
    title: "Vote Counting & Results",
    date: "Typically a few days after the last polling phase",
    description: "Votes are counted at designated counting centers under strict ECI supervision. EVM results are tallied constituency by constituency. VVPAT slips from randomly selected booths are matched with EVM counts for verification. Results are declared progressively throughout the day.",
    points: [
      "Counting begins early morning and results flow throughout the day",
      "Postal ballots (from service voters, seniors, etc.) are counted first",
      "VVPAT verification is done for 5 randomly selected booths per Assembly segment",
      "The candidate with the most votes wins (First-Past-The-Post system)"
    ]
  },
  {
    icon: "🇮🇳", label: "Government",
    title: "Government Formation",
    date: "Within days of results declaration",
    description: "The party or coalition with a majority (272+ seats in Lok Sabha) is invited by the President to form the government. The leader of the majority party is appointed Prime Minister. The new PM and Council of Ministers are sworn in at Rashtrapati Bhavan. If no single party has a majority, coalition negotiations determine the government.",
    points: [
      "272 seats out of 543 are needed for a majority in the Lok Sabha",
      "The President invites the leader of the majority party/coalition to form government",
      "The PM and Council of Ministers take the oath of office at Rashtrapati Bhavan",
      "A floor test in Parliament may be ordered to prove majority"
    ]
  }
];

const STEPS_DATA = TIMELINE_DATA.map((t, i) => ({
  num: i + 1, icon: t.icon, title: t.title, brief: t.date,
  body: t.description,
  facts: t.points.map(p => ({ icon: "✦", text: p }))
}));

const QUIZ_DATA = [
  {
    question: "What is the minimum age to vote in Indian elections?",
    options: ["16 years", "18 years", "21 years", "25 years"],
    answer: 1
  },
  {
    question: "Which constitutional body conducts elections in India?",
    options: ["Supreme Court of India", "Parliament of India", "Election Commission of India", "NITI Aayog"],
    answer: 2
  },
  {
    question: "How many seats are there in the Lok Sabha?",
    options: ["245", "435", "543", "552"],
    answer: 2
  },
  {
    question: "What does EVM stand for?",
    options: ["Electronic Verification Machine", "Electronic Voting Machine", "Electoral Vote Mechanism", "Election Validation Module"],
    answer: 1
  },
  {
    question: "How many seats are needed for a majority in the Lok Sabha?",
    options: ["250", "272", "300", "364"],
    answer: 1
  },
  {
    question: "What is the 'Model Code of Conduct'?",
    options: [
      "A set of rules for voter behavior",
      "Guidelines for political parties and candidates during elections",
      "The Indian Constitution's election articles",
      "A code for counting votes"
    ],
    answer: 1
  },
  {
    question: "What is VVPAT?",
    options: [
      "Voter Validated Polling and Tallying",
      "Virtual Vote Authentication Process",
      "Voter Verifiable Paper Audit Trail",
      "Verified Voting Procedure and Technology"
    ],
    answer: 2
  },
  {
    question: "Under which Article of the Constitution is the Election Commission established?",
    options: ["Article 14", "Article 21", "Article 324", "Article 370"],
    answer: 2
  },
  {
    question: "When must election campaigning stop before polling day?",
    options: ["12 hours before", "24 hours before", "48 hours before", "72 hours before"],
    answer: 2
  },
  {
    question: "Who appoints the Prime Minister of India?",
    options: ["The Chief Justice", "The Election Commission", "The President of India", "The Speaker of Lok Sabha"],
    answer: 2
  }
];

const FAQ_DATA = [
  {
    q: "What documents can I use as ID to vote?",
    a: "While the EPIC (Voter ID card) is the primary document, you can also use Aadhaar Card, Passport, Driving License, PAN Card, or any other government-issued photo ID approved by the ECI. It's best to carry your Voter ID to avoid any issues at the polling booth."
  },
  {
    q: "How can I check if my name is on the electoral roll?",
    a: "You can check your name on the electoral roll by visiting the National Voters' Service Portal (nvsp.in) or the ECI website (eci.gov.in). You can also use the 'Voter Helpline' mobile app or send an SMS with your EPIC number to 1950. If your name is missing, you can apply for inclusion using Form 6."
  },
  {
    q: "What is the difference between Lok Sabha and Rajya Sabha elections?",
    a: "Lok Sabha (House of the People) members are directly elected by voters through universal adult suffrage. Rajya Sabha (Council of States) members are indirectly elected by the elected members of State Legislative Assemblies using the single transferable vote system. Lok Sabha has 543 elected seats; Rajya Sabha has 245 members."
  },
  {
    q: "Can NRIs vote in Indian elections?",
    a: "Yes! NRIs can register as overseas voters under Section 20A of the Representation of the People Act. However, they must be physically present at their registered polling booth in India to cast their vote. The ECI has been exploring e-voting and postal ballot options for overseas voters."
  },
  {
    q: "What is NOTA and how does it work?",
    a: "NOTA (None Of The Above) is an option on the EVM that allows voters to officially reject all candidates. Introduced by the Supreme Court in 2013, it lets voters express dissatisfaction without spoiling their ballot. However, even if NOTA gets the most votes, the candidate with the next highest votes wins the seat."
  },
  {
    q: "What happens if there is a tie between two candidates?",
    a: "In the rare event of a tie, the Returning Officer decides the winner through a draw of lots (lottery). This is as per Rule 64 of the Conduct of Elections Rules, 1961. Such ties are extremely rare but have occurred in local elections."
  },
  {
    q: "How does the Model Code of Conduct (MCC) work?",
    a: "The MCC is a set of guidelines issued by the ECI that comes into effect the moment elections are announced. It prevents the ruling party from misusing government machinery — no new schemes, no transfers of officials, no use of government vehicles for campaigning, and no announcements that could influence voters. Violations can lead to ECI action."
  },
  {
    q: "What are the different types of elections held in India?",
    a: "India conducts several types of elections: General Elections (Lok Sabha), State Assembly Elections (Vidhan Sabha), Rajya Sabha Elections, Presidential Elections, Vice-Presidential Elections, and Local Body Elections (Panchayat and Municipal). The ECI conducts all except local body elections, which are managed by State Election Commissions."
  }
];

// ===== DOM Ready =====
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initHeroStats();
  initTimeline();
  initSteps();
  initQuiz();
  initFAQ();
  initScrollReveal();
});

// ===== Navigation =====
function initNav() {
  const nav = document.getElementById("main-nav");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const links = document.querySelector(".nav-links");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  });

  menuBtn.addEventListener("click", () => {
    links.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => links.classList.remove("open"));
  });

  // Active link on scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle("active", scrollY >= top && scrollY < top + height);
      }
    });
  });
}

// ===== Hero Stat Counters =====
function initHeroStats() {
  const counters = document.querySelectorAll(".stat-number");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1500;
  const start = performance.now();
  const suffix = el.dataset.suffix || "";
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ===== Timeline =====
function initTimeline() {
  const container = document.getElementById("timeline-items");
  const detail = document.getElementById("timeline-detail");

  TIMELINE_DATA.forEach((item, i) => {
    const el = document.createElement("div");
    el.className = "timeline-item";
    el.dataset.index = i;
    el.innerHTML = `
      <div class="timeline-dot">${item.icon}</div>
      <span class="timeline-label">${item.label}</span>
    `;
    el.addEventListener("click", () => selectTimeline(i));
    container.appendChild(el);
  });

  selectTimeline(0);
}

function selectTimeline(index) {
  const items = document.querySelectorAll(".timeline-item");
  items.forEach((el, i) => el.classList.toggle("active", i === index));

  const fill = document.getElementById("timeline-fill");
  const pct = (index / (TIMELINE_DATA.length - 1)) * 100;
  fill.style.width = pct + "%";

  const data = TIMELINE_DATA[index];
  const detail = document.getElementById("timeline-detail");
  detail.classList.remove("visible");

  setTimeout(() => {
    document.getElementById("detail-icon").textContent = data.icon;
    document.getElementById("detail-title").textContent = data.title;
    document.getElementById("detail-date").textContent = data.date;
    document.getElementById("detail-description").textContent = data.description;
    const pointsList = document.getElementById("detail-points");
    pointsList.innerHTML = data.points.map(p => `<li>${p}</li>`).join("");
    detail.classList.add("visible");
  }, 150);
}

// ===== Steps (Accordion) =====
function initSteps() {
  const grid = document.getElementById("steps-grid");

  STEPS_DATA.forEach((step, i) => {
    const card = document.createElement("div");
    card.className = "step-card reveal";
    card.innerHTML = `
      <div class="step-header" data-index="${i}">
        <div class="step-num">${step.num}</div>
        <span class="step-icon">${step.icon}</span>
        <div class="step-title-wrap">
          <div class="step-title">${step.title}</div>
          <div class="step-brief">${step.brief}</div>
        </div>
        <div class="step-chevron">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </div>
      <div class="step-body">
        <div class="step-body-inner">
          <p>${step.body}</p>
          <div class="step-facts">
            ${step.facts.map(f => `
              <div class="fact-chip">
                <span class="fact-icon">${f.icon}</span>
                <span>${f.text}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.addEventListener("click", e => {
    const header = e.target.closest(".step-header");
    if (!header) return;
    const card = header.closest(".step-card");
    const body = card.querySelector(".step-body");
    const isOpen = card.classList.contains("open");

    document.querySelectorAll(".step-card.open").forEach(c => {
      c.classList.remove("open");
      c.querySelector(".step-body").style.maxHeight = null;
    });

    if (!isOpen) {
      card.classList.add("open");
      body.style.maxHeight = body.scrollHeight + "px";
    }
  });
}

// ===== Quiz =====
let quizState = { current: 0, score: 0, answered: false };

function initQuiz() {
  renderQuestion();
  document.getElementById("quiz-next-btn").addEventListener("click", nextQuestion);
  document.getElementById("quiz-restart-btn").addEventListener("click", restartQuiz);
}

function renderQuestion() {
  const q = QUIZ_DATA[quizState.current];
  document.getElementById("quiz-counter").textContent = `Question ${quizState.current + 1} of ${QUIZ_DATA.length}`;
  document.getElementById("quiz-score").textContent = `Score: ${quizState.score}`;
  document.getElementById("quiz-progress-bar").style.width = ((quizState.current) / QUIZ_DATA.length * 100) + "%";
  document.getElementById("quiz-question").textContent = q.question;

  const optContainer = document.getElementById("quiz-options");
  const letters = ["A", "B", "C", "D"];
  optContainer.innerHTML = q.options.map((opt, i) => `
    <div class="quiz-option" data-index="${i}" id="quiz-opt-${i}">
      <span class="opt-letter">${letters[i]}</span>
      <span>${opt}</span>
    </div>
  `).join("");

  optContainer.querySelectorAll(".quiz-option").forEach(el => {
    el.addEventListener("click", () => selectAnswer(parseInt(el.dataset.index)));
  });

  quizState.answered = false;
  document.getElementById("quiz-next-btn").disabled = true;
  document.getElementById("quiz-body").classList.remove("hidden");
  document.getElementById("quiz-result").classList.add("hidden");
  document.querySelector(".quiz-footer").classList.remove("hidden");
}

function selectAnswer(index) {
  if (quizState.answered) return;
  quizState.answered = true;
  const q = QUIZ_DATA[quizState.current];
  const correct = q.answer;

  document.querySelectorAll(".quiz-option").forEach((el, i) => {
    el.style.pointerEvents = "none";
    if (i === correct) el.classList.add("correct");
    if (i === index && i !== correct) el.classList.add("wrong");
  });

  if (index === correct) quizState.score++;
  document.getElementById("quiz-score").textContent = `Score: ${quizState.score}`;
  document.getElementById("quiz-next-btn").disabled = false;
  document.getElementById("quiz-next-btn").textContent =
    quizState.current === QUIZ_DATA.length - 1 ? "See Results →" : "Next Question →";
}

function nextQuestion() {
  quizState.current++;
  if (quizState.current >= QUIZ_DATA.length) {
    showResults();
    return;
  }
  renderQuestion();
}

function showResults() {
  document.getElementById("quiz-body").classList.add("hidden");
  document.querySelector(".quiz-footer").classList.add("hidden");
  const result = document.getElementById("quiz-result");
  result.classList.remove("hidden");
  document.getElementById("quiz-progress-bar").style.width = "100%";

  const pct = quizState.score / QUIZ_DATA.length;
  let icon, title, desc;
  if (pct === 1) { icon = "🏆"; title = "Perfect Score!"; desc = "You're an Indian election expert! Jai Ho! 🇮🇳"; }
  else if (pct >= 0.75) { icon = "🌟"; title = "Great Job!"; desc = `You scored ${quizState.score}/${QUIZ_DATA.length}. You have a strong understanding of Indian elections!`; }
  else if (pct >= 0.5) { icon = "👍"; title = "Good Effort!"; desc = `You scored ${quizState.score}/${QUIZ_DATA.length}. Review the guide above to strengthen your knowledge.`; }
  else { icon = "📚"; title = "Keep Learning!"; desc = `You scored ${quizState.score}/${QUIZ_DATA.length}. Explore our step-by-step guide to learn more about Indian elections.`; }

  document.getElementById("result-icon").textContent = icon;
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-desc").textContent = desc;
}

function restartQuiz() {
  quizState = { current: 0, score: 0, answered: false };
  renderQuestion();
}

// ===== FAQ =====
function initFAQ() {
  const list = document.getElementById("faq-list");

  FAQ_DATA.forEach((item, i) => {
    const el = document.createElement("div");
    el.className = "faq-item reveal";
    el.innerHTML = `
      <button class="faq-question" id="faq-btn-${i}">
        <span>${item.q}</span>
        <svg class="faq-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">${item.a}</div>
      </div>
    `;
    list.appendChild(el);
  });

  list.addEventListener("click", e => {
    const btn = e.target.closest(".faq-question");
    if (!btn) return;
    const item = btn.closest(".faq-item");
    const answer = item.querySelector(".faq-answer");
    const isOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item.open").forEach(f => {
      f.classList.remove("open");
      f.querySelector(".faq-answer").style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
}

// ===== Scroll Reveal =====
function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}
