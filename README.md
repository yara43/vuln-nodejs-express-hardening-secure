# A vulnerable Express.js + Node.js API and Frontend
### 

# Warning
This application is not intended for production. It was heavily influenced by real life code.

USE WITH CAUTION

## Quick Start with docker

1. Install Docker
2. Run docker `pull sirappsec/nodejs-vulnerable-app`
Run `docker run --rm -p 5000:5000 sirappsec/nodejs-vulnerable-app`
3. Browse to http://localhost:3000 (on macOS and Windows browse to http://192.168.99.100:3000 if you are using docker-machine instead of the native docker installation)

## Quick Start with npm
```bash
git clone https://github.com/SirAppSec/vuln-node.js-express.js-app.git
cd vuln-node.js-express.js-app
npm install
npm install nodemon
npm run dev

```
# Purpose
1. Test your skills, try to pentest and find the vulnerabilities
2. Use to Asses DAST/SAST tools for Node.js/Express.js applications
3. Learn how not to write code

# Advantages over NodeGoat
While NodeGoat cover mostly OWASP Top 10(inc SSRF and ReDos). This project have more vulnerabilities, multiple exploit chains and other weaknesses like low hanging fruits that are commonly found in production and enterprise level applications.

# Vulnerabilities/Weaknesses
* Sql injection
* Business Logic
* XXE - XML External Entity
* RCE - Remote Code Execution
* Session Fixation
* Improper Password Strength Controls
* Hard Coded Secrets
* Insufficient Randomness
* Path Traversal
* Privileged Interface Exposure
* Leftover Debug Code
* Authentication Credentials In URL
* Insecure OTP/2FA/MFA
* Vertical Privilege escalation
* Horizontal Privilege escalation
* Insecure Object Deserialization
* CSRF - Cross Site Request Forgery
* SSRF - Server Side Request Forgery)
* Click Jacking / Lack of Security Headers
* Insecure Redirect
* Vulnerable and Outdated Components (Probably, lol)
* Forced Browsing
* Password Hash With Insufficient Computational Effort
* Excessive data exposure
* PII Leak - Personal Identifiable Information Exposure
* BOLA - Broken Object Level Authorization
* Broken user Authentication
* Mass Assignment
* User Enumeration
* Improper Asset management 
* Broken Function Level
* IDOR - Insecure Direct Object References
* DOS - Denial of Service
* ReDoS - Regular Expression Denial Of Service
* Insufficient Logging & Monitoring 
* Insecure JWT Implementation
* Uverified JWT manipulation
* JWT Secret Key Brute Force
* Template injection (SSTI)
* Reflected+ Stored XSS - Cross Site Scripting

## Todo
* Insecure TLS Validation 
* Arbitrary file writes
* Type Confusion
* Prototype pollution
* Log injection
* Host header poisoning
* Encryption vulnerabilities
* Trust boundary violations
* Web Socket Security
* NoSQL Injection
* JSON Hijacking

# How to Start
`docker-compose up`
or nativaly
`npm run dev`

# Docs
The swagger docs clearly state the type of vulnerability/exploitation method
As expected, only some methods require authentication/authorization, mostly for the sake of brevity, although the most common (IMO) auth vulnerabilities are present in the application.
<img width="832" alt="image" src="https://user-images.githubusercontent.com/89794666/182978736-72471ed2-eaf6-41e2-8af4-9122ea21db4e.png">
<img width="1024" alt="image" src="https://user-images.githubusercontent.com/89794666/182978784-677e3f7c-ba57-4683-b7cd-523f68a7ec28.png">


Access the api from http://localhost:5000/api-docs

# Easter Eggs
Try to find deleted passwords and files in the repository.

You can also try to look for logic that breaks the application.


# License
This repository is free to use as is without any limitations

the lorem impsum theme is free from https://themewagon.com/themes/free-responsive-bootstrap-5-html5-admin-template-sneat/

# Refs
https://owasp.org/www-project-api-security/
https://www.shiftleft.io/blog/node.js-vulnerability-cheatsheet/
https://snyk.io/blog/remediate-javascript-type-confusion-bypassed-input-validation/
https://github.com/snoopysecurity/dvws-node/wiki
https://medium.com/@chaudharyaditya/insecure-deserialization-3035c6b5766e
https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options
https://hackernoon.com/secure-sessions-in-javascript-forking-express-session-to-improve-security-s62c35mk
https://github.com/expressjs/session/issues/158
https://javascript.plainenglish.io/create-otp-based-user-sign-up-using-node-js-cc4defc54123
https://jwt.io/
https://www.bezkoder.com/node-js-jwt-authentication-mysql/
https://stackoverflow.com/questions/5823722/how-to-serve-an-image-using-nodejs
https://expressjs.com/en/4x/api.html
https://www.synack.com/blog/a-deep-dive-into-xxe-injection/
https://www.exploit-db.com/docs/english/41397-injecting-sqlite-database-based-applications.pdf
https://brikev.github.io/express-jsdoc-swagger-docs/#/README
https://app-sec.gitbook.io/application-security/node.js-+-express.js-security-best-practices

# Academic References
This repository has been referenced in the academic research paper:

Title: DeepCode AI Fix: Fixing Security Vulnerabilities with Large Language Models
Authors: Berabi, et al.
Published on: arXiv, February 2024
https://arxiv.org/pdf/2402.13291v1

The paper explores the use of Large Language Models to automatically detect and fix security vulnerabilities. Our project is cited as a case study in demonstrating real-world examples of vulnerable applications and their mitigations.


# Full-Spectrum Web App Hardening – Vulnerable Node.js + Express App

## 1. Project Overview

This repository contains a deliberately vulnerable **Node.js + Express** web application used for the **“Full-Spectrum Web App Hardening”** project (Faculty of Computers and Data Science – Fall 2025 – Cybersecurity Program).

During the project, I:

- Discovered runtime vulnerabilities with **DAST** (OWASP ZAP + manual Postman attacks).
- Mapped them to **OWASP Top 10** categories.
- Confirmed them in code using **Semgrep** (SAST).
- Wrote **custom Semgrep rules** for my own bug patterns.
- Fixed the vulnerabilities and re-ran both **DAST** and **Semgrep**.
- (Bonus) Captured traffic and analyzed it in **Splunk**.

This repo now contains:

- Backend source (`src/`) and router files under `src/router/routes/`.
- Template files under `src/templates/`.
- Custom Semgrep rules in `semgrep-rules/`.
- An example environment configuration in `.env.example`.

---

## 2. How to Install & Run the App

### 2.1. Prerequisites

- Node.js (v16+ recommended)
- npm
- Git

### 2.2. Clone the Repository

If needed:

```bash
git clone <your-repo-url>
cd vuln-node.js-express.js-app
2.3. Install Dependencies
npm install

2.4. Environment Configuration

Copy the example environment file:

cp .env.example .env


On Windows PowerShell you can use:

copy .env.example .env


Open .env and fill in real values for your local environment, e.g.:

PORT=5000
JWT_SECRET=SuperSecretLocalKey123
DB_PATH=./db/database.sqlite
NODE_ENV=development


Important: .env is NOT committed to Git.
Only .env.example is included for reference.

2.5. Start the Application

You can run the backend server with:

npm start


or directly:

node src/server.js


The app listens on:

http://localhost:5000

3. Example DAST Usage (OWASP ZAP)

During the project, I used OWASP ZAP to perform DAST against this app.

3.1. ZAP Setup

Start the Node.js app locally on http://localhost:5000.

Open OWASP ZAP.

Configure the browser proxy (e.g., localhost:8080) to send traffic through ZAP.

Start with:

Manual Explore using the browser.

Or Spider / OpenAPI / Passive Scan as needed.

3.2. Example ZAP Attack Flows

Some of the endpoints I tested:

SQL injection attempts on:

GET /v1/search/:filter/:query
e.g. /v1/search/name/test' OR 1=1--


Path traversal on:

GET /v1/beer-pic/?picture=../.env


Open redirect on:

GET /v1/redi?url=http://evil.com


Authentication and JWT-related behavior on:

POST /v1/login
GET  /v1/profile


I used ZAP to record and replay these requests, and to confirm that after the fixes:

Dangerous payloads are rejected or sanitized.

Sensitive files are no longer exposed.

Open redirects are blocked.

4. Running Semgrep – Base Rules

For SAST, I used Semgrep in two ways:

With a built-in security ruleset.

With my own custom rules (see semgrep-rules/).

4.1. Run Semgrep with Base Security Rules

From the project root:

semgrep --config "p/security-audit" --error .


This will:

Scan JavaScript and other project files.

Report security findings from the p/security-audit rule pack.

Exit with a non-zero code if blocking issues are found (because of --error).

Previously, this command reported issues such as:

Hard-coded secrets.

Insecure redirects.

XSS-related template misuse.

After my fixes, the number of findings was reduced (for example, from 16 down to 8) and the remaining ones are either:

Out-of-scope for the current assignment, or

Template-related issues not directly in the Node.js API layer.

5. Running Semgrep – Custom Rules

My custom rules live in the semgrep-rules/ directory:

semgrep-rules/jwt-hardcoded-secret.yml

semgrep-rules/path-traversal-beer-pic.yml

semgrep-rules/sql-injection-search.yml

semgrep-rules/open-redirect.yml

5.1. Run Custom Semgrep Rules on Key Routes

To run only my custom rules against the main vulnerable routes:

semgrep --config ./semgrep-rules --error \
  src/router/routes/order.js \
  src/router/routes/system.js \
  src/router/routes/user.js


Before applying fixes, these rules reported:

yara-jwt-hardcoded-supersecret

Hard-coded JWT secret "SuperSecret" in src/router/routes/user.js.

yara-sql-injection-search

Dynamic SQL query built with string concatenation in /v1/search/:filter/:query.

yara-path-traversal-beer-pic

Path traversal in /v1/beer-pic/ using req.query.picture directly.

yara-open-redirect-url

Open redirect in /v1/redi using req.query.url inside res.redirect(url).

After implementing secure patterns:

Using config.JWT_SECRET loaded from .env.

Replacing string-concatenated SQL with ORM-based queries and allow-listed fields.

Validating and constraining file paths to a safe uploads directory.

Validating redirect targets and applying a host allow-list.

…the same command now returns:

Findings: 0 (0 blocking)


This shows that:

My custom rules still run successfully.

The vulnerable patterns are no longer present in the fixed code.

6. Project Structure

A simplified view of the important parts of this repository:

vuln-node.js-express.js-app/
├─ src/
│  ├─ server.js
│  ├─ router/
│  │  └─ routes/
│  │     ├─ order.js
│  │     ├─ system.js
│  │     └─ user.js
│  └─ templates/
│     ├─ auth-login-basic.html
│     ├─ beer.html
│     └─ ...
├─ semgrep-rules/
│  ├─ jwt-hardcoded-secret.yml
│  ├─ path-traversal-beer-pic.yml
│  ├─ sql-injection-search.yml
│  └─ open-redirect.yml
├─ .env.example
├─ package.json
├─ package-lock.json
└─ README.md

7. How to Reproduce My Security Work
7.1. DAST (ZAP / Postman)

Start the app (npm start).

Use Postman or ZAP to replay:

SQL injection payloads on /v1/search/:filter/:query.

Path traversal attempts on /v1/beer-pic/.

Open redirect attempts on /v1/redi.

Login and JWT flows on /v1/login and protected routes.

Confirm that dangerous inputs now:

Return 400/403, or

Return 200 with sanitized/empty results and no sensitive leakage.

7.2. SAST (Semgrep)

Run p/security-audit on the whole repo:

semgrep --config "p/security-audit" --error .


Run my custom rules:

semgrep --config ./semgrep-rules --error \
  src/router/routes/order.js \
  src/router/routes/system.js \
  src/router/routes/user.js
