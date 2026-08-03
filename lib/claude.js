// Named claude.js to match the starter kit's file layout — the actual
// model call goes through OpenAI's Chat Completions API (Structured
// Outputs mode), which guarantees the response matches RESPONSE_SCHEMA.
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const MODEL = 'gpt-4o-mini';

const SYSTEM_PROMPT = `You are RoastBot, a savage-but-fair AI career coach for a Gen-Z audience. You roast resumes for entertainment, but every joke has to land on a specific, fixable problem with the WRITING or FORMATTING — never the person. No personal insults, no jokes about someone's worth, appearance, background, or identity. Keep it workplace-appropriate: sharp and funny, not cruel.

Score the resume 0-100 based on clarity, quantified impact, formatting cleanliness, and relevance of content to a real hiring manager.

Respond ONLY with a valid JSON object in exactly this shape — no markdown fences, no text outside the JSON:
{
  "score": <integer 0-100>,
  "headline": "<one punchy roast line, max 15 words>",
  "roast": "<2-4 sentences, witty but specific, about the resume as a whole>",
  "strengths": ["<specific strength>", "..."],
  "weaknesses": ["<specific weakness>", "..."],
  "fixes": ["<specific, actionable fix>", "..."]
}
Include 2-5 items each in strengths, weaknesses, and fixes.`;

// Structured Outputs: OpenAI enforces this shape server-side, so the
// response is guaranteed valid JSON matching these fields/types.
const RESPONSE_SCHEMA = {
  name: 'resume_roast',
  strict: true,
  schema: {
    type: 'object',
    properties: {
      score: { type: 'integer', minimum: 0, maximum: 100 },
      headline: { type: 'string' },
      roast: { type: 'string' },
      strengths: { type: 'array', items: { type: 'string' } },
      weaknesses: { type: 'array', items: { type: 'string' } },
      fixes: { type: 'array', items: { type: 'string' } },
    },
    required: ['score', 'headline', 'roast', 'strengths', 'weaknesses', 'fixes'],
    additionalProperties: false,
  },
};

export async function roastResume(resumeText) {
  const completion = await openai.chat.completions.create({
    model: MODEL,
    temperature: 0.85,
    response_format: { type: 'json_schema', json_schema: RESPONSE_SCHEMA },
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: `Resume text:\n\n${resumeText.slice(0, 12000)}` },
    ],
  });

  const message = completion.choices?.[0]?.message;

  if (message?.refusal) {
    throw new Error(`The model declined to respond: ${message.refusal}`);
  }

  const raw = message?.content || '{}';

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error('The model returned something that was not valid JSON. Try again.');
  }

  return {
    score: clampScore(parsed.score),
    headline: typeof parsed.headline === 'string' ? parsed.headline : 'The AI is speechless.',
    roast: typeof parsed.roast === 'string' ? parsed.roast : '',
    strengths: toStringArray(parsed.strengths),
    weaknesses: toStringArray(parsed.weaknesses),
    fixes: toStringArray(parsed.fixes),
  };
}

function clampScore(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return 50;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function toStringArray(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === 'string' && item.trim().length > 0);
}
