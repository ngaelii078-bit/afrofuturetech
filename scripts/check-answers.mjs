// Asks the assistant route a list of real visitor questions and prints each answer, to check the
// built-in answers pick the right topic. node scripts/check-answers.mjs [baseUrl]
const base = process.argv[2] ?? "http://localhost:3100";
const questions = [
  "What services do you offer?",
  "Do you organise trips between the UK and Africa?",
  "How do I join your IT specialist network?",
  "Who is your founder?",
  "hi",
  "Where are you based?",
  "How much do you charge?",
  "Are you B-BBEE certified?",
  "Who have you worked with?",
  "Tell me about Tulani",
  "Who is on your team?",
  "Do you help with cloud and AWS?",
  "Do you have training for youth with disabilities?",
  "Can you help my company with supplier diversity?",
  "What is your phone number?",
  "Do you work in Nigeria?",
  "Do you run networking events?",
  "What is AfroFutureTech?",
  "Are you hiring?",
  "I want to work with you",
  "thanks",
  "what's the weather today",
];
for (const [i, q] of questions.entries()) {
  const res = await fetch(base + "/api/assistant", {
    method: "POST",
    // a different test address per question so the 20-per-visitor limit doesn't kick in
    headers: { "content-type": "application/json", origin: base, "x-forwarded-for": `10.0.0.${i + 1}` },
    body: JSON.stringify({ messages: [{ role: "user", content: q }] }),
  });
  const text = await res.text();
  console.log(`\n### ${q}  [${res.status}]\n${text}`);
}
