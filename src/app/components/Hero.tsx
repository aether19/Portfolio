import { motion } from 'motion/react';
import { Download } from 'lucide-react';

export function Hero() {
  const handleDownloadResume = () => {
    // Create ATS-friendly resume content
    const resumeContent = `AYOUB BENHAMOUCHE
Senior Product Designer | Arabic RTL & Bilingual UX | Fintech | SaaS | Enterprise Platforms
Annaba, Algeria | Open to Relocation: UAE / Qatar / GCC | Visa Sponsorship Required
+213 794 029 880 | benhamouche.ayoub11@gmail.com | LinkedIn | Portfolio | Behance

SUMMARY
Senior Product Designer with 5+ years and 30+ shipped products across fintech, digital banking, SaaS, and government platforms for worldwide and GCC clients. One of the few designers genuinely fluent in Arabic RTL and bilingual UI (AR/EN/FR) as a constant across all projects — not a one-off capability. Runs the full design lifecycle solo: discovery, research, information architecture, interaction design, Figma systems, and developer handoff, including 40+ screen digital banking flows for regulated financial institutions. The kind of designer GCC-market products need and rarely find.

CORE SKILLS
Product & UX: End-to-end Discovery, User Research, Personas, Journey Mapping, Information Architecture, Usability Testing, A/B Testing, Product Strategy, Wireframing, Prototyping
Design Systems: Figma, Design Tokens, Component Architecture, Auto Layout, Variants, Interaction Design, Responsive Design, Accessibility (WCAG 2.1)
Specialization: Arabic RTL/LTR, Bilingual UX (AR/EN/FR), Fintech & Banking UX, Neobank Onboarding, Compliance-Heavy Government Systems, Enterprise SaaS
Tools & Handoff: Figma, Framer, ProtoPie, Adobe XD, Zeplin, Notion, Jira, Agile/Scrum, Developer Handoff, Design QA
Visual & Motion: Typography Systems, Color Systems, Iconography, Micro-interactions, Animation Principles, Brand Identity
Research Methods: Heuristic Evaluation, Competitive Analysis, Stakeholder Interviews, Card Sorting, Tree Testing, Affinity Mapping

EXPERIENCE

Product Designer | Persoluxe
Sep 2025 - Mar 2026 | Toulouse, France (Remote)
• Took full ownership of the UX lifecycle — discovery through developer handoff — on a distributed Agile team where most designers waited for scoped tickets; built the process from scratch instead.
• Identified critical Figma debt no one had formally addressed and fixed it: rebuilt the entire product file into a modular design system with tokens and reusable components, ending one-off screen design every sprint.
• Ran multi-round usability testing on the onboarding flow and shipped redesigns directly off findings in the same cycle — not a report that sat in a Notion doc.
• Collaborated cross-functionally with engineers and PMs across time zones, maintaining design QA standards through handoff and acting as the single source of truth on every UI decision.

Founder / Product Designer | Studio Yugen
Jun 2024 - Sep 2025 | Remote
• Built a design studio from zero and shipped 15+ client products in under 12 months — no team, no support function, every project personally scoped, designed, and delivered.
• Ran the full business alongside the design work: sourcing clients, writing proposals, setting prices, managing scope, and retaining accounts — not just the Figma file.
• Operated across multiple industries simultaneously, context-switching between brand identity, web UI, and product design without dropping quality or missing deadlines.

Freelance Product Designer | Independent Practice
Jan 2021 - Present | Remote | Fintech, Banking, SaaS, Government
• Maintained an ongoing freelance practice alongside full-time roles at Persoluxe and Studio Yugen, taking on select long-term institutional clients independent of primary employment.
• Led a complete enterprise SaaS redesign for Neosys (neosys.com), a GCC-market platform — rebuilt a legacy 2010-era product from the ground up, documenting the full design system before touching a single screen.
• Designed a 40+ screen digital banking product — onboarding, KYC flows, account management, and compliance dashboards — for a regulated financial institution. End-to-end. Solo. Shipped.
• Carried Arabic RTL and bilingual UI (AR/EN/FR) as a hard requirement across 30+ products in fintech, SaaS, and government, applying WCAG accessibility standards to systems that had never seen them.
• Maintained NDA-bound institutional relationships across multiple long-term contracts, consistently retained for follow-on work — a direct signal of delivery quality and client trust.

EDUCATION
M.Sc. Automation & Systems Engineering | Badji Mokhtar University, Algeria | 2023-2025
B.Sc. Automation Engineering | Badji Mokhtar University, Algeria | 2019-2023

CERTIFICATIONS
Google UX Design Certificate | Google / Coursera | Issued March 2026

LANGUAGES
Arabic: Native | French: Fluent | English: Professional
    `.trim();
    
    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ayoub_Benhamouche_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const ease = [0.16, 1, 0.3, 1] as const;
  const lines = ['Ayoub', 'Benhamouche'];

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="brand-glow w-[60vw] h-[60vw] -top-[12vw] -left-[6vw]" />
      <div className="brand-glow alt w-[36vw] h-[36vw] bottom-[-8vw] right-[-6vw]" />

      <div className="relative max-w-[1500px] w-full mx-auto pt-28">
        <h1 className="display text-[18vw] md:text-[14vw] lg:text-[12.5vw] text-white">
          {lines.map((line, i) => (
            <span key={line} className="line-mask">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.05, delay: 0.15 + i * 0.12, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
        >
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-xl md:text-2xl text-white/65 leading-relaxed">
              I design <span className="text-white">fintech and enterprise products for regulated markets</span> — from a 40-screen digital banking flow to Arabic RTL systems few designers can execute. End-to-end, solo, shipped.
            </p>
            <button
              onClick={handleDownloadResume}
              className="mt-8 inline-flex items-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[var(--accent-brand)] text-white rounded-full transition-all group"
            >
              <Download className="w-5 h-5 transition-transform group-hover:translate-y-1" />
              <span className="tracking-wide">Download Resume</span>
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="relative max-w-[1500px] w-full mx-auto mt-auto pt-16 pb-10 flex items-end justify-between gap-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.8 }}
      >
        <div className="flex gap-10">
          <div>
            <p className="mono-label text-white/35 mb-2">Based in</p>
            <p className="text-white/80">Annaba, Algeria</p>
          </div>
          <div>
            <p className="mono-label text-white/35 mb-2">Status</p>
            <p className="flex items-center gap-2 text-white/80">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--accent-brand)' }} />
              Open to select engagements
            </p>
          </div>
          <div className="hidden md:block">
            <p className="mono-label text-white/35 mb-2">Experience</p>
            <p className="text-white/80">5+ years</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
