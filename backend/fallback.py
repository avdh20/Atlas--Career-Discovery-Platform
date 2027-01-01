"""
fallback.py — built-in sample data used when no Gemini API key is set
(or when a request fails). This guarantees the app always works in a demo.

The fallback is DEGREE-AWARE: it classifies the user's degree into a field
(commerce, arts, science, law, medical, design, management, engineering)
and returns careers/skills for that field — so a B.Com student never gets
told to become a Data Scientist by default.

With a real Gemini key, all of this is replaced by live AI answers.
"""

import re

# ---------------- degree classification ----------------

FIELD_KEYWORDS = {
    "law":        {"llb", "ballb", "law", "legal"},
    "medical":    {"mbbs", "bds", "nursing", "bsc nursing", "pharmacy", "bpharm", "dpharm", "physiotherapy", "bpt", "medical", "medicine"},
    "design":     {"design", "bdes", "mdes", "bfa", "fashion", "animation", "interior", "graphic", "fine"},
    "management": {"bba", "mba", "management", "hotel", "hospitality"},
    "commerce":   {"bcom", "mcom", "commerce", "accounting", "accounts", "finance", "economics", "ca", "cma", "banking"},
    "engineering": {"btech", "mtech", "be", "engineering", "engineer", "cse", "ece", "eee", "cs", "it", "aiml", "ai", "ml",
                    "mechanical", "mech", "civil", "computer", "information", "electronics", "bca", "mca"},
    "science":    {"bsc", "msc", "science", "physics", "chemistry", "biology", "botany", "zoology", "biotech",
                   "biotechnology", "microbiology", "maths", "mathematics", "statistics", "agriculture", "environmental"},
    "arts":       {"ba", "ma", "arts", "humanities", "english", "history", "psychology", "sociology",
                   "journalism", "political", "literature", "languages", "philosophy", "geography"},
}

def classify(degree: str) -> str:
    lower = (degree or "").lower()
    tokens = set(re.findall(r"[a-z]+", lower))
    # Also add the "compact" form so "B.Com" -> "bcom", "B.E" -> "be", "B.Tech" -> "btech"
    tokens.add(re.sub(r"[^a-z]", "", lower))
    for field, words in FIELD_KEYWORDS.items():
        if tokens & words:
            return field
    return "general"


# ---------------- per-field data ----------------

FIELD_CAREERS = {
    "commerce": [
        {"title": "Financial Analyst", "match_reason": "Your commerce base in accounting and economics is exactly what this role builds on.", "avg_salary_inr": "Rs 4-9 LPA", "demand": "High"},
        {"title": "Chartered Accountant", "match_reason": "The classic high-respect path from commerce - tough exams, but your degree is the ideal launchpad.", "avg_salary_inr": "Rs 8-25 LPA", "demand": "Very High"},
        {"title": "Investment Banking Analyst", "match_reason": "Finance knowledge plus Excel skills can take a commerce graduate into one of the best-paying fields.", "avg_salary_inr": "Rs 6-18 LPA", "demand": "High"},
        {"title": "Tax Consultant", "match_reason": "GST and income-tax work is steady, always in demand, and directly uses your coursework.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "Digital Marketing Specialist", "match_reason": "An emerging option - business understanding from commerce plus creative campaign skills.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "Business Analyst", "match_reason": "A bridge role between business and data - commerce graduates who learn Excel and SQL do very well here.", "avg_salary_inr": "Rs 5-12 LPA", "demand": "Very High"},
    ],
    "arts": [
        {"title": "Content Strategist / Writer", "match_reason": "Your reading, writing and analysis skills are the core of this growing digital career.", "avg_salary_inr": "Rs 3-9 LPA", "demand": "High"},
        {"title": "UX Researcher", "match_reason": "Arts graduates who understand people are exactly who tech companies want studying their users.", "avg_salary_inr": "Rs 5-14 LPA", "demand": "Growing"},
        {"title": "HR Specialist", "match_reason": "People skills and judgement from humanities translate directly into human resources.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "Digital Marketer", "match_reason": "Storytelling plus social media fluency makes this a natural fit for arts backgrounds.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "Public Policy Analyst", "match_reason": "An emerging path - your critical thinking applies to think tanks, NGOs and government projects.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "Growing"},
        {"title": "Journalist / Media Producer", "match_reason": "Research and communication skills from your degree are this field's raw material.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "Medium"},
    ],
    "science": [
        {"title": "Data Analyst", "match_reason": "Your training in the scientific method and statistics gives you a genuine edge here.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "Very High"},
        {"title": "Clinical Research Associate", "match_reason": "India's clinical trials industry actively recruits science graduates.", "avg_salary_inr": "Rs 4-9 LPA", "demand": "High"},
        {"title": "Quality Control Analyst", "match_reason": "Lab skills from your degree are directly employable in pharma and food industries.", "avg_salary_inr": "Rs 3-7 LPA", "demand": "High"},
        {"title": "Research Assistant (labs / institutes)", "match_reason": "A stepping stone to MSc/PhD or industry R&D roles.", "avg_salary_inr": "Rs 3-6 LPA", "demand": "Medium"},
        {"title": "Scientific / Medical Writer", "match_reason": "An emerging option - explaining science clearly pays well and is remote-friendly.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "Growing"},
        {"title": "Science Educator / EdTech Creator", "match_reason": "EdTech platforms need people who deeply understand and can teach science.", "avg_salary_inr": "Rs 3-9 LPA", "demand": "Medium"},
    ],
    "engineering": [
        {"title": "Software Developer", "match_reason": "The core technical path from your degree, with the widest job market.", "avg_salary_inr": "Rs 5-12 LPA", "demand": "High"},
        {"title": "Data Analyst", "match_reason": "Your analytical training transfers directly; a faster entry than data science.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "High"},
        {"title": "Cloud Engineer", "match_reason": "A fast-growing field open to any engineering branch willing to certify.", "avg_salary_inr": "Rs 6-14 LPA", "demand": "Very High"},
        {"title": "QA / Automation Engineer", "match_reason": "A practical, slightly less crowded entry point into tech.", "avg_salary_inr": "Rs 4-9 LPA", "demand": "Medium"},
        {"title": "Product Analyst", "match_reason": "An emerging role blending technical understanding with business thinking.", "avg_salary_inr": "Rs 6-12 LPA", "demand": "Growing"},
        {"title": "Core-branch Engineer (design/plant/site)", "match_reason": "Your branch's core industry still hires - often less competition than IT.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "Medium"},
    ],
    "medical": [
        {"title": "Clinical Research Associate", "match_reason": "Your medical knowledge is the entry ticket to the clinical trials industry.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "High"},
        {"title": "Hospital Administrator", "match_reason": "Healthcare management needs people who understand both medicine and operations.", "avg_salary_inr": "Rs 4-12 LPA", "demand": "Growing"},
        {"title": "Medical Writer", "match_reason": "Pharma and health-tech companies pay well for accurate medical communication.", "avg_salary_inr": "Rs 4-12 LPA", "demand": "Growing"},
        {"title": "Pharmacovigilance Associate", "match_reason": "Drug-safety monitoring is a steady, growing field for medical graduates.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "Public Health Analyst", "match_reason": "An emerging path into NGOs, WHO projects and government health programs.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "Growing"},
        {"title": "Health Informatics Specialist", "match_reason": "An emerging bridge between healthcare and data - very future-proof.", "avg_salary_inr": "Rs 5-14 LPA", "demand": "Growing"},
    ],
    "law": [
        {"title": "Corporate Legal Associate", "match_reason": "Law firms and company legal teams are the classic well-paid path from your degree.", "avg_salary_inr": "Rs 5-15 LPA", "demand": "High"},
        {"title": "Compliance Officer", "match_reason": "Banks and fintechs urgently need law graduates who understand regulation.", "avg_salary_inr": "Rs 5-14 LPA", "demand": "Very High"},
        {"title": "Contract Analyst", "match_reason": "A strong entry role - reviewing and drafting contracts for companies worldwide.", "avg_salary_inr": "Rs 4-9 LPA", "demand": "High"},
        {"title": "Legal Content / Research Writer", "match_reason": "Legal-tech platforms pay for clear legal writing; remote-friendly.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "Growing"},
        {"title": "Policy Researcher", "match_reason": "Think tanks and public institutions value legal reasoning on policy questions.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "Medium"},
        {"title": "Legal-Tech Analyst", "match_reason": "An emerging field automating legal work - law graduates who learn basic tech stand out.", "avg_salary_inr": "Rs 5-12 LPA", "demand": "Growing"},
    ],
    "design": [
        {"title": "UI/UX Designer", "match_reason": "The highest-demand design role today; your visual training is the foundation.", "avg_salary_inr": "Rs 4-12 LPA", "demand": "Very High"},
        {"title": "Graphic / Brand Designer", "match_reason": "Every company needs brand visuals - a direct application of your degree.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "Motion Designer", "match_reason": "Video-first marketing has made animation skills highly employable.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "Growing"},
        {"title": "Product Designer", "match_reason": "Design thinking applied to real products - the senior track of UI/UX.", "avg_salary_inr": "Rs 6-18 LPA", "demand": "High"},
        {"title": "Game / 3D Artist", "match_reason": "India's gaming industry is expanding and hiring trained artists.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "Growing"},
        {"title": "Design Researcher", "match_reason": "An emerging role studying users before anything is designed.", "avg_salary_inr": "Rs 5-12 LPA", "demand": "Growing"},
    ],
    "management": [
        {"title": "Business Analyst", "match_reason": "Your business training plus basic data skills opens this high-demand role.", "avg_salary_inr": "Rs 5-12 LPA", "demand": "Very High"},
        {"title": "Marketing Executive", "match_reason": "A direct application of your degree with fast growth into brand management.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "HR Specialist", "match_reason": "People operations is a stable, people-centred path from management studies.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "Operations Associate", "match_reason": "E-commerce and logistics companies hire management graduates at scale.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "Sales / Business Development", "match_reason": "The fastest route to high earnings if you enjoy talking to people.", "avg_salary_inr": "Rs 3-10 LPA + incentives", "demand": "Very High"},
        {"title": "Associate Product Manager", "match_reason": "An emerging, competitive path - business sense plus curiosity about tech.", "avg_salary_inr": "Rs 8-18 LPA", "demand": "Growing"},
    ],
    "general": [
        {"title": "Digital Marketing Specialist", "match_reason": "Open to every background - creativity and consistency matter more than the degree.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "Data Analyst", "match_reason": "Learnable from any degree in 6-9 months; logic matters more than background.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "Very High"},
        {"title": "Content Creator / Writer", "match_reason": "If you can explain things clearly, companies will pay for it.", "avg_salary_inr": "Rs 3-8 LPA", "demand": "High"},
        {"title": "Customer Success Manager", "match_reason": "A people-first tech role that values communication over coding.", "avg_salary_inr": "Rs 4-10 LPA", "demand": "Growing"},
        {"title": "HR Generalist", "match_reason": "A stable people-centred career open to all graduates.", "avg_salary_inr": "Rs 3-7 LPA", "demand": "Medium"},
        {"title": "Government / Banking Exams track", "match_reason": "Structured, secure and open to every degree - worth comparing seriously.", "avg_salary_inr": "Rs 4-9 LPA", "demand": "Stable"},
    ],
}

FIELD_SKILLS = {
    "commerce": ["Accounting basics", "MS Excel", "Tally / bookkeeping", "Financial statements", "GST & taxation basics",
                 "Business communication", "Economics fundamentals", "Data interpretation", "PowerPoint / presentation",
                 "Banking awareness", "Attention to detail", "English writing"],
    "arts": ["Writing & editing", "Research & analysis", "Public speaking", "Critical thinking", "Social media handling",
             "Storytelling", "Interviewing / people skills", "MS Office", "A second language", "Content planning",
             "Empathy & observation", "Presentation"],
    "science": ["Scientific method", "Lab techniques", "Statistics basics", "Report writing", "MS Excel",
                "Data recording & analysis", "Attention to detail", "Chemistry/Biology/Physics fundamentals",
                "Research paper reading", "Presentation", "Basic computing", "Teamwork in lab settings"],
    "engineering": ["Programming basics", "Mathematics", "Problem solving", "MS Excel", "SQL basics",
                    "Git / version control", "Core branch fundamentals", "Technical documentation",
                    "Debugging & logic", "Presentation", "Teamwork on projects", "English communication"],
    "medical": ["Medical terminology", "Patient communication", "Clinical knowledge", "Documentation & records",
                "Research literacy", "Attention to detail", "Ethics & confidentiality", "Basic biostatistics",
                "Teamwork under pressure", "Empathy", "MS Office", "Presentation"],
    "law": ["Legal research", "Drafting & writing", "Logical argumentation", "Public speaking", "Case analysis",
            "Attention to detail", "Constitutional basics", "Contract fundamentals", "Negotiation",
            "MS Office", "Time management", "English proficiency"],
    "design": ["Sketching / visual thinking", "Figma or design tools", "Typography", "Color theory", "Layout & composition",
               "Adobe Photoshop/Illustrator", "Creativity & ideation", "Presenting work", "Taking feedback",
               "Portfolio building", "Basic HTML/CSS awareness", "Trend awareness"],
    "management": ["Business communication", "MS Excel", "Presentation", "Market research basics", "Team coordination",
                   "Time management", "Negotiation", "Marketing fundamentals", "Finance basics",
                   "Report writing", "Leadership experience", "Networking"],
    "general": ["Communication", "MS Office", "Time management", "Teamwork", "Problem solving",
                "English writing", "Presentation", "Social media familiarity", "Basic Excel",
                "Willingness to learn", "Organisation", "Research on the internet"],
}


# ---------------- endpoint fallbacks ----------------

def degree_skills(degree: str) -> dict:
    field = classify(degree)
    return {"degree": degree, "field": field, "skills": FIELD_SKILLS[field]}


def degree_insights(degree: str) -> dict:
    field = classify(degree)
    return {
        "degree": degree,
        "core_skills": FIELD_SKILLS[field][:6],
        "careers": FIELD_CAREERS[field],
    }


def explore(career: str) -> dict:
    return {
        "career": career.title(),
        "overview": f"A {career.title()} solves real-world problems in their domain, combining domain knowledge with communication and teamwork. It has multiple entry paths - you do not need a perfect background to start, just consistent learning.",
        "roles": [
            "Understand requirements and plan work",
            "Produce, test and improve core deliverables",
            "Collaborate with team members and stakeholders",
            "Document work and present results",
            "Keep learning new tools in the field",
        ],
        "education": [
            "A related bachelor's degree (or equivalent demonstrated skills)",
            "Recognised online certifications",
            "Personal or freelance projects that prove ability",
        ],
        "skills": ["Domain fundamentals", "Communication", "Problem solving", "One core professional tool", "Documentation"],
        "salary": {"entry_inr": "Rs 3-7 LPA", "mid_inr": "Rs 8-18 LPA", "senior_inr": "Rs 20+ LPA"},
        "growth": "Steady growth expected over the next 5-10 years, especially for professionals who combine domain skills with digital and AI literacy.",
        "companies": ["Large Indian firms", "MNCs", "Startups", "Consultancies", "Government sector"],
        "remote": "Hybrid arrangements are increasingly common in this field.",
        "future_outlook": "Growing - adapting to new tools will keep this role in demand.",
    }


def quiz(answers: list) -> dict:
    return {
        "matches": [
            {"career": "Business Analyst", "match_percent": 84, "why": "Your answers suggest structured thinking plus comfort working with people - the exact blend this role needs.", "first_step": "Learn Excel well and analyse one real business case this month."},
            {"career": "Content Strategist", "match_percent": 77, "why": "You show creative instincts and clear communication preferences.", "first_step": "Write and publish one article on a topic you know well."},
            {"career": "HR Specialist", "match_percent": 70, "why": "Your people-oriented answers point to roles built on empathy and judgement.", "first_step": "Volunteer to coordinate one event or team activity and document it."},
            {"career": "Data Analyst", "match_percent": 66, "why": "Your logical answers suggest you could enjoy pattern-finding work if you build the tools.", "first_step": "Try a free SQL course for one week and see if it clicks."},
        ]
    }


def skill_gap(current_skills: str, dream_career: str) -> dict:
    return {
        "dream_career": dream_career.title(),
        "have": [s.strip().title() for s in current_skills.replace("\n", ",").split(",") if s.strip()][:12],
        "missing_skills": ["The role's core professional tool", "Industry-standard software", "Portfolio evidence", "Interview fundamentals"],
        "missing_certs": ["One recognised entry certification for this field"],
        "missing_projects": ["One end-to-end portfolio project", "One collaborative or freelance piece of work"],
        "gap_score": 55,
        "verdict": "You are closer than you think. Roughly 4-6 months of focused learning closes this gap - the skills you already have form a real foundation.",
    }


def roadmap(goal: str, weeks: int) -> dict:
    focus_cycle = [
        ("Foundations", ["Core concepts", "Set up your tools", "First small exercise"], "A beginner-level mini deliverable"),
        ("Core skill I", ["Main tool basics", "Daily practice"], "A small piece of work you can show"),
        ("Core skill II", ["Intermediate topics", "Study good examples in the field"], "Extend last week's work"),
        ("Applied practice", ["Work on something real", "Get feedback from one person"], "Portfolio item v1"),
        ("Depth", ["One advanced topic", "Fix weak areas"], "Improve your portfolio item"),
        ("Launch prep", ["Polish portfolio", "Resume + LinkedIn", "Mock interviews"], "Publish your work and apply"),
    ]
    plan = []
    for w in range(1, max(2, min(weeks, 24)) + 1):
        f = focus_cycle[(w - 1) % len(focus_cycle)]
        plan.append({"week": w, "focus": f[0], "topics": f[1], "project": f[2],
                     "resources": ["Free YouTube courses", "Official beginner guides", "Community forums"]})
    return {
        "goal": goal,
        "weeks": plan,
        "advice": "Consistency beats intensity. One focused hour daily will outperform weekend marathons - and every week here ends with something you can show.",
    }


def battle(a: str, b: str) -> dict:
    return {
        "career_a": a.title(),
        "career_b": b.title(),
        "rows": [
            {"metric": "Average Salary", "a_score": 8, "b_score": 7, "note": "Both pay reasonably; senior levels converge."},
            {"metric": "Entry Difficulty", "a_score": 6, "b_score": 7, "note": "Higher score = easier to enter."},
            {"metric": "Work-Life Balance", "a_score": 7, "b_score": 6, "note": "Varies by employer more than by role."},
            {"metric": "Growth (5-10 yrs)", "a_score": 9, "b_score": 8, "note": "Both look future-proof today."},
            {"metric": "Remote Friendliness", "a_score": 8, "b_score": 8, "note": "Both allow location flexibility."},
            {"metric": "Competition", "a_score": 5, "b_score": 6, "note": "Higher score = less crowded."},
        ],
        "verdict": f"Both are workable choices. Pick {a.title()} if you enjoy its day-to-day work more - enjoyment sustains the learning curve better than salary charts do.",
    }


def salary(career: str) -> dict:
    return {
        "career": career.title(),
        "countries": [
            {"country": "India", "avg_salary_usd": 12000, "local": "Rs 8-15 LPA", "col_index": 25, "note": "Strong purchasing power against local costs"},
            {"country": "USA", "avg_salary_usd": 110000, "local": "$95k-140k", "col_index": 72, "note": "Highest pay, high living costs"},
            {"country": "Germany", "avg_salary_usd": 70000, "local": "EUR 60k-80k", "col_index": 62, "note": "Good work-life balance, low tuition"},
            {"country": "UK", "avg_salary_usd": 68000, "local": "GBP 45k-65k", "col_index": 65, "note": "Large services and finance market"},
            {"country": "Singapore", "avg_salary_usd": 75000, "local": "S$80k-110k", "col_index": 78, "note": "Regional hub, relatively low taxes"},
            {"country": "Canada", "avg_salary_usd": 72000, "local": "C$85k-110k", "col_index": 60, "note": "Immigration-friendly for skilled workers"},
        ],
        "insight": "Raw salary is misleading - compare it against cost of living. Rs 15 LPA in India can offer better savings than $70k in an expensive city.",
    }


def hidden_careers(degree: str = "") -> dict:
    field = classify(degree)
    extra = {
        "commerce": [
            {"title": "Forensic Accountant", "what": "Investigates financial fraud for firms and agencies.", "salary_inr": "Rs 6-18 LPA", "demand": "Growing", "path": "CA/commerce base + forensic certification + audit firms"},
            {"title": "ESG Analyst", "what": "Rates companies on environmental and social responsibility for investors.", "salary_inr": "Rs 6-15 LPA", "demand": "Growing", "path": "Finance basics + ESG course + rating agencies"},
            {"title": "Treasury Analyst", "what": "Manages a company's cash, currencies and investment decisions.", "salary_inr": "Rs 5-14 LPA", "demand": "Stable", "path": "Commerce degree + finance certification + corporate treasury teams"},
        ],
        "arts": [
            {"title": "Localization Specialist", "what": "Adapts global products and content for Indian languages and culture.", "salary_inr": "Rs 4-10 LPA", "demand": "Growing", "path": "Language strength + translation tools + global content teams"},
            {"title": "Behavioural Insights Associate", "what": "Applies psychology to improve public policy and product decisions.", "salary_inr": "Rs 5-12 LPA", "demand": "Niche", "path": "Psychology/economics + research methods + policy labs"},
            {"title": "Podcast / Audio Producer", "what": "Produces the fast-growing world of Indian audio content.", "salary_inr": "Rs 3-9 LPA", "demand": "Growing", "path": "Storytelling + audio editing + studios or independent shows"},
        ],
        "science": [
            {"title": "Bioinformatics Analyst", "what": "Uses software to decode DNA and support drug discovery.", "salary_inr": "Rs 5-15 LPA", "demand": "Growing", "path": "Biology + basic Python + genomics institutes"},
            {"title": "Regulatory Affairs Associate", "what": "Gets new drugs and devices legally approved for market.", "salary_inr": "Rs 4-12 LPA", "demand": "High", "path": "Science degree + regulatory certification + pharma companies"},
            {"title": "Food Technologist", "what": "Designs safer, longer-lasting, tastier packaged food.", "salary_inr": "Rs 3-9 LPA", "demand": "Stable", "path": "Chemistry/biology + food-tech course + FMCG companies"},
        ],
    }.get(field, [
        {"title": "Prompt Engineer", "what": "Designs instructions that make AI models perform reliably.", "salary_inr": "Rs 8-25 LPA", "demand": "Growing", "path": "Learn AI tools + build demos + document your work publicly"},
        {"title": "Customer Experience Designer", "what": "Maps and fixes every step of how customers interact with a company.", "salary_inr": "Rs 5-12 LPA", "demand": "Growing", "path": "Empathy + service design course + consumer companies"},
        {"title": "Sustainability Consultant", "what": "Helps companies cut waste and meet climate rules.", "salary_inr": "Rs 5-14 LPA", "demand": "Growing", "path": "Any degree + sustainability certification + consultancies"},
    ])

    common = [
        {"title": "AI Ethics Associate", "what": "Helps companies deploy AI responsibly and legally.", "salary_inr": "Rs 8-20 LPA", "demand": "Growing", "path": "Any analytical degree + AI governance course + write publicly on the topic"},
        {"title": "Digital Forensics Analyst", "what": "Recovers digital evidence for cybercrime investigations.", "salary_inr": "Rs 5-18 LPA", "demand": "Growing", "path": "Security basics + CTF practice + certification (CHFI)"},
        {"title": "Learning Experience Designer", "what": "Designs how courses and corporate training actually teach.", "salary_inr": "Rs 4-12 LPA", "demand": "Growing", "path": "Any degree + instructional design course + EdTech firms"},
        {"title": "Technical / Professional Writer", "what": "Explains complex products in clear language - remote-friendly and steady.", "salary_inr": "Rs 4-12 LPA", "demand": "High", "path": "Strong writing + one domain + portfolio of samples"},
        {"title": "Market Research Analyst", "what": "Finds out what customers really want before companies build it.", "salary_inr": "Rs 4-10 LPA", "demand": "Stable", "path": "Any degree + research methods + agencies or brands"},
        {"title": "Talent Acquisition Specialist", "what": "The people who find people - recruiting is a career of its own.", "salary_inr": "Rs 3-9 LPA", "demand": "High", "path": "People skills + LinkedIn fluency + staffing firms or startups"},
    ]
    return {"careers": (extra + common)[:9]}


def day_in_life(career: str) -> dict:
    """No API key: give real outbound searches instead of fake content —
    these links always lead to genuine videos and articles."""
    from urllib.parse import quote_plus
    q = quote_plus(f"day in the life of a {career}")
    return {
        "career": career.title(),
        "summary": f"Demo mode: here are live searches that lead to real 'day in the life' content about working as a {career.title()}. Add a Gemini API key to get hand-picked videos and blogs directly inside Atlas.",
        "items": [
            {"type": "video", "title": f"YouTube: day in the life of a {career.title()}", "creator": "YouTube search",
             "url": f"https://www.youtube.com/results?search_query={q}", "summary": "Live YouTube results from real professionals vlogging their workday."},
            {"type": "blog", "title": f"Blogs and articles about life as a {career.title()}", "creator": "Google search",
             "url": f"https://www.google.com/search?q={q}+blog", "summary": "First-person write-ups from people actually doing this job."},
            {"type": "blog", "title": f"Reddit threads: what's it really like being a {career.title()}?", "creator": "Reddit",
             "url": f"https://www.google.com/search?q=site%3Areddit.com+{q}", "summary": "Unfiltered discussions - the honest good and bad."},
            {"type": "video", "title": f"Interviews with {career.title()}s", "creator": "YouTube search",
             "url": f"https://www.youtube.com/results?search_query={quote_plus(career + ' career interview india')}", "summary": "Career interviews and Q&A sessions."},
        ],
    }


def mentor(message: str) -> str:
    return (
        "I'm running in offline demo mode right now (no API key set), so here's my honest general advice: "
        "whatever career question you're facing, break it into three parts - what you enjoy, what you're good at, "
        "and what the market pays for. The overlap of those three is your answer. "
        "Add a Gemini API key in backend/.env to unlock full personalised guidance."
    )
