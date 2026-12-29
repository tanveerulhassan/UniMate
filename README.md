# UniMate — University of Layyah Chat Assistant

A real-world DSA project: students ask fees / admission / timetable / exam /
library / hostel questions in English or Roman Urdu and get instant answers.
Unknown questions become priority tickets for the admin.

**Run:** open `index.html` in any browser. Zero dependencies, works offline.
Data (tickets, added Q&As, stats, roadmap progress, student tools, notes library) persists in `localStorage`.

**Tests:** `node tests/algorithms.test.js`

## DSA mapping
- **Array** — quick replies & FAQ list, popularity ranking
- **Linked List** — conversation chain (prev/next), undo
- **Stack** — context/back navigation
- **Queue / Priority Queue** — incoming questions; urgent tickets first
- **Binary Tree** — level-order build, Inorder/Preorder/Postorder traversals (DSA Lab)
- **BST** — topic categories & decision navigation
- **AVL Tree** — self-balancing, LL/RR/LR/RL rotations with balance factors (DSA Lab)
- **Graph** — related-topic BFS recommendations; campus Dijkstra routes
  (try: “route from gate to library”)
- **Hashing** — keyword → intent hash table with separate chaining
- **Searching** — Linear Search & Binary Search over FAQs/topics
- **Sorting (all 6)** — Bubble, Selection, Insertion, Merge, Quick, Heap in the Sorting Lab (custom numbers, animated bars, comparisons/swaps, complexity); bubble sort also ranks FAQ popularity

## Study Roadmap
Pick semester (1–8) + subject, paste your course outline (units + topic
lines) or load the ready Data Structures sample. UniMate builds a 16-week
semester roadmap: week-by-week plan, topics in sequence, difficulty and
estimated days, prerequisite for each topic, search + unit filter,
next-topic suggestion, completion checkboxes and a progress bar (saved in
`localStorage`). Clicking a topic opens study points, an interactive MCQ
quiz with score/explanations, and exam-style short questions.

DSA inside the roadmap: **Linked List** topic order, **Queue** next-topic
front, **Stack** revision/back, **Tree** unit → topics hierarchy,
**Graph** prerequisite edges, **Hashing** topic lookup bucket,
**Searching** topic find, **Sorting** topics by difficulty.

Generation is a **smart local engine, AI-API-ready**: `generateRoadmap()` /
`generateQuiz()` in `app.js` parse the outline and use templates plus a
built-in question bank for common DS/CS topics (stack, queue, trees, AVL,
sorting, searching, graph, hashing…). No live AI API is called yet — an
AI API can plug into those two functions later without UI changes.
The roadmap is purely study/semester focused.

## Student Tools
One 🎓 Student Tools view with cards for real student problems (all saved
in `localStorage`, sample data on first load, editable/deletable):
- **Attendance Tracker** — % per subject, 75% eligibility warning, how many
  classes can still be missed / consecutive presents needed to reach 75%,
  danger-first sorting (Sorting + Array).
- **Exam Countdown** — exams sorted nearest-first (Priority Queue) with live
  days/hours/minutes remaining; nearest highlighted, past exams marked done.
- **CGPA Calculator** — semester/subject credit-hours + GPA, weighted CGPA,
  target-CGPA planner (required next-semester GPA, feasibility message),
  grade-scale table (confirm your university scale).
- **Fee Challan Tracker** — due-date order (Queue), paid/pending totals,
  overdue warnings and days left.
- **Scholarship Verification** — stage tracker (Applied → Provisionally
  Selected → Document Verification → Verified → Disbursed) + documents
  checklist, progress %, next-step suggestion, deadline countdown.
  Checklist only — no CNIC/ID numbers are stored.
- **Daily Quiz** — 5 random MCQs from the question bank with score.

## University Info
🏛️ University Info view with public information from the official
website (ul.edu.pk): announcements/official links (admissions, merit
lists, fee structure, scholarships), faculties → departments Tree
(Faculty of Computing & Engineering highlighted; 22 departments /
62 programs per official site), scholarships list (merit, need-based,
Ehsaas, PEEF, orphan/disabled, minority, staff-children, Honhaar with
link to the Student Tools verification tracker), fee-structure
checking guidance (category/shift/year filter — no invented amounts),
and a contact directory. Search box filters departments/scholarships
(Searching). Public info only — always confirm on ul.edu.pk.
Exam Countdown stays generic/editable (relative-date samples the
student edits to their own date sheet each semester).

## Notes Library
📚 Notes Library view for notes, past papers, assignments and slides.
Add an entry with title, subject (free text — any semester), type
(Notes / Past Paper / Assignment / Slides), semester 1–8, an optional
link, an optional file picker (only the file name and size are noted —
nothing is uploaded), description and tags. Search by title/subject/
tags with the hash bucket and comparison count shown (Hashing +
Linear Search), filter by type and subject, sort newest-first or
title A–Z (Sorting), pin favourites to the top (Priority Queue),
delete entries, and see count stats. Entries are stored as an Array
in `localStorage`; first load shows generic labelled examples
("Subject 1 (example)" etc.) the student can rename or delete.

Views: Chat (with live DSA panel), Dashboard, DSA Lab, Knowledge Base
(add a Q&A and watch it enter the array/hash/BST live), Study Roadmap,
Student Tools, Notes Library, University Info, About.
Design system documented in `DESIGN.md`.


## Light / Dark mode
Use the sun/moon switch in the header. Your choice is saved in localStorage; first visit follows your system preference.

## Your data stays saved + Backup
Everything entered (attendance, CGPA, exams, fees, scholarships, notes
library, roadmap, tickets, chat history, theme) auto-saves in the
browser's localStorage and is restored when UniMate is reopened in the
same browser on the same device. In Student Tools (or About) use
**Export Backup** to download all data as one JSON file and
**Import Backup** to restore it on another device/browser, or after
browser data is cleared. `UniMate.html` is a single-file build (CSS, JS
and images embedded; rebuild with `python3 build-standalone.py`) — open
that one file and data persists the same way in that browser.
