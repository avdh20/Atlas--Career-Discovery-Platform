"""
main.py — the Atlas FastAPI backend.

Architecture (interview explanation):
- The React frontend sends JSON requests to these endpoints.
- Each endpoint builds a carefully-worded prompt and asks Gemini (see ai.py)
  to reply in a strict JSON shape.
- If the AI call fails or no key is set, we return fallback sample data
  (see fallback.py) so the app always works.

Run with:  uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import ai
import fallback

app = FastAPI(title="Atlas Career Intelligence API")

# Allow the React dev server (any localhost port) to call this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- request body models (Pydantic validates incoming JSON) ----------
class CareerBody(BaseModel):
    career: str

class DegreeBody(BaseModel):
    degree: str
    interests: str = ""

class QuizBody(BaseModel):
    answers: list  # [{"question": str, "answer": str}]

class SkillGapBody(BaseModel):
    current_skills: str
    dream_career: str

class RoadmapBody(BaseModel):
    goal: str
    weeks: int = 8
    hours_per_week: int = 10
    current_level: str = "beginner"

class BattleBody(BaseModel):
    career_a: str
    career_b: str

class MentorBody(BaseModel):
    message: str
    history: list = []      # [{"role": "user"|"mentor", "text": str}]
    profile: dict = {}      # {"name":..., "degree":..., "skills":...}


@app.get("/api/health")
def health():
    return {"status": "ok", "ai_enabled": ai.has_key()}


# ---------- 1. Career Explorer ----------
@app.post("/api/explore")
def explore(body: CareerBody):
    prompt = f"""You are a career intelligence engine for Indian students and professionals.
Give a complete overview of the career: "{body.career}".
Reply ONLY with JSON in exactly this shape:
{{
  "career": "proper title",
  "overview": "2-3 warm, encouraging sentences about what this career really is",
  "roles": ["5 day-to-day responsibilities"],
  "education": ["3-4 education/entry paths, include non-degree paths if real"],
  "skills": ["6-8 key skills"],
  "salary": {{"entry_inr": "e.g. ₹4–7 LPA", "mid_inr": "...", "senior_inr": "..."}},
  "growth": "1-2 sentences on 5-10 year outlook",
  "companies": ["6 example employers hiring in India/globally"],
  "remote": "1 sentence on remote possibilities",
  "future_outlook": "Growing/Stable/Declining — short reason"
}}"""
    return ai.ask_json(prompt) or fallback.explore(body.career)


# ---------- 2. Degree insights (used at onboarding) ----------
@app.post("/api/degree-insights")
def degree_insights(body: DegreeBody):
    prompt = f"""A student has the degree/background: "{body.degree}".
Their interests: "{body.interests or 'not specified'}".
List realistic career options for them (India-focused, include modern/emerging roles).

CRITICAL RULES:
- Careers MUST belong to this degree's actual field. A B.Com student gets commerce/finance/business
  careers, a BA student gets humanities/media/people careers, a BSc student gets science careers, etc.
- Do NOT default to software/tech careers unless the degree or interests are tech-related.
- No emojis anywhere in the output.

Reply ONLY with JSON:
{{
  "degree": "{body.degree}",
  "core_skills": ["5-6 skills this degree typically builds"],
  "careers": [
    {{"title": "...", "match_reason": "one encouraging sentence why this fits their background",
      "avg_salary_inr": "e.g. Rs 5-12 LPA", "demand": "Very High/High/Medium/Growing"}}
  ]
}}
Give exactly 6 careers from their field, including 2 emerging ones."""
    return ai.ask_json(prompt) or fallback.degree_insights(body.degree)


# ---------- 2b. Degree skills (used by onboarding skill picker) ----------
@app.post("/api/degree-skills")
def degree_skills(body: DegreeBody):
    prompt = f"""A student has the degree/background: "{body.degree}".
List 12 concrete skills that students of THIS SPECIFIC degree typically have or partially have
(academic skills, tools, soft skills). They will rate their confidence in each.

CRITICAL: the skills must match the degree's field. A B.Com student gets accounting/Excel/
taxation-type skills, NOT programming. No emojis.

Reply ONLY with JSON:
{{"degree": "{body.degree}", "skills": ["skill 1", "skill 2", ...]}}
Exactly 12 skills, each 1-4 words, no duplicates."""
    return ai.ask_json(prompt) or fallback.degree_skills(body.degree)


# ---------- 3. Career Match Quiz ----------
@app.post("/api/quiz")
def quiz(body: QuizBody):
    qa = "\n".join(f"- {a.get('question')}: {a.get('answer')}" for a in body.answers)
    prompt = f"""You are a career-matching engine. A user answered a personality quiz:
{qa}
Based on these answers, suggest their best-fit careers.
Reply ONLY with JSON:
{{
  "matches": [
    {{"career": "...", "match_percent": 88,
      "why": "1-2 sentences tied to their specific answers",
      "first_step": "one concrete action they can take this month"}}
  ]
}}
Give exactly 4 matches, sorted by match_percent descending. Be encouraging but honest.
Careers can be from ANY field (business, media, science, design, law, people-roles, tech) —
choose based on their answers, never default to tech. No emojis."""
    return ai.ask_json(prompt) or fallback.quiz(body.answers)


# ---------- 4. Skill Gap Detector ----------
@app.post("/api/skill-gap")
def skill_gap(body: SkillGapBody):
    prompt = f"""A user wants to become: "{body.dream_career}".
Their current skills: "{body.current_skills}".
Analyse the gap. Reply ONLY with JSON:
{{
  "dream_career": "...",
  "have": ["skills from their list that are relevant to the goal"],
  "missing_skills": ["4-6 missing technical skills, most important first"],
  "missing_certs": ["1-2 recognised certifications worth doing"],
  "missing_projects": ["2 portfolio projects that would prove readiness"],
  "gap_score": 55,
  "verdict": "2 encouraging sentences: honest gap size + realistic months to close it"
}}
gap_score: 0 = fully ready, 100 = starting from zero."""
    return ai.ask_json(prompt) or fallback.skill_gap(body.current_skills, body.dream_career)


# ---------- 5. Learning Roadmap Generator ----------
@app.post("/api/roadmap")
def roadmap(body: RoadmapBody):
    prompt = f"""Create a {body.weeks}-week learning roadmap.
Goal: "{body.goal}". Current level: {body.current_level}. Time: {body.hours_per_week} hrs/week.
Reply ONLY with JSON:
{{
  "goal": "...",
  "weeks": [
    {{"week": 1, "focus": "short title", "topics": ["2-3 topics"],
      "project": "small deliverable for the week", "resources": ["2-3 free resources by name"]}}
  ],
  "advice": "2 motivating sentences about how to stick with the plan"
}}
Exactly {body.weeks} week entries. Every week must end with something buildable."""
    return ai.ask_json(prompt) or fallback.roadmap(body.goal, body.weeks)


# ---------- 6. Career Battle ----------
@app.post("/api/battle")
def battle(body: BattleBody):
    prompt = f"""Compare two careers head-to-head: "{body.career_a}" vs "{body.career_b}" (India context).
Reply ONLY with JSON:
{{
  "career_a": "{body.career_a}",
  "career_b": "{body.career_b}",
  "rows": [
    {{"metric": "Average Salary", "a_score": 8, "b_score": 7, "note": "one short sentence"}},
    {{"metric": "Entry Difficulty", "a_score": 6, "b_score": 7, "note": "higher = easier to enter"}},
    {{"metric": "Work-Life Balance", "a_score": 7, "b_score": 6, "note": "..."}},
    {{"metric": "Growth (5-10 yrs)", "a_score": 9, "b_score": 8, "note": "..."}},
    {{"metric": "Remote Friendliness", "a_score": 8, "b_score": 8, "note": "..."}},
    {{"metric": "Competition", "a_score": 5, "b_score": 6, "note": "higher = less crowded"}}
  ],
  "verdict": "2 balanced sentences helping them decide — no absolute winner unless clear"
}}
Scores are 1-10."""
    return ai.ask_json(prompt) or fallback.battle(body.career_a, body.career_b)


# ---------- 7. Global Salary Comparison ----------
@app.post("/api/salary")
def salary(body: CareerBody):
    prompt = f"""Give a global salary comparison for the career: "{body.career}".
Countries: India, USA, Germany, UK, Singapore, Canada.
Reply ONLY with JSON:
{{
  "career": "...",
  "countries": [
    {{"country": "India", "avg_salary_usd": 12000,
      "local": "salary range in local currency", "col_index": 25,
      "note": "one short insight for this country"}}
  ],
  "insight": "2 sentences comparing purchasing power, not just raw numbers"
}}
col_index = cost of living index (NYC = 100). All 6 countries, realistic 2025-26 figures. No emojis."""
    return ai.ask_json(prompt) or fallback.salary(body.career)


# ---------- 8. Hidden Careers ----------
@app.post("/api/hidden-careers")
def hidden_careers(body: DegreeBody):
    prompt = f"""List fascinating careers most students have never heard of.
User background: "{body.degree or 'any'}", interests: "{body.interests or 'any'}".
Reply ONLY with JSON:
{{
  "careers": [
    {{"title": "...",
      "what": "one exciting sentence about what they do",
      "salary_inr": "e.g. Rs 8-25 LPA", "demand": "Very High/High/Growing/Stable/Niche",
      "path": "short path, e.g. Learn X + build Y + join Z"}}
  ]
}}
Exactly 9 careers. Prefer emerging, real, hiring-now roles. At least 5 must relate to their
degree's field (commerce degrees get finance/business hidden roles, arts degrees get media/people
roles, etc.) — do not default to tech. No emojis anywhere."""
    return ai.ask_json(prompt) or fallback.hidden_careers(body.degree)


# ---------- 9. Day in the Life (REAL content via Google Search grounding) ----------
@app.post("/api/day-in-life")
def day_in_life(body: CareerBody):
    prompt = f"""Search Google for REAL "day in the life" content about working as a {body.career}
(prefer India-based creators where available, but include great international ones too).
Find actual YouTube videos and actual blog posts/articles written by real professionals.

Reply ONLY with a JSON object in exactly this shape (no other text):
{{
  "career": "{body.career}",
  "summary": "2 sentences on what a typical day involves, based on what you found",
  "items": [
    {{"type": "video", "title": "the real video title", "creator": "real channel/author name",
      "url": "the real working URL from search results", "summary": "1 sentence on what this shows"}}
  ]
}}
Rules:
- 6 to 8 items, mix of "video" and "blog" types.
- URLs must be REAL links taken from your search results — never invent or guess a URL.
- No emojis."""
    result = ai.ask_json_grounded(prompt)
    return result or fallback.day_in_life(body.career)


# ---------- 10. AI Career Mentor (chat) ----------
@app.post("/api/mentor")
def mentor(body: MentorBody):
    profile = body.profile or {}
    history = "\n".join(f"{m.get('role')}: {m.get('text')}" for m in body.history[-8:])
    prompt = f"""You are Atlas, a warm and honest AI career mentor. Your core belief:
nobody is worthless — everyone has a path, they just haven't mapped it yet.

User profile: name={profile.get('name', 'friend')}, degree={profile.get('degree', 'unknown')}, skills={profile.get('skills', 'unknown')}.

Conversation so far:
{history}

User's new message: "{body.message}"

Reply as the mentor in plain text (no JSON). Be specific and practical, max 150 words,
encouraging but never fake. If they sound lost or down, remind them skills can be built
and show them one concrete next step."""
    reply = ai.ask_text(prompt) or fallback.mentor(body.message)
    return {"reply": reply}
