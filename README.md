# AI Car Buying Assistant (India)

A modern, full-stack Next.js web application designed to help Indian car buyers transition from **"I don't know which car to buy"** to a **confident shortlist** of the best cars based on their budget, family size, usage pattern, fuel preference, and priorities.

Inspired by premium Indian automobile marketplaces like **CarDekho**, the application is customized specifically for Indian consumer behaviors, terminology, and market conditions.

---

## 1. What did you build and why? What did you deliberately cut?

### What Was Built & Why:
- **Deterministic Scoring Engine (`src/lib/recommendation.ts`)**: 
  - **Why**: Evaluating and ranking cars is a mathematical computation. If delegated to an LLM, the ranking would be susceptible to hallucinations (e.g., scoring a car higher than the budget limit), inconsistency, and high API latency.
  - **How**: We filter and score every car in pure TypeScript. The score is computed using explicit weights based on pricing (Lakhs INR), safety rating (GNCAP stars), mileage (kmpl), seating, running costs, and priorities.
- **Ask AI Natural Language Search & Auto-Fill Form**:
  - **Why**: Buyers often don't know technical values but can describe their lifestyle (e.g., *"family of 5, mostly city driving, safety first"*).
  - **How**: Gemini parses the search text into structured preferences. We also implemented a **local regex NLU parser** as a fallback so the feature works offline/without an API key.
- **Gemini AI Consultant Match Verdicts**:
  - **Why**: Buyers need simple, personalized explainability.
  - **How**: Gemini acts as a consultant, explaining why each car suits them in friendly local vocabulary (e.g., "potholes", "fuel bills") and drafting dynamic Pros, Cons, and Segment Comparisons. A high-fidelity local template engine runs as fallback.
- **Saved Shortlist & Portal Comparison (`/compare`)**:
  - **Why**: Confused buyers need to visually contrast specifications of their top choices.
  - **How**: Persistent shortlist drawer stored locally (`localStorage`) with stats (average budget, fuel split), linking to a side-by-side spec comparison table for up to 4 cars.
- **Stretch Feature: Follow-Up AI Chat**:
  - **Why**: Buyers have specific follow-up comparisons (e.g., *"Which has cheaper spare parts?"*).
  - **How**: Chat box using the selected cars' specs, pros, and cons as context for Gemini.

### What Was Deliberately Cut:
- **Centralized Databases & User Authentication**: Using `localStorage` allowed us to deliver a zero-login, instant saved-shortlist capability that works out of the box in under 2 minutes.
- **RTO Road Taxes & Insurance Computations**: RTO road tax and registration fees vary heavily by Indian states. We restricted filters to uniform ex-showroom prices (Lakhs INR) to keep scores predictable.

---

## 2. What’s your tech stack and why did you pick it?

- **Next.js 16.2 (App Router) & React 19**:
  - **Why**: Next.js is the industry standard for full-stack React. It provides seamless App Router API routes, fast server rendering, and hot-reloading dev servers for rapid prototyping.
- **TypeScript**:
  - **Why**: Relational interfaces like `Car` and `UserPreferences` must be strictly typed to prevent scoring mismatches or compiler errors during data processing.
- **Prisma & SQLite (via `better-sqlite3`)**:
  - **Why**: A local SQLite database is the most portable database setup. Using Prisma + `better-sqlite3` ensures relational queries compile and run locally instantly with zero external dependencies or cloud setups.
- **Tailwind CSS v4**:
  - **Why**: Rapid, modern responsive UI styling. Designed to replicate CarDekho's premium light-theme accents: **Orange (`#F75D34`)** and **Navy Blue (`#173559`)** with micro-animations.
- **Google Gemini API (`@google/generative-ai`)**:
  - **Why**: We chose the `gemini-2.5-flash` model for its exceptional speed, high NLU parsing accuracy, low latency, and highly conversational structured outputs.

---

## 3. What did you delegate to AI tools vs. do manually?

- **What was delegated to AI tools**:
  - Drafting TypeScript definitions (`car.ts`), database schemas (`schema.prisma`), and the synthetic seed dataset of 30 Indian car models.
  - Setting up the mathematical matching score calculation weights and structural JSON parser prompt templates.
  - Generating modern responsive layouts, custom SVG silhouettes, comparison matrices, and the follow-up chat box UI components.
  - Recovering the project structure and routes directly from IDE logs after a local path reset.
- **Where the tools helped most**:
  - Typing the massive synthetic dataset of 30 cars with detailed variants, mileages, safety ratings, pros/cons, and review texts.
  - Quickly correcting TypeScript errors (like the optional `bodyType` field mismatch in preferences) and missing Lucide icon imports.
  - Drafting a robust, offline-ready mock and unit testing file (`src/lib/test_scoring.ts`) to verify end-to-end routing.
- **Where they got in the way**:
  - The tool initially scaffolded the Gemini client using `gemini-1.5-flash`, which threw a 404 API error because the available key only supported the `gemini-2.5-flash` model endpoint. We had to debug the response and manually align the model names across all client methods.
  - Next.js environment configurations are cached on start, which caused the server to run on the fallback engine until we terminated the running next-dev background process and restarted the binding on port 3000.

---

## 4. If you had another 4 hours, what would you add?

1. **State-wise On-Road Price Calculator**: Integrating a geo-lookup to compute exact RTO registration tax and insurance based on the user's location pin code.
2. **Sentiment Analysis of Real Reviews**: Instead of mock reviews, scraping real user review text and summarizing positive/negative sentiments using LLMs.
3. **Radar Comparison Chart**: An interactive canvas radar chart contrasting performance, safety, comfort, space, and economy scores visually on the `/compare` page.

---

## Setup Instructions

### Prerequisites
- Node.js (v18.x or later)
- npm (v9.x or later)

### Steps

1. **Navigate to the Project Root**:
   ```bash
   cd ai-car-shortlist-assistant
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Database Initialization**:
   Prisma will initialize the SQLite tables and seed them with the 30 Indian car models on first run:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

4. **Configure Environment Variables**:
   Create a `.env.local` file by copying the example:
   ```bash
   cp .env.local.example .env.local
   ```
   Open `.env.local` and add your Google Gemini API Key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   *(Note: If you do not have a Gemini API key, you can leave it empty. The app will automatically run on the robust fallback explanation engine).*

5. **Start the Development Server**:
   ```bash
   npm run dev
   ```

6. **Launch in Browser**:
   Open [http://localhost:3000](http://localhost:3000) to use the application.
