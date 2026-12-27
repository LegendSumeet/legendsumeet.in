import Link from "next/link";
import { HTMLAttributeAnchorTarget } from "react";
import { siteConfig } from "@/lib/seo";

function withReferral(href: string) {
  try {
    const url = new URL(href, siteConfig.url);
    const siteOrigin = new URL(siteConfig.url).origin;

    if (!url.protocol.startsWith("http") || url.origin === siteOrigin) {
      return href;
    }

    url.searchParams.set("ref", "legendsumeet.in");
    return url.toString();
  } catch {
    return href;
  }
}

export default function RefLink({
  href,
  children,
  className,
  target = "_blank",
}: {
  href?: string;
  children?: React.ReactNode;
  className?: string;
  target?: HTMLAttributeAnchorTarget;
}) {
  if (!href) return <>{children}</>;

  return (
    <Link
      href={withReferral(href)}
      rel="noopener noreferrer"
      target={target}
      className={className}
    >
      {children}
    </Link>
  );
}
