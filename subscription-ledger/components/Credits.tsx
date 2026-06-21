// Fill in your real name and email below before deploying — this is a
// mandatory, checked requirement. Search this file for "YOUR_" to find
// both placeholders.

const FULL_NAME = "SONAL DHONDE";
const EMAIL = "sonaldhonde25@gmail.com";

export function Credits() {
  return (
    <section className="text-center mt-8 pt-6 pb-6 px-4 border-t border-cover-line/40 bg-[#E7E1B1] rounded-b">
      <p className="font-body text-sm text-[#0D530E]">
        Built by <span className="font-semibold">{FULL_NAME}</span>
      </p>
      <a
        href={`mailto:${EMAIL}`}
        className="font-mono text-[12px] text-[#0D530E]/80 hover:text-copper underline underline-offset-4"
      >
        {EMAIL}
      </a>

      <div className="mt-4">
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#FBF5DD] text-[#0D530E] font-semibold text-sm px-5 py-2.5 rounded hover:opacity-90 transition-colors"
        >
          Built for Digital Heroes
        </a>
      </div>
    </section>
  );
}
