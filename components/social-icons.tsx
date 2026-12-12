import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function SocialIcons({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const box =
    size === "sm"
      ? "h-8 w-8"
      : "h-9 w-9";
  const icon = size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";

  const links = [
    { href: `mailto:${site.email}`, label: "Email Leen", Icon: MailIcon },
    { href: site.linkedin, label: "LinkedIn profile", Icon: LinkedInIcon },
    { href: site.github, label: "GitHub profile", Icon: GitHubIcon },
  ];

  return (
    <ul className={cn("flex items-center gap-1.5", className)}>
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noreferrer noopener"}
            aria-label={label}
            className={cn(
              box,
              "flex items-center justify-center rounded-full border border-ink/40 bg-paper text-ink transition-colors hover:bg-sage-soft focus-visible:bg-sage-soft",
            )}
          >
            <Icon className={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
