# Interactive Quiz Application with Score Tracking

Mini project for **CS-504 (A) Internet & Web Technology**, Chameli Devi Group of Institutions, Indore (M.P.).

**Team (Group 6):** Akshata Ranpise, Akshita Gupta, Bhumi Jethani
**Guide:** Mr. Dayanand Yadav

A web-based quiz with timed questions, instant feedback, score tracking and a top-10 leaderboard.

## Tech stack
HTML5, CSS3, JavaScript (ES6), PHP 7.4+, MySQL 5.7+

## Setup
1. Install XAMPP and start Apache and MySQL.
2. Copy this folder into `htdocs/quiz`.
3. In phpMyAdmin, run `schema.sql`.
4. Open `http://localhost/quiz/index.html`.

## Files
| File | Purpose |
| --- | --- |
| index.html, style.css | Screens and styling |
| script.js | Questions, timer, scoring, Fetch API calls |
| db.php, save_score.php, get_scores.php | Database connection, save and read scores |
| schema.sql | Database and table creation |
