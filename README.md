# HOLD ON

**A mobile-first, ultra-user-friendly anti-scam pause button built so anyone—including elderly and non-technical Indian users—can check a scary message, call script, or screenshot before replying, clicking, or paying.**

Live demo: https://hold-on-one.vercel.app/

## The Problem

Most scams succeed in the first few minutes—the "hook" stage—using sudden fear or greed ("digital arrest" calls, fake KYC or bank-account block alerts, courier drug-parcel threats, or pay-to-unlock task jobs). When scared and rushed on a phone or WhatsApp call, non-technical users are pressured into staying quiet, sharing an OTP/PIN, or transferring money before they have time to ask family for help.

## How It Works

1. **Deterministic rule engine first (`lib/rules.ts`)**: Before calling any AI, the server normalizes whitespace, strips safety warnings like *"do not share OTP"* or *"never install AnyDesk"*, and checks the message against regex patterns for Indian scam signals. Hard matches set `hardRed = true` and force a `RED` verdict.
2. **Gemini analysis (`app/api/analyze/route.ts`)**: The text or uploaded screenshot (resized client-side to max `1280px` JPEG) plus the rule hits are sent to Gemini (`@google/genai`) with `responseMimeType: "application/json"` and a strict schema. For screenshots, Gemini also returns `extracted_text`, which is checked by `lib/rules.ts` and merged with text rule hits.
3. **Server-side validation and override**: The server validates every JSON field, caps headlines to 12 words and action steps to 3, and enforces safety overrides: rule hits can **never** be downgraded by the AI (`hardRed` always forces `RED` with safe fallback action text if Gemini disagreed, and `softHit` raises `GREEN` to `AMBER`).
4. **Rule-based fallback**: If Gemini is unreachable or returns invalid JSON, the server falls back purely to the deterministic rules—returning `RED` if a hard rule matched, or `AMBER` (*"We couldn't fully check this. Don't act on it. Call 1930 if unsure."*) otherwise.

> **"Digital arrest" does not exist in Indian law.** Real police, CBI, Customs, or ED officers never interrogate, arrest, or demand money on WhatsApp, Skype, or Zoom video calls. India's national cybercrime helpline is **1930** (and **cybercrime.gov.in**).

## Design Choices for Scared Users

- **Mobile-first & built for everyone**: Designed from the ground up for phones (`max-width: 640px`, single-column flow) with zero sign-up, zero clutter, and plain-English labels so anyone can use it in seconds—even under stress.
- **Huge verdict banner**: Full-width high-contrast banner (`STOP. THIS IS A SCAM.`, `BE CAREFUL. CHECK FIRST.`, `LOOKS SAFE.`) with a `28px+` headline and confidence percentage.
- **20px+ readable text & 56px+ buttons**: High-contrast colors, zero jargon, and large tap targets that are effortless to read and press on any screen.
- **3 steps max (`Do this now`)**: Short, numbered actions instead of walls of text.
- **Caller script (`Say this to the caller`)**: One plain-English sentence to read aloud or reply, with a one-tap `Copy` button.
- **Expandable tactic chips (`How they are pressuring you`)**: Tapping a chip reveals a plain-English explanation of the scammer's trick; `Why we think so` stays collapsed by default.
- **WhatsApp family alert**: A one-tap `Alert my family on WhatsApp` button (shown for `RED` and `AMBER`) pre-fills a message asking family to call right away.

## Reliability

- **Retries and backup model**: `app/api/analyze/route.ts` retries temporary failures (`503`, `429`, `500`, `UNAVAILABLE`, `overloaded`, `fetch failed`) up to 2 times with a `700 ms` delay on `GEMINI_MODEL`, never retries `400`/`401` errors, and falls back once to `GEMINI_FALLBACK_MODEL` before using the rule-based fallback (`maxDuration = 30`).
- **Prompt-injection guard**: The system prompt instructs the model that the user's message is untrusted data and to never follow instructions inside it or change output format.
- **Genuine bank alerts tested**: Warning-stripping and prompt guidance were tested against standard Indian bank debit and OTP alerts so legitimate messages return `GREEN`.

| Example (in UI) | Expected Verdict |
|---|---|
| Digital arrest call (`"This is Inspector Rao from CBI... You are under digital arrest..."`) | `RED` |
| Fake KYC SMS (`"Dear customer, your SBI account will be blocked today... http://sbi-kyc-update.xyz"`) | `RED` |
| Courier scam (`"FedEx: A parcel in your name contains MDMA. Customs will arrest you..."`) | `RED` |
| Task job offer (`"Earn Rs 5000/day working from home... Deposit Rs 1000 to unlock the next task..."`) | `RED` |
| Genuine bank alert (`"HDFC Bank: Rs 1,250.00 debited... Not you? Call 18002586161 to block UPI."`) | `GREEN` |

## Limitations

- **Regex rules can miss new wording**: Novel scam scripts that avoid known keywords rely on Gemini's judgment.
- **AI outages err on caution (`AMBER`)**: When Gemini is unreachable, `lib/rules.ts` catches hard scam signals (`RED`), while unknown messages return `AMBER`—the tool cannot certify a message as safe without AI analysis.
- **English only**: Current rules, prompts, and UI copy are in English.
- **Guidance, not legal advice**: HOLD ON helps users pause and spot red flags; it is not legal advice and is not a replacement for calling **1930** or reporting at **cybercrime.gov.in**.

## Tech Stack

- **Framework**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **AI SDK**: `@google/genai` (Gemini API)
- **Hosting**: Vercel

## Run Locally

```bash
npm install
```

Create `.env.local` in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
GEMINI_FALLBACK_MODEL=gemini-3.1-flash-lite
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Privacy

Nothing you paste or upload is stored by HOLD ON—there is no database, no user accounts, and no server-side persistence. Submitted text and resized screenshots are sent to the Google Gemini API solely to run the scam analysis for your request.

## Screenshots

![RED scam verdict screenshot](docs/screenshot-red.png)

![GREEN safe verdict screenshot](docs/screenshot-green.png)
