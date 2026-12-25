Study Focus & Pomodoro Logger

A lightweight, zero-backend Pomodoro timer and study tracker built with Vanilla JavaScript that logs focus sessions by subject and visualizes 7-day consistency.
Live Demo: angkonpaul.github.io/study-focus-logger

Features

• Focus & Break Modes: Switch between a 25-minute deep work timer and a 5-minute break timer with live tab title updates.
• Subject Tagging: Tag each study block by course or topic (e.g., DSA, Calculus, Python).
• Automatic Local Persistence: Saves completed focus sessions in localStorage with date stamps—no account or backend required.
• Last 7 Days Summary: Automatically aggregates study minutes per subject over the past week into visual progress bars.

Tech Stack

• Structure: Semantic HTML5
• Styling: CSS3 (Custom properties, Flexbox, responsive dark UI)
• Logic & Storage: Vanilla JavaScript (ES6+), Web localStorage API
• Hosting: GitHub Pages

Project Structure

Show Code
Download diagram SVG

Run Locally

1. Clone the repository:bash
git clone https://github.com/angkon-lab/study-focus-logger.git
Use code with caution.
2. Open the project folder and launch index.html directly in any browser (or use VS Code Live Server).

What I Learned

• Managing interval timers cleanly (setInterval / clearInterval) without duplicate timer bugs.
• Storing, filtering, and aggregating structured JSON data in browser localStorage.
• Dynamically rendering DOM elements and calculating relative progress bar percentages in Vanilla JS.

Future Improvements

• [ ] Add custom timer duration inputs (e.g., 50/10 blocks).
• [ ] Export study history to a downloadable .csv file.
• [ ] Add an audio chime when a session finishes.
