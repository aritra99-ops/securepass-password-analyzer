
# SecurePass — Password Analyzer

SecurePass is a browser-based cybersecurity tool designed
to evaluate password strength, identify common weaknesses,
and encourage secure password practices.

Developed as part of the Pinnacle Labs Cybersecurity
Internship Program, December 2026.

## Features

- Real-time password strength analysis
- Dynamic, colour-coded strength indicator
- Password complexity validation
- Common password and pattern detection
- Security recommendations
- Cryptographically secure password generator
- Password visibility toggle
- Clipboard support
- Responsive dark-themed interface
- Local password processing

## Technologies Used

- HTML5 — Application structure
- CSS3 — Responsive user interface
- JavaScript — Password analysis and functionality
- Web Crypto API — Secure random password generation

## How It Works

SecurePass evaluates passwords based on length, character
variety, common passwords and predictable patterns.

The application classifies passwords into four categories:

- Weak
- Medium
- Strong
- Very Strong

The password generator uses crypto.getRandomValues()
to generate random 20-character passwords.

## Privacy and Security

Password analysis is performed locally in the browser.
The application does not send passwords to a server
or save them in persistent application storage.

The strength rating is heuristic-based and does not
guarantee protection against every password attack.

## Project Structure

    password-analyzer/
    ├── index.html
    ├── style.css
    ├── script.js
    └── README.md

## Running Locally

1. Download or clone the repository.
2. Open the project folder in VS Code.
3. Run the following command in the terminal:

       python3 -m http.server 8000

4. Open http://localhost:8000 in your browser.

## Learning Outcomes

- Password security fundamentals
- Client-side input validation
- Cryptographically secure random generation
- JavaScript DOM manipulation
- Responsive web development
- Privacy-focused application design

## Developer

**Aritra Mandal**

B.Tech — Computer Science and Engineering

## Internship

**Organization:** Pinnacle Labs

**Domain:** Cybersecurity

**Project:** Password Analyzer

**Session:** December 2026

---

Developed for educational and cybersecurity awareness purposes.
