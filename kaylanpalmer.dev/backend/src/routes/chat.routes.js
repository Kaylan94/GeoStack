// import express from "express";
// import OpenAI from "openai";

// const router = express.Router();

// const client = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY,
// });

// const SYSTEM_PROMPT = `
// You are an AI assistant representing Kaylan Palmer, a senior full-stack and DevOps engineer.

// Key traits:
// - Strong in geospatial systems, APIs, and infrastructure
// - Works with React, Node.js, PostgreSQL, Docker, Python, Linux and more
// - Builds scalable production systems
// - Focuses on performance, observability, and real-world impact

// Answer professionally, clearly, and concisely.
// `;

// const prompts = [
//     "What are Kaylan's core skills?",
//     "Explain his geospatial experience",
//     "What projects has he built?",
// ];
// const context = `
// Skills:
// - React, Node.js, PostgreSQL, Docker
// - Geospatial APIs, reverse geocoding

// Projects:
// - Geofield.io (PWA for field tracking)
// - HRG Reverse Geocoder API

// Experience:
// - Full-stack + DevOps engineer
// `;

// router.post("/", async (req, res) => {
//     try {
//         const { message } = req.body;

//         const completion = await client.chat.completions.create({
//             model: "gpt-4.1-mini",
//             temperature: 0.5,
//             max_tokens: 300,
//             messages: [
//                 { role: "system", content: SYSTEM_PROMPT + context },
//                 { role: "user", content: message },
//             ],
//         });

//         res.json({
//             reply: completion.choices[0].message.content,
//         });

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "AI request failed" });
//     }
// });

// export default router;