import fs from "node:fs";
import path from "node:path";
import { GoogleGenAI } from "@google/genai";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    return;
  }
  const content = fs.readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

function redactKey(text, apiKey) {
  if (!apiKey) return text;
  return String(text).replaceAll(apiKey, "[REDACTED]");
}

loadEnvLocal();

const apiKey = process.env.GEMINI_API_KEY?.trim();
if (!apiKey) {
  console.error("Error: GEMINI_API_KEY is missing or empty in .env.local.");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

async function main() {
  const pager = await ai.models.list();
  const flashModels = [];

  for await (const model of pager) {
    const actions = model.supportedActions ?? model.supportedGenerationMethods ?? [];
    const name = model.name ?? "";
    if (actions.includes("generateContent") && name.toLowerCase().includes("flash")) {
      flashModels.push(name);
    }
  }

  console.log("Flash models supporting generateContent:");
  for (const name of flashModels) {
    console.log(name);
  }

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.8-flash";
  console.log(`\nTesting model: ${model}`);
  const response = await ai.models.generateContent({
    model,
    contents: "Reply with the word OK",
  });
  console.log("Test prompt reply:", response.text?.trim() ?? "");
}

main().catch((err) => {
  const message = err instanceof Error ? err.stack || err.message : String(err);
  console.error("Request failed:", redactKey(message, apiKey));
  process.exit(1);
});
