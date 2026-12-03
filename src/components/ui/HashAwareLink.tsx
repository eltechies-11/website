"use client";

import type { ComponentPropsWithoutRef } from "react";
import { handleInPageHashClick } from "@/lib/hash-navigation";

type HashAwareLinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
};

/**
 * Anchor that re-scrolls to an in-page hash even when the URL already has that hash.
 * Cross-document links behave like a normal anchor.
 */
export function HashAwareLink({
  href,
  onClick,
  children,
  ...rest
}: HashAwareLinkProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        handleInPageHashClick(event, href);
        onClick?.(event);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
