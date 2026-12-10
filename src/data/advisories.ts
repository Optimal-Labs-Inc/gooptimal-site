// Executive advisories: one-page PDFs written for outreach. Each edition gets
// its own short URL (/advisories/<slug>) so it can be dropped into an email,
// plus a direct PDF link. No form gate: these go to people we are already
// reaching out to, and a form in front of a one-pager costs more than it earns.

export interface Stat {
  value: string;
  label: string;
  kind: "money" | "risk";
}

export interface Advisory {
  slug: string;
  edition: string;
  audience: string;
  /** Short line for the index card. */
  cardLine: string;
  pdf: string;
  preview: string;
  og: string;
  summary: string;
  stats: Stat[];
  meaning: string;
  actions: string[];
  sources: string;
}

export const ADVISORY_TITLE = "Sovereign AI: Prepare for 2027";
export const ADVISORY_DATE = "2026-12-10";
export const ADVISORY_DATE_LABEL = "December 10, 2026";

export const ADVISORIES: Advisory[] = [
  {
    slug: "government",
    edition: "Government edition",
    audience: "For CFOs, CISOs, counsel and executives at federal agencies, state governments and defense contractors planning 2027 AI and cyber spend.",
    cardLine: "Federal, agency and state. Where FY27 AI and cyber money is going, and what DFARS and state AI law will ask of it.",
    pdf: "/advisories/sovereign-ai-2027-government.pdf",
    preview: "/advisories/sovereign-ai-2027-government.jpg",
    og: "/advisories/sovereign-ai-2027-government-og.jpg",
    summary:
      "AI money is moving from pilots to procurement. The security rules are moving with it. Section 1513 of the FY2026 NDAA is already law and directs the Department of War to fold an AI security framework into DFARS for contractors that develop, deploy, store or host AI.",
    stats: [
      { value: "$46B", label: "FY27 request for a multi-year sovereign AI arsenal", kind: "money" },
      { value: "$2B", label: "Added for DoW cyber and AI in the Dec. 8 stopgap bills", kind: "money" },
      { value: "$13M", label: "Largest cyber False Claims Act settlement to date (Nov. 2026)", kind: "risk" },
      { value: "$6M", label: "Average cost of an AI-enabled breach (IBM, 2026)", kind: "risk" },
    ],
    meaning:
      "We expect 2027 AI contracts to carry security terms the way DoW contracts carry DFARS 7012 today, with False Claims Act exposure close behind. Outside defense, Colorado's automated-decision law is set for January 1, 2027, and EU AI Act high-risk duties apply December 2, 2027.",
    actions: [
      "Inventory every AI model and vendor. Keep covered AI like DeepSeek off DoW work.",
      "Decide where each model runs and what data may leave. Deny the rest by default.",
      "Test AI the way an adversary would before you attest to it in a contract.",
      "Put AI security in the 2027 budget now, ahead of DFARS and state deadlines.",
    ],
    sources:
      "DoW FY2027 budget request; House and Senate CR drafts (Dec. 8, 2026); DOJ, ILC Dover settlement (Nov. 3, 2026); IBM Cost of a Data Breach 2026; FY2026 NDAA §§1513, 1532; Colorado SB 26-189; EU AI Act. Budget and CR figures are proposals, not enacted funding.",
  },
  {
    slug: "startups",
    edition: "Startup and SMB edition",
    audience: "For founders, CEOs and CFOs selling AI into government and regulated markets.",
    cardLine: "For companies selling AI to government and regulated buyers. Bigger awards, stricter security reviews.",
    pdf: "/advisories/sovereign-ai-2027-startups-smb.pdf",
    preview: "/advisories/sovereign-ai-2027-startups-smb.jpg",
    og: "/advisories/sovereign-ai-2027-startups-smb-og.jpg",
    summary:
      "Federal and regulated buyers now check AI security before they sign, and the contracts are getting bigger. Section 1513 of the FY2026 NDAA is pushing an AI security framework into DFARS. Colorado's AI decision law takes effect January 1, 2027.",
    stats: [
      { value: "$30M", label: "New SBIR breakthrough award ceiling for Phase II firms", kind: "money" },
      { value: "$6.8B", label: "FY27 request to integrate commercial and DoW-built AI", kind: "money" },
      { value: "$507K", label: "Cyber False Claims Act settlement on two Navy contracts (2026)", kind: "risk" },
      { value: "$20K", label: "Per-violation penalty under Colorado's AI decision law, 2027", kind: "risk" },
    ],
    meaning:
      "We expect security reviews to decide more AI deals in 2027. Companies moving from Phase II to production awards will be asked where models run, what data leaves and how they know. IBM puts the average AI-enabled breach at $6 million. One failed review can cost a contract.",
    actions: [
      "Inventory every AI model and vendor. Keep covered AI like DeepSeek off DoW work.",
      "Decide where each model runs and what data may leave. Deny the rest by default.",
      "Test your AI the way an adversary would before a buyer or regulator asks.",
      "Price security into your next award or raise, before the contract lands.",
    ],
    sources:
      "SBIR/STTR reauthorization, P.L. 119-83 (Apr. 13, 2026); DoW FY2027 budget request; DOJ, LOGZONE settlement (Jun. 18, 2026); Colorado SB 26-189; IBM Cost of a Data Breach 2026; FY2026 NDAA §§1513, 1532. Budget figures are requests, not enacted funding.",
  },
];
