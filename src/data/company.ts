// ---------------------------------------------------------------------------
// Company facts and the values still waiting on confirmation.
//
// Anything asserted publicly on a site that sells to the defense industrial
// base has to be true, so unconfirmed values stay as `{{TOKEN}}` strings here
// rather than as prose in a page. Call `pending()` before rendering one — every
// consumer gates on it, so a placeholder never reaches a built page. Replace the
// token with the real value and the gated block starts rendering on its own.
// ---------------------------------------------------------------------------

/** True while a value is still an unfilled `{{TOKEN}}` placeholder. */
export const pending = (v: string) => v.startsWith("{{");

/** Confirmed registration data — safe to render. */
export const CAGE = "14HQ0";
export const UEI = "TYMSGKDF2K48";

// TODO: Ryan to confirm — primary + secondary NAICS codes as registered in SAM.
// e.g. "541512 · 541519 · 541611". Renders in the footer strip once filled.
export const NAICS_CODES = "{{NAICS_CODES}}";

// TODO: Ryan to confirm — URL of the capability statement PDF once one exists.
// Until then every CTA falls through to the HTML page at /capability-statement.
export const CAPABILITY_STATEMENT_URL = "{{CAPABILITY_STATEMENT_URL}}";
export const capabilityStatementHref = pending(CAPABILITY_STATEMENT_URL)
  ? "/capability-statement"
  : CAPABILITY_STATEMENT_URL;

// TODO: Ryan to confirm — past performance. One entry per reference, only what
// can be said publicly. Customer names need permission; an unnamed but specific
// entry ("regional water utility, AI security assessment, 2026") is still worth
// more than nothing. The capability statement renders this list when non-empty
// and shows an honest "available on request" line while it is empty.
export const PAST_PERFORMANCE: { title: string; detail: string }[] = [];

/**
 * Founder service history, worded and approved by Ryan. Every page that states
 * it reads from here, except /mission (first person) and public/llms.txt
 * (static); change those by hand. Add no other military details.
 */
export const FOUNDER_SERVICE =
  "Enlisted in the U.S. Air Force after 9/11 and served from 2005 to 2014, starting in Security Forces before cross-training to TACP. Spent his last six years attached to the 75th Ranger Regiment.";

/** Ryan's publication — the content engine, hosted off-site. */
export const FERMENTED_OPINIONS = "https://fermentedopinions.substack.com/";

/** The Fermented Opinions podcast tab on the same Substack. */
export const FERMENTED_OPINIONS_PODCAST = "https://fermentedopinions.substack.com/podcast";

// Web3Forms access key for the whitepaper download gate ("Whitepaper Form
// Request", registered to gooptimal.io/whitepapers/securing-agentic-ai).
//
// Public by design: it is a destination identifier, not a credential, and is
// meant to sit in client HTML. It cannot read submissions or change settings.
//
// Emptying this back to a {{TOKEN}} turns the gate off and the page falls back
// to linking the PDF directly, so the download survives a key rotation.
export const WEB3FORMS_ACCESS_KEY = "93c34072-aab8-4525-9dcb-e9d361c8c696";

// Web3Forms access key for the /contact scoping-call form ("Lead Generation",
// registered to gooptimal.io/contact). Its own form so contact requests get a
// separate dashboard and submission list from whitepaper downloads — note the
// 250/month free quota is account-wide and shared across both keys.
// Public by design, same as above.
export const WEB3FORMS_CONTACT_KEY = "2dee866f-c7c3-486f-a846-b9501e7df2d7";

