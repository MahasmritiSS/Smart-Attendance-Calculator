# 📋 PROJECT REQUIREMENTS DOCUMENT (PRD)

## Role
You are a Senior Full-Stack Developer, UI/UX Designer, and Software Architect.

## Project Overview
Build a premium full-stack web application called Smart Attendance Guardian.

### Tech Stack
Frontend:
- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

Backend:
- Node.js
- Express.js REST API

---

## Requirements

### Core Features
- Total Classes Held input
- Classes Attended input
- Remaining Classes input
- Calculate Attendance button
- Current Attendance Percentage display (2 decimal places)
- Predicted Final Attendance Percentage display
- Circular Progress Indicator
- Validation for invalid inputs
- Red Warning Card if attendance is below 75%
- Green Success Card if attendance is 75% or above
- Calculate additional classes required to reach 75%
- Confetti animation when attendance exceeds 90%

### Validation Rules
- Total Classes Held must be greater than 0
- Classes Attended cannot be negative
- Remaining Classes cannot be negative
- Classes Attended cannot exceed Total Classes Held
- Show user-friendly error messages

---

## Attendance Calculation Logic

### Current Attendance Formula

Attendance Percentage =

(Classes Attended / Total Classes Held) × 100

### Example 1

Total Classes Held = 100
Classes Attended = 80

Attendance % = (80 / 100) × 100

Result = 80%

### Example 2

Total Classes Held = 120
Classes Attended = 78

Attendance % = (78 / 120) × 100

Result = 65%

---

## Attendance Status Logic

If Attendance < 75%

→ Show Red Warning Card

Message:

"Attendance Shortage! Maintain at least 75% attendance."

If Attendance ≥ 75%

→ Show Green Success Card

Message:

"Great! Attendance requirement achieved."

---

## Additional Classes Required Logic

When attendance is below 75%, calculate the number of consecutive classes required to reach 75%.

Formula:

(Attended + X) / (Total + X) = 0.75

Solve:

X = ceil((0.75 × Total - Attended) / 0.25)

### Example

Total Classes = 100
Attended = 60

X = ceil((75 - 60) / 0.25)

X = 60

Output:

"You need to attend 60 more consecutive classes to reach 75% attendance."

---

## Future Attendance Prediction Logic

Calculate the maximum possible attendance percentage if the student attends all remaining classes.

### Formula

Predicted Attendance % =

((Classes Attended + Remaining Classes) /
(Total Classes Held + Remaining Classes)) × 100

### Example 1

Total Classes Held = 100
Classes Attended = 80
Remaining Classes = 20

Predicted Attendance % =

((80 + 20) / (100 + 20)) × 100

= 83.33%

Output:

"If you attend all remaining classes, your final attendance will be 83.33%."

### Example 2

Total Classes Held = 100
Classes Attended = 50
Remaining Classes = 10

Predicted Attendance % =

((50 + 10) / (100 + 10)) × 100

= 54.55%

Output:

"Even if you attend all remaining classes, you may not reach 75% attendance."

### Eligibility Prediction

If Predicted Attendance ≥ 75%

Show:

"Good News! You can still maintain the required attendance."

If Predicted Attendance < 75%

Show:

"Even if you attend all remaining classes, you may not reach 75% attendance."

---

## UI Theme (DO NOT CHANGE)

- Futuristic Student Dashboard
- Dark Gradient Background
- Glassmorphism UI
- Neon Blue and Purple Accents
- Smooth Animations
- Mobile-First Responsive Design
- Premium SaaS-Quality Appearance

### UI Enhancements
- Animated Hero Section
- Glassmorphism Cards
- Interactive Circular Progress Ring
- Smooth Hover Effects
- Gradient Buttons
- Real-Time Result Updates
- Confetti for High Attendance
- Professional Dashboard Layout
- Modern Typography
- Faculty-Impressive Visual Design

---

## Development Requirements

- Clean folder structure
- Reusable components
- Production-ready code
- Frontend and Backend integration
- Modern UI suitable for project demonstrations
- Generate complete implementation
- Do not ask questions
- Do not change the theme
- Implement all formulas exactly as specified
- Deliver a professional, visually stunning application that feels like a real startup product rather than a basic attendance calculator.