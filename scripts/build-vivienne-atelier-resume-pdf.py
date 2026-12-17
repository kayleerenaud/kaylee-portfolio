#!/usr/bin/env python3
"""Kaylee's resume tailored for VIVIENNE ATELIER (bridal boutique, 336 Broadway) — part-time role, Dec 2026.
Based on build-costume-resume-pdf.py; adds a Customer Service section (Gospel Volunteers + Chick-fil-A).
Output: public/kaylee-renaud-resume-vivienne-atelier.pdf

Original notes from the costume resume:

A costume-shop-facing cut of the general resume: every costume credit carries
responsibility bullets (pulled verbatim from the CV), plus the three non-costume
jobs that show work history (Jean Doumanian Productions, Camp-of-the-Woods,
Chick-fil-A). Wording is reused verbatim from kaylee-renaud-resume.pdf and
scripts/build-cv-pdf.py -- nothing here is rewritten.

Layout: one page, EB Garamond, a single entry format throughout --
  **Title** · Role                                                        YEAR
  Company · Director / festival note   (italic)
  • responsibility bullets

Re-run after editing CONTENT below:
    PYTHONPATH=/data/home/.local/lib/python3.12/site-packages \
      python3 scripts/build-costume-resume-pdf.py
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from resume_layout import build, REFS

# ── CONTENT ───────────────────────────────────────────────────────────────────
TITLE = "Costume Design · Wardrobe · Customer Service"

EDU_LEFT = ["<b>New York University, Tisch School of the Arts</b>",
            "BFA, Film &amp; Television, Expected May 2027",
            "Concentration in Costume Design"]
EDU_RIGHT = ["<b>Additional Study:</b>",
             "Developing the Dramatic Script · Florence, Italy",
             "Storytelling · Athens, Greece"]

# Every section uses the same shape: (title, role, org, year, [bullets])
COSTUME = [
 ("NYU Costume Shop", "Costume Shop Assistant", "", "New York, NY · 2026–Present",
  ["Garment construction, crafting, and distressing",
   "Costume Loan: organizing and keeping itemized notes for the stock, and leading "
   "appointments to find items for NYU productions"]),
 ("Eurydice", "Costume Designer",
  "NYU Tisch Drama, Experimental Theater Wing · Dir. Elia Monte-Brown", "2026",
  ["Led a costume team from research through construction to production on stage",
   "Budget and receipt tracking"]),
 ("Be All End All", "Costume Designer",
  "Playwrights Horizons · By Jenn Martin · Dir. Delia Dumont", "2026",
  ["Designing and dressing an original play"]),
 ("Sunday in the Park with George", "Costume Consultant",
  "Tisch New Theater · Dir. Clark Worden", "2026",
  ["Concert staging of the Sondheim musical",
   "Designing and pulling from the actors’ own wardrobes"]),
 ("The Melody Goes", "Costume Designer",
  "Short film · Written &amp; dir. Claire Zhang", "2026",
  ["Designed the dystopian officer uniforms and the protagonist’s civilian costume"]),
 ("As You Like It", "Costume Assistant",
  "NYU Classical Studio · Dir. Daniel Spector", "2026",
  ["Assisted under Madison Barnett, mentored by Erin Black",
   "Technical drawings, research, fittings, swatching, and delegating to makers"]),
 ("Knights of the Old Republic, Ep. 2", "Costume Director",
  "The King’s Academy Studio 70 · Dir. Austin Parenti", "2026",
  ["Costume design for original characters",
   "Delegated construction to domestic and international makers"]),
 ("Weightless", "Costume Designer",
  "NYU Intermediate Narrative · Dir. Kevin Sherman", "2026",
  ["Costume design and sourcing for the short sci-fi film"]),
 ("Knights of the Old Republic, Ep. 1", "Costume Re-design &amp; Art Assistant",
  "The King’s Academy Studio 70 · Dir. Austin Parenti", "2025",
  ["Costume re-design for the villain, Davik Kang",
   "Art assistant across costume and props"]),
 ("Costume Consultant", "", "", "2025",
  ["“Anya”: costume &amp; color consultant; five-time award-winning short by Adele Xu",
   "“Sing Me to Sleep”: costume consultant; festival nominee by Pamela Fuller",
   "“Yoko”: costume consultant; a short film by Josh Li"]),
 ("Like Mother", "Costume Designer &amp; Fabricator",
  "NYU · Manhattan Film Festival Nominee · Dir. Ziyan Zheng", "2024",
  ["Costume design and construction for the short film",
   "Official Selection: Manhattan Film Festival &amp; Fusion Film Festival"]),
]

WARDROBE = [
 ("New York Theater Ballet", "Wardrobe Intern", "", "New York, NY · 2024",
  ["Performed costume alterations and repairs for ballet productions",
   "Assisted with organization, packing, and maintenance of wardrobe inventory"]),
]

TRAINING = [
 ("Costume Techniques", "Construction, Dyeing &amp; Distressing", "", "2026",
  ["Permanent and temporary dyeing and distressing techniques",
   "Draping and pattern drafting",
   "Technical illustration and construction research"]),
 ("Costume Design Thesis", "Costume Design Student", "", "2025",
  ["Concept, research, paperwork, and designs for Peter and the Starcatcher by Rick Elice"]),
]

SERVICE = [
 ("Chick-fil-A", "Front of House", "", "Albany &amp; New York, NY · 2025",
  ["Fast-paced, customer-forward environment with a focus on going the extra mile",
   "Featured in official Chick-fil-A training videos for customer service etiquette"]),
 ("Gospel Volunteers, Camp-of-the-Woods", "Waitress &amp; Digital Media Tech", "", "Speculator, NY · 2023–2024",
  ["Customer Service Certified through Gospel Volunteers",
   "Waitress: served guests in a fast-paced family dining hall; OSHA trained",
   "Digital Media Tech: directed video coverage for live productions and seminars, "
   "and produced marketing photography"]),
]

SKILLS = [
 ("Costume", "Costume Design · Garment Construction · Draping &amp; pattern drafting · Technical Illustration · "
             "Fabric dyeing &amp; distressing"),
 ("Software", "Procreate · Final Draft · Adobe Premiere Pro · Lightroom · Pro Tools · "
              "Google Workspace · AI Integration"),
 ("Client Care", "Customer Service Certified · Fittings · Alterations &amp; repairs · Budget and receipt tracking"),
]

# screen-legible sans (Figtree, same face as kayleerenaud.com) -- Kaylee, Dec 2026
EXTRA = """
.ttl { font-weight:650; } .rn { font-weight:650; } h2 { font-weight:700; font-size:8.6pt; }
h1 { font-weight:600; letter-spacing:-.01em; white-space:nowrap; }
.org, .rr, .rc, .contact, .contact a, .subtitle { color:#3d3631; }
.org { font-size:8.4pt; } .edu { font-size:8.6pt; }
.yr { color:#544b45; font-size:8.2pt; }
.skill .k { font-style:normal; font-weight:650; font-size:8.4pt; }
"""

build(
    "kaylee-renaud-resume-vivienne-atelier.pdf",
    TITLE,
    EDU_LEFT, EDU_RIGHT,
    [("Costume &amp; Wardrobe Experience", COSTUME + WARDROBE),
     ("Customer Service Experience", SERVICE),
     ("Costume Training", TRAINING)],
    SKILLS,
    font="figtree", extra_css=EXTRA,
    fs=8.6, lh=1.08, entry_gap=".08em", h2_margin=".32em 0 .12em",
    page_margin="0.34in 0.6in 0.15in",
    refs=[r for r in REFS if 'Doumanian' not in r[1]],   # keep the Chick-fil-A operator: a customer-service reference fits this job
)
