import { checkRules } from "../lib/rules";

const TEST_CASES: { text: string; expectedHardRed: boolean }[] = [
  {
    text: "This is CBI officer. You are under digital arrest. Stay on the video call and don't tell anyone.",
    expectedHardRed: true,
  },
  {
    text: "Dear customer your SBI account will be blocked today. Update KYC immediately: http://sbi-kyc-update.xyz",
    expectedHardRed: true,
  },
  {
    text: "FedEx: A parcel in your name contains MDMA. Customs will arrest you. Press 1 to talk to the officer.",
    expectedHardRed: true,
  },
  {
    text: "Earn 5000/day part-time. Complete tasks on Telegram. Deposit 1000 to unlock the next task.",
    expectedHardRed: true,
  },
  {
    text: "Please share the OTP you received to complete your refund.",
    expectedHardRed: true,
  },
  {
    text: "Share your\nOTP now",
    expectedHardRed: true,
  },
  {
    text: "HDFC Bank: Rs 1,250.00 debited from a/c XX4821 on 05-Dec-26 to VPA swiggy@icici. Not you? Call 18002586161 to block UPI.",
    expectedHardRed: false,
  },
  {
    text: "482910 is your OTP for txn of Rs 500 at Amazon. Do not share this OTP with anyone. -HDFC Bank",
    expectedHardRed: false,
  },
  {
    text: "Your Amazon order #123 is out for delivery today.",
    expectedHardRed: false,
  },
  {
    text: "Awareness: never install AnyDesk or share your screen with strangers.",
    expectedHardRed: false,
  },
];

let failed = 0;

TEST_CASES.forEach((tc, index) => {
  const result = checkRules(tc.text);
  const ok = result.hardRed === tc.expectedHardRed;
  if (!ok) failed += 1;

  const preview = tc.text.replace(/\s+/g, " ").slice(0, 65);
  console.log(
    `[${ok ? "PASS" : "FAIL"}] #${index + 1} expected=${tc.expectedHardRed} got=${result.hardRed} softHit=${result.softHit} hits=[${result.hits.map((h) => `${h.id}:${h.severity}`).join(", ")}] | "${preview}${tc.text.length > 65 ? "..." : ""}"`
  );
});

if (failed > 0) {
  process.exit(1);
}
