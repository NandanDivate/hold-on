"use client";

export interface ExampleItem {
  label: string;
  text: string;
}

const EXAMPLES: ExampleItem[] = [
  {
    label: "Digital arrest call",
    text: "This is Inspector Rao from CBI. A parcel in your name has drugs. You are under digital arrest. Stay on this video call and do not tell anyone, including your family. Pay Rs 50,000 now to clear your name.",
  },
  {
    label: "Fake KYC SMS",
    text: "Dear customer, your SBI account will be blocked today. Update KYC immediately: http://sbi-kyc-update.xyz",
  },
  {
    label: "Courier scam",
    text: "FedEx: A parcel in your name contains MDMA. Customs will arrest you. Press 1 to talk to the officer.",
  },
  {
    label: "Task job offer",
    text: "Earn Rs 5000/day working from home. Complete simple tasks on Telegram. Deposit Rs 1000 to unlock the next task, money returned with commission.",
  },
  {
    label: "Genuine bank alert",
    text: "HDFC Bank: Rs 1,250.00 debited from a/c XX4821 on 05-Dec-26 to VPA swiggy@icici. Not you? Call 18002586161 to block UPI.",
  },
];

interface ExamplesSectionProps {
  onSelect: (text: string) => void;
  disabled: boolean;
}

export default function ExamplesSection({
  onSelect,
  disabled,
}: ExamplesSectionProps) {
  return (
    <section aria-labelledby="examples-heading" className="space-y-3">
      <h2
        id="examples-heading"
        className="text-[22px] font-extrabold text-[#0B1220]"
      >
        Try an example
      </h2>
      <div className="grid grid-cols-1 gap-3">
        {EXAMPLES.map((item) => (
          <button
            key={item.label}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(item.text)}
            className="min-h-[56px] w-full rounded-xl border-2 border-[#0B1220] bg-[#F5F7FA] px-4 py-3 text-left text-[20px] font-bold text-[#0B1220] hover:bg-[#E2E8F0] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
}
