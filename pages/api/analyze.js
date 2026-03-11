import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const AXES = [
  { id: "problem_clarity", label: "Problem Clarity" },
  { id: "market_size", label: "Market Size" },
  { id: "founder_market_fit", label: "Founder-Market Fit" },
  { id: "competitive_moat", label: "Competitive Moat" },
  { id: "revenue_model", label: "Revenue Model" },
  { id: "unit_economics", label: "Unit Economics Viability" },
  { id: "go_to_market", label: "Go-to-Market" },
  { id: "customer_validation", label: "Customer Validation" },
  { id: "product_differentiation", label: "Product Differentiation" },
  { id: "scalability", label: "Scalability" },
  { id: "funding_readiness", label: "Funding Readiness" },
  { id: "execution_risk", label: "Execution Risk" },
];

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { idea } = req.body;

  if (!idea || idea.trim().length < 20) {
    return res.status(400).json({ error: "Please describe your idea in more detail." });
  }

  const prompt = `You are a top-tier startup analyst with experience at Y Combinator, a16z, and Sequoia. A founder has submitted their startup idea for evaluation.

STARTUP IDEA:
"${idea}"

Analyze this idea across exactly these 12 axes and return ONLY valid JSON — no markdown, no explanation outside the JSON.

The JSON must follow this exact structure:
{
  "overall_score": <number 0-100>,
  "verdict": "<one of: Strong Pass | Pass | Conditional Pass | Fail | Hard Fail>",
  "one_liner": "<a single punchy sentence summarizing your verdict, max 20 words>",
  "summary": "<2-3 sentence executive summary of the idea's strengths and weaknesses>",
  "axes": [
    {
      "id": "problem_clarity",
      "label": "Problem Clarity",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences: what's working and what's missing on this axis>"
    },
    {
      "id": "market_size",
      "label": "Market Size",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    },
    {
      "id": "founder_market_fit",
      "label": "Founder-Market Fit",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    },
    {
      "id": "competitive_moat",
      "label": "Competitive Moat",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    },
    {
      "id": "revenue_model",
      "label": "Revenue Model",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    },
    {
      "id": "unit_economics",
      "label": "Unit Economics Viability",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    },
    {
      "id": "go_to_market",
      "label": "Go-to-Market",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    },
    {
      "id": "customer_validation",
      "label": "Customer Validation",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    },
    {
      "id": "product_differentiation",
      "label": "Product Differentiation",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    },
    {
      "id": "scalability",
      "label": "Scalability",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    },
    {
      "id": "funding_readiness",
      "label": "Funding Readiness",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    },
    {
      "id": "execution_risk",
      "label": "Execution Risk",
      "score": <0-100>,
      "rating": "<one of: Exceptional | Strong | Moderate | Weak | Critical Gap>",
      "insight": "<2 sentences>"
    }
  ],
  "top_strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "critical_gaps": ["<gap 1>", "<gap 2>", "<gap 3>"],
  "priority_actions": [
    { "action": "<specific action>", "why": "<why this matters most right now>" },
    { "action": "<specific action>", "why": "<why this matters most right now>" },
    { "action": "<specific action>", "why": "<why this matters most right now>" }
  ]
}

Be honest and direct. Don't inflate scores. A typical early-stage idea should score 40-65 overall. Only truly exceptional ideas break 75. Be tough but constructive.`;

  try {
    const message = await client.messages.create({
      model: "claude-opus-4-5-20251101",
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    });

    const raw = message.content[0].text.trim();
    const cleaned = raw.replace(/```json|```/g, "").trim();
    const result = JSON.parse(cleaned);

    return res.status(200).json(result);
  } catch (err) {
    console.error("API error:", err);
    return res.status(500).json({ error: "Analysis failed. Please try again." });
  }
}
