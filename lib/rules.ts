export type RuleSeverity = "hard" | "soft";

export interface RuleHit {
  id: string;
  label: string;
  explanation: string;
  severity: RuleSeverity;
}

export interface RulesResult {
  hardRed: boolean;
  softHit: boolean;
  hits: RuleHit[];
}

interface RuleDefinition {
  id: string;
  label: string;
  explanation: string;
  severity: RuleSeverity;
  patterns: RegExp[];
}

const HARD_RULES: RuleDefinition[] = [
  {
    id: "digital_arrest",
    label: "Fake 'Digital Arrest' threat",
    explanation:
      "There is no such thing as 'digital arrest' in Indian law. Real police never arrest or question you on a video call.",
    severity: "hard",
    patterns: [
      /\b(?:digital|digtal|virtual|cyber|online|skype|whatsapp)\s*[-]?\s*arrest(?:ed)?\b/i,
      /\bdigitally\s+arrested\b/i,
      /\bhouse\s+arrest\s+(?:on|over|via)\s+(?:video|call|cam|camera|skype|whatsapp|zoom)\b/i,
    ],
  },
  {
    id: "law_enforcement_video_call",
    label: "Police, CBI, Customs, or ED on a video call",
    explanation:
      "Real CBI, Police, Customs, or ED officers never conduct investigations or ask for money over WhatsApp, Skype, or Zoom video calls.",
    severity: "hard",
    patterns: [
      /\b(?:c\.?b\.?i\.?|police|polic|cyber\s*(?:cell|crime)|customs?|customes|narcotics|n\.?c\.?b\.?|enforcement\s*directorate|\be\.?d\.?|t\.?r\.?a\.?i\.?|income\s*tax|r\.?b\.?i\.?)\b.{0,80}\b(?:video\s*call|vedio\s*call|vdo\s*call|whatsapp\s*(?:video|call)|skype|zoom|on\s*(?:cam|camera)|stay\s*on\s*(?:the\s*)?call|do\s*not\s*(?:cut|disconnect))\b/i,
      /\b(?:video\s*call|vedio\s*call|vdo\s*call|whatsapp\s*video|skype|zoom|on\s*(?:cam|camera))\b.{0,80}\b(?:c\.?b\.?i\.?|police|polic|cyber\s*(?:cell|crime)|customs?|customes|narcotics|n\.?c\.?b\.?|enforcement\s*directorate|\be\.?d\.?|t\.?r\.?a\.?i\.?|arrest|warrant|f\.?i\.?r\.?)\b/i,
    ],
  },
  {
    id: "secrecy_demand",
    label: "Demanding secrecy ('don't tell anyone')",
    explanation:
      "Scammers tell you to keep quiet and stay alone so your family or friends cannot warn you.",
    severity: "hard",
    patterns: [
      /\b(?:don'?t|do\s+not|dont|never)\s+(?:tell|inform|share\s+(?:this|anything)\s+with|talk\s+to|call|contact)\s+(?:anyone|anybody|any1|family|wife|husband|son|daughter|children|kids|friends?|relatives?|others|police)\b/i,
      /\b(?:keep|stay)\s+(?:this|it)\s+(?:a\s+)?(?:secret|confidential|private|between\s+us)\b/i,
      /\btell\s+no\s*one\b/i,
      /\bsecret\s+(?:investigation|inquiry|enquiry|case)\b/i,
      /\b(?:lock|close)\s+(?:the|your)\s+(?:door|room)\b/i,
      /\b(?:don'?t|do\s+not|dont)\s+(?:cut|hang\s*up|disconnect|end)\s+(?:the|this)?\s*call\b/i,
    ],
  },
  {
    id: "sensitive_credentials_request",
    label: "Asking for OTP, UPI PIN, CVV, or card number",
    explanation:
      "No bank, delivery person, or government office ever needs your OTP, UPI PIN, CVV, or full card number.",
    severity: "hard",
    patterns: [
      /\b(?:share|send|give|tell|provide|enter|type|input|submit|read\s*out|disclose|pass|forward|batao|bhejo|daalo|bataye)\b.{0,45}\b(?:o\.?t\.?p\.?|one[\s-]*time[\s-]*(?:password|passcode|pin)|u\.?p\.?i\.?\s*pin|m[\s-]*pin|atm\s*pin|pin\s*(?:number|no\.?|code)|c\.?v\.?v\.?|c\.?v\.?c\.?|(?:debit|credit|atm)?\s*card\s*(?:number|no\.?|num|digits|details)|expiry\s*date)\b/i,
      /\b(?:o\.?t\.?p\.?|one[\s-]*time[\s-]*(?:password|passcode|pin)|u\.?p\.?i\.?\s*pin|m[\s-]*pin|atm\s*pin|c\.?v\.?v\.?|c\.?v\.?c\.?|(?:debit|credit|atm)\s*card\s*(?:number|no\.?|num|details))\b.{0,40}\b(?:share|send|give|tell|provide|enter|type|submit|read\s*out|disclose|batao|bhejo|daalo|bataye)\b/i,
      /\b(?:enter|type|put)\s+(?:your\s+)?(?:u\.?p\.?i\.?\s*pin|o\.?t\.?p\.?)\s+(?:to|for)\s+(?:receive|get|claim|win|collect)\b/i,
    ],
  },
  {
    id: "courier_illegal_parcel",
    label: "Fake parcel or courier with illegal items",
    explanation:
      "Scammers pretend a parcel in your name (via FedEx, DHL, or India Post) has drugs, fake passports, or illegal items to scare you into paying.",
    severity: "hard",
    patterns: [
      /\b(?:courier|parcel|package|fed\s*ex|fedex|dhl|blue\s*dart|bluedart|speed\s*post|india\s*post|dtdc|consignment|shipment)\b.{0,80}\b(?:drugs?|narcotics?|mdma|cocaine|heroin|ganja|weed|illegal(?:\s+items?)?|contraband|fake\s+(?:passport|id|aadha?a?r|sim)|seized|confiscated|customs?\s*fine|arrest(?:ed)?|money\s+laundering)\b/i,
      /\b(?:drugs?|narcotics?|mdma|cocaine|heroin|ganja|weed|illegal(?:\s+items?)?|contraband|fake\s+(?:passport|id|aadha?a?r|sim)|seized|confiscated|customs?\s*fine|arrest(?:ed)?)\b.{0,80}\b(?:courier|parcel|package|fed\s*ex|fedex|dhl|blue\s*dart|bluedart|speed\s*post|india\s*post|consignment|shipment)\b/i,
    ],
  },
  {
    id: "task_job_payment",
    label: "Pay-to-unlock task or part-time job trap",
    explanation:
      "Real jobs pay you for your work—they never ask you to pay or deposit money first to 'unlock' tasks or withdraw earnings.",
    severity: "hard",
    patterns: [
      /\b(?:prepaid\s+task|merchant\s+task|welfare\s+task|telegram\s+task|youtube\s+(?:like|subscribe)|like\s+(?:and|&)\s+subscribe|review\s+task|rating\s+task|task[\s-]*based\s+job|part[\s-]*time\s+job|work\s+from\s+home|wfh\s+job)\b.{0,80}\b(?:pay|deposit|invest|recharge|top[\s-]*up|unlock|upgrade|vip|merchant\s+order|commission|earn)\b/i,
      /\b(?:pay|deposit|send|transfer|recharge|top[\s-]*up)\b.{0,50}\b(?:unlock|complete|next|vip|prepaid|merchant)\b.{0,30}\b(?:tasks?|orders?|missions?|levels?|salary|withdrawal)\b/i,
      /\b(?:tasks?|orders?|missions?)\b.{0,40}\b(?:unlock|prepaid|vip|recharge|deposit)\b/i,
    ],
  },
  {
    id: "guaranteed_returns",
    label: "Guaranteed or unrealistic investment returns",
    explanation:
      "No real investment can guarantee fixed high returns or double your money quickly. Promises of risk-free or daily profits are scams.",
    severity: "hard",
    patterns: [
      /\b(?:guarante(?:e|ed|ing)|100%|risk[\s-]*free|zero\s*risk|sure[\s-]*shot|sureshot)\b.{0,50}\b(?:returns?|profits?|income|interest|earnings?|dividend|payouts?|investment|invest|crypto|trading|forex|stock)\b/i,
      /\b(?:double|triple|2x|3x|5x|10x)\b.{0,35}\b(?:your\s+)?(?:money|cash|investment|amount|capital)\b/i,
      /\bdaily\s+(?:profit|return|income)\b/i,
      /\b(?:invest|deposit|put)\b.{0,35}\b(?:rs\.?|inr|₹|\d{3,})\b.{0,50}\b(?:guarante(?:e|ed)|100%|risk[\s-]*free|double|daily\s+(?:profit|return|income))\b/i,
    ],
  },
  {
    id: "remote_access_app",
    label: "Asking to install a screen-sharing or remote-control app",
    explanation:
      "Apps like AnyDesk, TeamViewer, or QuickSupport let a stranger see and control your phone screen, including your banking apps and OTPs.",
    severity: "hard",
    patterns: [
      /\b(?:install|download|open|connect|run|setup|set\s*up)\b[^.!?]{0,60}\b(?:any\s*desk|anydesk|team\s*viewer|teamviewer|quick\s*support|quicksupport|rust\s*desk|rustdesk|air\s*droid|airdroid)\b/i,
      /\b(?:any\s*desk|anydesk|team\s*viewer|teamviewer|quick\s*support|quicksupport|rust\s*desk|rustdesk|air\s*droid|airdroid)\b[^.!?]{0,40}\b(?:install|download|open|connect|app\s*code|id|code)\b/i,
    ],
  },
];

const SOFT_INVESTMENT_RULE: RuleDefinition = {
  id: "investment_hype_soft",
  label: "Promised high or fast investment returns",
  explanation:
    "Be careful with messages promising fast, big, or easy profits from trading, crypto, or investment schemes.",
  severity: "soft",
  patterns: [
    /\b(?:weekly|monthly|high|huge|fast|easy|passive)\s+(?:profit|profits|return|returns|income|earnings?)\b.{0,50}\b(?:crypto|trading|forex|stock|share|ipo|invest(?:ment)?|scheme|plan)\b/i,
    /\b(?:crypto|trading|forex|stock|share|ipo|invest(?:ment)?|scheme|plan)\b.{0,50}\b(?:weekly|monthly|high|huge|fast|easy|passive)\s+(?:profit|profits|return|returns|income|earnings?)\b/i,
  ],
};

const KYC_ACCOUNT_BLOCK_PATTERNS: RegExp[] = [
  /\b(?:k\.?y\.?c\.?|re[\s-]*kyc|know\s+your\s+customer|pan\s*(?:card)?|aadha?a?r|adhar|sim\s*(?:card)?|bank\s*(?:account|a\/c|acc)|account|a\/c|u\.?p\.?i\.?|paytm|phone\s*pe|g[\s-]*pay|google\s*pay|net[\s-]*banking|yono|sbi|hdfc|icici|axis)\b.{0,60}\b(?:expir(?:e|ed|ing|y)|suspend(?:ed)?|block(?:ed|ing)?|deactivat(?:e|ed|ing)|clos(?:e|ed|ing)|freez(?:e|ed|ing)|frozen|terminat(?:e|ed)|on\s*hold|put\s+on\s+hold|disconnect(?:ed|ing)?|invalid|incomplete|pending)\b/i,
  /\b(?:expir(?:e|ed|ing|y)|suspend(?:ed)?|block(?:ed|ing)?|deactivat(?:e|ed)|clos(?:e|ed|ing)|freez(?:e|ed)|frozen|terminat(?:e|ed)|disconnect(?:ed|ing)?)\b.{0,45}\b(?:k\.?y\.?c\.?|re[\s-]*kyc|pan\s*(?:card)?|aadha?a?r|adhar|sim\s*(?:card)?|bank\s*(?:account|a\/c|acc)|account|a\/c|u\.?p\.?i\.?|electricity|power|gas|meter)\b/i,
  /\b(?:update|complete|verify)\s+(?:your\s+)?(?:k\.?y\.?c\.?|pan|aadha?a?r|adhar)\b/i,
];

const URL_PATTERN =
  /https?:\/\/\S+|www\.\S+|\b[a-z0-9-]+\.(?:com|in|xyz|top|site|online|click|link|info|org|net|co\.in)\b/i;

const CALL_NUMBER_PATTERN =
  /\b(?:call|contact|dial|ring|helpline|whatsapp)\b[^.!?]{0,40}\b(?:\+?\d[\d\s-]{6,}\d|\d{4,})\b/i;

const URGENCY_PATTERN =
  /\b(?:today|immediately|urgent(?:ly)?|right\s*now|now|within\s+\d+\s*(?:hours?|hrs?|minutes?|mins?)|tonight|asap)\b/i;

function stripWarningPhrases(normalizedText: string): string {
  return normalizedText
    .replace(
      /\b(?:do\s+not|don'?t|dont|never)\s+(?:share|disclose|give|tell|reveal|send|enter|forward)\b[^.!?]*\b(?:o\.?t\.?p\.?|pin|c\.?v\.?v\.?|c\.?v\.?c\.?|password|passcode|card\s*(?:number|details)|details)\b[^.!?]*(?:[.!?]|$)/gi,
      " "
    )
    .replace(
      /\b(?:do\s+not|don'?t|dont|never)\s+(?:install|download|open|use)\b[^.!?]*(?:[.!?]|$)/gi,
      " "
    )
    .replace(/\bbeware\s+of\b[^.!?]*(?:[.!?]|$)/gi, " ")
    .replace(/\bnot\s+you\s*\?\s*[^.!?]*(?:[.!?]|$)/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Checks user-provided text against deterministic Indian scam patterns.
 * `hardRed` is true when at least one hard rule hits.
 * `softHit` is true when only soft rules match.
 */
export function checkRules(text: string): RulesResult {
  const normalized =
    typeof text === "string" ? text.replace(/\s+/g, " ").trim() : "";
  if (!normalized) {
    return { hardRed: false, softHit: false, hits: [] };
  }

  const scrubbed = stripWarningPhrases(normalized);
  if (!scrubbed) {
    return { hardRed: false, softHit: false, hits: [] };
  }

  const hits: RuleHit[] = [];

  for (const rule of HARD_RULES) {
    if (rule.patterns.some((pattern) => pattern.test(scrubbed))) {
      hits.push({
        id: rule.id,
        label: rule.label,
        explanation: rule.explanation,
        severity: rule.severity,
      });
    }
  }

  const hasKycBlockMatch = KYC_ACCOUNT_BLOCK_PATTERNS.some((pattern) =>
    pattern.test(scrubbed)
  );
  if (hasKycBlockMatch) {
    const hasEscalator =
      URL_PATTERN.test(scrubbed) ||
      CALL_NUMBER_PATTERN.test(scrubbed) ||
      URGENCY_PATTERN.test(scrubbed);

    hits.push({
      id: "kyc_or_account_block",
      label: "Fake KYC expiry or account-block scare",
      explanation:
        "Scammers create panic by claiming your bank account, SIM, Aadhaar, PAN, or KYC will be blocked unless you click a link, call them, or act urgently.",
      severity: hasEscalator ? "hard" : "soft",
    });
  }

  const hasGuaranteedHard = hits.some((h) => h.id === "guaranteed_returns");
  if (
    !hasGuaranteedHard &&
    SOFT_INVESTMENT_RULE.patterns.some((pattern) => pattern.test(scrubbed))
  ) {
    hits.push({
      id: SOFT_INVESTMENT_RULE.id,
      label: SOFT_INVESTMENT_RULE.label,
      explanation: SOFT_INVESTMENT_RULE.explanation,
      severity: SOFT_INVESTMENT_RULE.severity,
    });
  }

  const hardRed = hits.some((hit) => hit.severity === "hard");
  const softHit = !hardRed && hits.some((hit) => hit.severity === "soft");

  return {
    hardRed,
    softHit,
    hits,
  };
}
