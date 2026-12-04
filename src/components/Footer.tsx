import { profile, contact } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-sand-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-slate sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.fullName}. All rights
          reserved.
        </p>
        <div className="flex gap-5">
          {contact.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs transition-colors hover:text-forest"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
