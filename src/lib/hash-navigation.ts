/**
 * Same-document hash navigation helpers.
 * Browsers ignore clicks on a hash that is already the current location;
 * these helpers force a reliable smooth scroll on every activation.
 */

function isModifiedClick(
  event: Pick<MouseEvent, "button" | "metaKey" | "ctrlKey" | "shiftKey" | "altKey">,
) {
  return (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

export function resolveHref(href: string): URL | null {
  if (typeof window === "undefined") return null;
  try {
    return new URL(href, window.location.href);
  } catch {
    return null;
  }
}

/** True when href targets a hash on the current document path. */
export function isSameDocumentHashHref(href: string): boolean {
  const url = resolveHref(href);
  if (!url?.hash) return false;
  return url.pathname === window.location.pathname;
}

export function scrollToHash(
  hash: string,
  options?: { behavior?: ScrollBehavior },
): boolean {
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!id) return false;

  const target = document.getElementById(id);
  if (!target) return false;

  target.scrollIntoView({
    behavior: options?.behavior ?? "smooth",
    block: "start",
  });

  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });

  const nextUrl = `${window.location.pathname}${window.location.search}#${id}`;
  if (window.location.hash !== `#${id}`) {
    window.history.pushState(null, "", nextUrl);
  }

  return true;
}

type HashClickEvent = {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  defaultPrevented: boolean;
  preventDefault: () => void;
};

/**
 * Call from click handlers on in-page hash links/buttons.
 * Returns true when the click was handled (default prevented).
 */
export function handleInPageHashClick(
  event: HashClickEvent,
  href: string,
): boolean {
  if (event.defaultPrevented || isModifiedClick(event)) return false;
  if (typeof window === "undefined") return false;
  if (!isSameDocumentHashHref(href)) return false;

  const url = resolveHref(href);
  if (!url?.hash) return false;

  event.preventDefault();
  scrollToHash(url.hash);
  return true;
}
