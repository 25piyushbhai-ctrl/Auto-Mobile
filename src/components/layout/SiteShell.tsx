"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "motion/react";
import { clientConfig } from "@/src/config/clientConfig";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MobileStickyCTA } from "./MobileStickyCTA";
import { ChatbotWidget } from "@/src/components/chatbot/ChatbotWidget";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const mobileStickyVisible = !isChatOpen && !isMobileMenuOpen && pathname !== "/book";

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="flex min-h-screen flex-col bg-[#09090B] text-[#F8FAFC]"
        style={
          {
            "--brand-accent": clientConfig.brandAccent || "#EAB308",
            "--brand-accent-hover": clientConfig.brandAccentHover || "#FACC15",
          } as React.CSSProperties
        }
      >
        <Navbar
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />

        <motion.main
          key={pathname}
          initial={{ opacity: 0.92, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1"
        >
          {children}
        </motion.main>

        <Footer />

        <ChatbotWidget
          isOpen={isChatOpen}
          setIsOpen={setIsChatOpen}
          mobileStickyVisible={mobileStickyVisible}
        />

        <MobileStickyCTA hidden={isChatOpen || isMobileMenuOpen} />
      </div>
    </MotionConfig>
  );
}

export default SiteShell;
