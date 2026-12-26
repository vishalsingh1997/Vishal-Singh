"use client";

import { FaWhatsapp } from "react-icons/fa";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

export default function WhatsAppButton() {
  return (
    <AnimatedTooltip className="whatsapp-launcher" label="Chat on WhatsApp">
      <a
        className="whatsapp-button"
        href="https://wa.me/916395458500"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Vishal Singh on WhatsApp (opens in a new tab)"
      >
        <FaWhatsapp size={29} aria-hidden="true" />
      </a>
    </AnimatedTooltip>
  );
}
