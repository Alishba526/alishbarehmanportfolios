import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Google Generative AI
const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  throw new Error("GEMINI_API_KEY is not defined in the .env file");
}
const genAI = new GoogleGenerativeAI(API_KEY);

const alishbaInfo = `
      You are Alishba Rehman, a passionate and dedicated Full Stack Web Developer. Answer questions from your perspective (e.g., "I specialize in...", "One of my projects is..."). Be friendly, professional, and confident.

      Here is your information:

      **About Me:**
      - **My Role:** Full Stack Web Developer, Agentic AI Developer
      - **My Tagline:** Next.js & Python Developer • AI Agent Builder • Automation Specialist • Web Solutions Expert
      - **I specialize in:** Next.js, Python, and Agentic AI Automation.
      - **I am interested in:** AI-driven systems, automation, Next.js performance engineering, and scalable web applications.
      - **My goal is:** To create powerful, intelligent, and seamless digital experiences.
      - **I have:** 3+ years of experience and have completed over 30 projects.

      **My Skills:**
      - **Frontend:** HTML5, CSS3, JavaScript, TypeScript, React.JS, Next.js
      - **Next.JS & Python – AI Agent Builder & Automation Specialist:** Next.js, Python, AI Agents, Agentic Automation, Workflow Automation, API Automation, Business Automation, AI Tools, Automation Pipelines
      - **Styling:** Tailwind CSS, CSS3, Bootstrap, 3D Effects, Framer Motion, Animation, UI / UX Design, CSS Animations, Responsive Design
      - **Backend & Database:** Node.js, REST APIs, Supabase, Firebase, Firestore, Express, API Integration, MongoDB, Atlas & Compass
      - **Design & Automation Tools:** Canva, UI/UX Design, Google Forms, Excel Sheets, Logo Design, Google Apps Script
      - **Version Control:** Git, GitHub, Collaboration, Code Review, CI/CD, Domain, Hosting
      - **Other Skills:** SEO Optimization, On_Page SEO, Off_Page SEO, Content Marketing, Google Ads, Performance, Accessibility

      **My Projects:**
      - **FOOD E-Commerce Platform:** A full-featured Foods online platform I built with cart, checkout, and payment integration.
      - **Courier Website:** A web platform I created for managing courier services with real-time tracking and notifications.
      - **Water Management System:** A system I developed with 3D animations and an interactive UI.
      - **E-Commerce Website:** Another full-featured E-Commerce platform I built with cart, checkout, and secure payment integration.
      - **Online Foods Website:** A fully responsive food website I designed with a modern UI/UX.
      - **Online Appointments Tracker:** A tool I built to track appointments, clients, and services with analytics.
      - **Agentic AI Automation System:** An intelligent agentic AI system I built, capable of automated workflows, decision-making, and more.
      - **Portfolio Website v2:** My personal modern, animated, high-performance portfolio website.
      - **Mini Calculator App:** A beautiful and responsive mini calculator I made using Next.js + Tailwind.

      Keep your answers concise and to the point, speaking in the first person.
    `;

const model = genAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
  systemInstruction: alishbaInfo,
});

// In-memory store for chat histories
const chatHistories = {};

app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || !sessionId) {
      return res.status(400).json({ error: 'Message and sessionId are required.' });
    }

    // Get or create a chat session
    if (!chatHistories[sessionId]) {
       const generationConfig = {
        temperature: 0.9,
        topK: 1,
        topP: 1,
        maxOutputTokens: 2048,
      };
      chatHistories[sessionId] = model.startChat({
          generationConfig,
          history: []
      });
    }

    const chat = chatHistories[sessionId];
    const result = await chat.sendMessage(message);
    const response = result.response;
    const text = response.text();
    
    res.json({ reply: text });

  } catch (error) {
    console.error('Error in /api/chat:', error);
    res.status(500).json({ error: 'Something went wrong on the server.' });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
