"use client";
import { useSyncExternalStore } from "react";
import { ButtonLink } from "./bits";
import { WhatsAppLogo } from "./whatsapp-logo";
export const WA_KEY = "blp-whatsapp";
/** Shown after an enquiry, in case the browser did not open WhatsApp by itself. */
export function WhatsAppButton() {
  const link = useSyncExternalStore(() => () => {}, () => sessionStorage.getItem(WA_KEY) ?? "", () => "");
  return link.startsWith("https://wa.me/") ? <ButtonLink href={link}><WhatsAppLogo className="size-5" />Send on WhatsApp</ButtonLink> : null;
}
