import type { Metadata } from "next";
import { TerminalMail } from "@/components/contact/TerminalMail";
import { PROFILE, SITE_URL } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Abdullah Ayman for Front-End Engineering roles, React/Next.js web architecture, freelance builds, or flexible cross-workflow support (mobile / CI-CD).",
  openGraph: {
    title: `Contact | ${PROFILE.name}`,
    description:
      "Send a message via the multi-line terminal mailer or connect directly via email, phone, or social links.",
    url: `${SITE_URL}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="border-b border-[var(--os-bevel-mid)] pb-3">
        <span className="font-mono text-[10px] font-bold tracking-wider text-[var(--os-amber)]">
          ~/abdullah/contact
        </span>
        <h1 className="mt-1 font-pixel text-xl text-[var(--os-text)] sm:text-2xl">
          SENDMAIL.SH
        </h1>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[var(--os-muted)] sm:text-sm">
          Open to Front-End Engineering roles, scalable web architecture, and
          freelance builds — with extra flexibility to support mobile or CI/CD
          workflows.
        </p>
      </div>

      <TerminalMail />
    </div>
  );
}
