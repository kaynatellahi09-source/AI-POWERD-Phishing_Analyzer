 # SecureInbox AI

## AI-Powered Gmail Phishing Analyzer

 AI-Powered Gmail Phishing Analyzer is a full-stack web application that analyzes Gmail emails and detects potential phishing attempts using **rule-based detection** and **AI-powered analysis**.

The system fetches emails from Gmail, analyzes their content and metadata, calculates a phishing risk score, and displays the results through an interactive security dashboard.

## Features

- User registration and login
- JWT-based authentication
- Gmail connection using IMAP and App Password
- Automatic email fetching
- Rule-based phishing detection
- AI-powered email analysis using Groq
- Phishing risk score and risk level
- Detailed reasons for suspicious emails
- Search, filter, and sort emails
- Email details and analysis
- Security analytics and statistics
- Interactive dashboard

## Technology Stack

**Frontend**
- React
- Vite
- Tailwind CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB

**Authentication**
- JWT

**AI**
- Groq API

**Email Integration**
- Gmail IMAP
- Gmail App Password

## How It Works

```text
Gmail
  ↓
Email Fetching
  ↓
Rule-Based Analysis
  ↓
Groq AI Analysis
  ↓
Combined Risk Score
  ↓
MongoDB
  ↓
Security Dashboard
