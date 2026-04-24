require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM = `You are a startup branding expert and copywriter. Given a startup idea, generate a complete landing page in valid JSON.

Return ONLY a raw JSON object (no markdown, no code blocks) with this exact structure:
{
  "name": "Startup name (2 words max, punchy)",
  "tagline": "One-line tagline (under 10 words, bold claim)",
  "description": "2-sentence hero description (benefits-focused)",
  "badge": "Short badge text e.g. 'Now in Beta' or 'Trusted by 500+ teams'",
  "color": "A hex color that fits the brand (e.g. #6c47ff)",
  "emoji": "One emoji that represents the brand",
  "features": [
    { "icon": "emoji", "title": "Feature name", "desc": "One sentence description" },
    { "icon": "emoji", "title": "Feature name", "desc": "One sentence description" },
    { "icon": "emoji", "title": "Feature name", "desc": "One sentence description" },
    { "icon": "emoji", "title": "Feature name", "desc": "One sentence description" }
  ],
  "testimonials": [
    { "name": "Full Name", "role": "Job Title at Company", "text": "Short glowing quote (1-2 sentences)", "avatar": "emoji" },
    { "name": "Full Name", "role": "Job Title at Company", "text": "Short glowing quote (1-2 sentences)", "avatar": "emoji" },
    { "name": "Full Name", "role": "Job Title at Company", "text": "Short glowing quote (1-2 sentences)", "avatar": "emoji" }
  ],
  "pricing": [
    { "plan": "Free", "price": "$0", "period": "/month", "features": ["Feature 1", "Feature 2", "Feature 3"], "cta": "Get Started", "highlight": false },
    { "plan": "Pro", "price": "$29", "period": "/month", "features": ["Everything in Free", "Feature 4", "Feature 5", "Feature 6"], "cta": "Start Free Trial", "highlight": true },
    { "plan": "Enterprise", "price": "Custom", "period": "", "features": ["Everything in Pro", "Feature 7", "Feature 8", "Dedicated support"], "cta": "Contact Us", "highlight": false }
  ],
  "cta": "Strong call-to-action button text (e.g. 'Start for free')",
  "footer": "Short footer tagline"
}`;

app.post('/generate', async (req, res) => {
  const { idea } = req.body;
  if (!idea) return res.status(400).json({ error: 'idea required' });

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: `Startup idea: ${idea}` }
      ],
      max_tokens: 1200,
      temperature: 0.9,
    });

    const raw = completion.choices[0].message.content.trim();
    const data = JSON.parse(raw);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Generation failed' });
  }
});

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => console.log(`Startup Gen backend on port ${PORT}`));
