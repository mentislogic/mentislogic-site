"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ChessPattern } from "@/components/ui/ChessPattern";

export function Hero() {
  const scrollToServices = () => {
    document
      .getElementById("services")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-primary">
      <ChessPattern
        squareSize={10}
        className="absolute right-0 top-0 h-[360px] w-[360px]"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-[1200px] flex-col justify-center px-6 py-24">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-4xl font-display text-[40px] leading-tight text-white md:text-[64px]"
        >
          You didn&apos;t build this to be its{" "}
          <span className="text-teal">most overworked employee</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
          className="mt-6 max-w-2xl font-body text-[18px] leading-relaxed text-[#9CA3AF]"
        >
          Most firms don&apos;t stall because of a lack of talent. They stall
          because strategy and execution are living in different rooms. Mentis
          Logic puts a Chief Strategist in yours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link href="/contact">
            <Button variant="primary">Book a Discovery Call</Button>
          </Link>
          <Button variant="outline" onClick={scrollToServices}>
            See How We Work
          </Button>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-primary" />
    </section>
  );
}
