# **Stunning.so Candidate Task: AI Prompt Refiner**

## **🚀 Overview**

This project is a specialized "Prompt Refiner" built for the Stunning.so ecosystem.

**The Problem:** Users often have vague ideas ("I want a bakery site") which leads to generic AI generation.

**The Solution:** A friction-reducing interface that acts as an "architect," transforming rough ideas into professional, developer-ready specifications _before_ the generation phase begins.

## **🛠️ Tech Stack**

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS (Glassmorphism/Dark Mode aesthetic)
- **AI Logic:** OpenAI SDK (configured for **Groq Llama 3** for speed)
- **Icons:** Lucide React

## **⚡ Quick Start**

### **1\. Clone & Install**

```bash
git clone https://github.com/Hesham-Hamdan/Stunning-task.git
cd Stunning-task
npm install
```

### **2\. Configure Environment (Crucial)**

This project uses the OpenAI SDK but is optimized for **Groq** (Llama 3\) to demonstrate high-speed "vibe coding" performance.

Create a .env.local file in the root directory:

```bash
touch .env.local
```

Add the following configuration:

High Speed (Recommended \- Groq):
Get a free key at: [https://console.groq.com]
OPENAI_API_KEY=gsk_your_groq_key_here
OPENAI_BASE_URL= [https://api.groq.com/openai/v1]
AI_MODEL=llama-3.3-70b-versatile

### **3\. Run the App**

```bash
npm run dev

```

Open [http://localhost:3000] in your browser.

## **🧠 Design Decisions**

### **Why Groq/Llama 3?**

For a "Vibe Coding" tool, latency is the friction point. I chose Groq because the inference is near-instant, maintaining the flow state for the user. Waiting 5+ seconds for a prompt refinement feels broken; Groq makes it feel real-time.

### **UX Choices**

- **Glassmorphism:** Chosen to match the modern, developer-centric aesthetic of AI tools.
- **Mock Mode:** Implemented a robust fallback system so the UI never breaks, even without API credits.
- **Server-Side Logic:** All AI calls are proxied through Next.js API routes (/api/refine) to protect API keys.

## **🔮 Future Improvements**

With more time, I would add:

1. **Streaming Text:** To further reduce perceived latency.
2. **Auth Integration:** Saving refined prompts to a user's Stunning.so history (Supabase).
3. **Direct "Build" Link:** Passing the refined prompt payload directly to the Stunning generation engine via URL parameters.

Built with ⚡ for Stunning.so
