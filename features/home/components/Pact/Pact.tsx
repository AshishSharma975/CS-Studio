
"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const tiers = [
  {
    id: "sketch-monster",
    name: "Sketch Design Monster",
    category: "monster",
    number: "01",
    description:
      "Exclusive to demons and monsters. A clean full-body sketch featuring",
    features: [
      "Clean & polished digital sketch",
      "Full-body character subject",
      "2 Full-demo revisions included",
      "Choice of: Semi-Human OR Non-Human",
      "Price adjusts based on detail level",
    ],
    price: "700k VND",
    image: "/assets/projects/monsters/asaktra.png",
  },
  {
    id: "sketch-gothic",
    name: "Sketch Design Gothic",
    category: "des-gothic",
    number: "02",
    description:
      "Specialized in gothic dress designs for your character or OC.",
    features: [
      "Clean & polished digital sketch",
      "Full-body character/OC subject",
      "2 Full-demo revisions included",
      "Custom gothic outfit design",
      "Price adjusts based on detail level",
    ],
    price: "700k VND",
    image: "/assets/projects/des-gothic/dg6.png",
  },
  {
    id: "illustration",
    name: "Illustration",
    category: "visual-char",
    number: "03",
    description:
      "A fully realized summoning. Available in both Traditional (A4) and",
    features: [
      "Waist-up: 460k (Tradi) / 460k (Digi)",
      "Halfbody: 550k (Tradi) / 550k (Digi)",
      "Fullbody: 650k (Tradi) / 650k (Digi)",
      "Highly detailed & atmospheric rendering",
      "Custom backgrounds & complex lighting",
    ],
    price: "From 460k VND",
    image: "/assets/projects/visuals/kantel-board.png",
  },
];

export default function Pact() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const imagesRef = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      const stage = stageRef.current;
      const cards = cardsRef.current.filter(Boolean);
      const images = imagesRef.current.filter(Boolean);

      if (!stage || cards.length !== 3) return;

      // PINNED SCROLL EXPERIENCE (Desktop & Mobile)
      gsap.set(cards, {
          xPercent: 120,
          yPercent: 8,
          scale: 0.86,
          autoAlpha: 0,
          rotationY: -8,
          transformPerspective: 1200,
          zIndex: 1,
        });

        gsap.set(cards[0], {
          xPercent: 0,
          yPercent: 0,
          scale: 1,
          autoAlpha: 1,
          rotationY: 0,
          zIndex: 3,
        });

        gsap.set(images, {
          scale: 1.12,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.4}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Card 01 exits, Card 02 enters
        timeline
          .to(
            cards[0],
            {
              xPercent: -115,
              yPercent: -5,
              scale: 0.82,
              autoAlpha: 0,
              rotationY: 8,
              duration: 1,
              ease: "power2.inOut",
            },
            0
          )
          .to(
            cards[1],
            {
              xPercent: 0,
              yPercent: 0,
              scale: 1,
              autoAlpha: 1,
              rotationY: 0,
              duration: 1,
              ease: "power3.out",
              onStart: () => {
                gsap.set(cards[1], { zIndex: 4 });
              },
            },
            0
          )
          .to(
            images[1],
            {
              scale: 1,
              duration: 1,
              ease: "none",
            },
            0
          );

        // Card 02 exits, Card 03 enters
        timeline
          .to(
            cards[1],
            {
              xPercent: -115,
              yPercent: -5,
              scale: 0.82,
              autoAlpha: 0,
              rotationY: 8,
              duration: 1,
              ease: "power2.inOut",
            },
            1.2
          )
          .to(
            cards[2],
            {
              xPercent: 0,
              yPercent: 0,
              scale: 1,
              autoAlpha: 1,
              rotationY: 0,
              duration: 1,
              ease: "power3.out",
              onStart: () => {
                gsap.set(cards[2], { zIndex: 5 });
              },
            },
            1.2
          )
          .to(
            images[2],
            {
              scale: 1,
              duration: 1,
              ease: "none",
            },
            1.2
          );

        // Subtle background image movement
        timeline.to(
          images[0],
          {
            scale: 1.25,
            xPercent: -4,
            duration: 1.2,
            ease: "none",
          },
          0
        );

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="pact"
      className="relative w-full bg-transparent overflow-clip"
    >
      {/* INTRO */}
      <div className="relative z-10 flex min-h-[48vh] flex-col items-center justify-center px-6 pt-24 pb-12 text-center md:min-h-[65vh] md:pt-32">
        <span className="mb-6 text-[10px] md:text-xs font-sans tracking-[0.5em] uppercase text-[#8a0303]">
          The Pact — 001
        </span>

        <h2 className="font-cinzel text-5xl md:text-8xl lg:text-9xl uppercase tracking-[0.08em] text-neutral-200 drop-shadow-2xl">
          Commissions
        </h2>

        <p className="mt-7 max-w-xl px-3 font-sans text-[10px] md:text-xs leading-7 tracking-[0.2em] uppercase text-neutral-500">
          Bind your vision to the canvas.
          <br />
          Select a tier of manifestation and let the nightmare take form.
        </p>

        <div className="mt-12 flex items-center gap-4 text-[9px] tracking-[0.35em] uppercase text-neutral-600">
          <span className="h-px w-10 bg-[#8a0303]/70" />
          Scroll to explore
          <span className="h-px w-10 bg-[#8a0303]/70" />
        </div>
      </div>

      {/* PINNED CINEMATIC CARD STAGE */}
      <div
        ref={stageRef}
        className="relative flex h-screen w-full items-center justify-center overflow-hidden px-4 md:px-10"
      >
        {/* Background atmosphere */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8a0303]/[0.035] blur-[120px]" />

          <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-[#8a0303]/20 to-transparent" />

          <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-[#8a0303]/20 to-transparent" />
        </div>

        {/* Desktop progress indicator */}
        <div className="pointer-events-none absolute right-8 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-5 md:flex">
          {tiers.map((tier, index) => (
            <div
              key={tier.id}
              className="flex items-center gap-3 text-[9px] tracking-[0.2em] text-neutral-600"
            >
              <span>{tier.number}</span>
              <span
                className={`h-px w-5 ${
                  index === 0 ? "bg-[#8a0303]" : "bg-neutral-800"
                }`}
              />
            </div>
          ))}
        </div>

        {/* CARDS */}
        <div className="absolute left-1/2 top-1/2 z-10 h-[min(640px,82vh)] w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 -translate-y-1/2 md:h-[min(680px,76vh)] md:w-full">
          {tiers.map((tier, index) => (
            <article
              key={tier.id}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="group absolute left-0 top-0 flex h-full w-full flex-col overflow-hidden rounded-sm border border-neutral-800/80 bg-[#080808] shadow-[0_20px_100px_rgba(0,0,0,0.5)] md:flex-row"
              style={{
                zIndex: 3 - index,
              }}
            >
              {/* IMAGE */}
              <div className="relative h-[210px] sm:h-[250px] w-full shrink-0 overflow-hidden border-b border-neutral-900 md:h-full md:w-[46%] md:border-b-0 md:border-r">
                <div
                  ref={(el) => {
                    if (el) imagesRef.current[index] = el;
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={tier.image}
                    alt={tier.name}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, 46vw"
                    className="object-cover object-top opacity-60 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-90 group-hover:grayscale-0"
                  />
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/10 to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#080808]/60" />

                <span className="absolute left-6 top-6 font-cinzel text-5xl text-white/40 md:left-8 md:top-8 md:text-7xl">
                  {tier.number}
                </span>

                <span className="absolute bottom-6 left-6 text-[9px] tracking-[0.4em] uppercase text-neutral-300/60 md:bottom-8 md:left-8">
                  The Manifestation
                </span>
              </div>

              {/* CONTENT */}
              <div className="flex min-w-0 flex-1 flex-col p-6 md:p-10 lg:p-14">
                <div className="mb-7 flex items-center justify-between border-b border-neutral-900 pb-5">
                  <span className="text-[9px] tracking-[0.4em] uppercase text-[#8a0303]">
                    Commission / {tier.number}
                  </span>

                  <span className="text-[9px] tracking-[0.3em] uppercase text-neutral-600">
                    Available
                  </span>
                </div>

                <div className="mb-5">
                  <h3 className="font-cinzel text-2xl uppercase leading-tight tracking-[0.08em] text-neutral-100 md:text-3xl lg:text-4xl">
                    {tier.name}
                  </h3>

                  <p className="mt-5 font-sans text-lg tracking-[0.2em] text-[#a20a0a] md:text-xl">
                    {tier.price}
                  </p>
                </div>

                <p className="mb-7 max-w-md font-sans text-[10px] leading-7 tracking-[0.18em] text-neutral-500 md:text-xs">
                  {tier.description}
                </p>

                <div className="mb-4 text-[9px] tracking-[0.35em] uppercase text-neutral-600">
                  Included in this pact
                </div>

                <ul className="mb-9 flex flex-col gap-3">
                  {tier.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 font-sans text-[9px] leading-relaxed tracking-[0.12em] text-neutral-400 md:text-[10px]"
                    >
                      <span className="text-[#8a0303]">✦</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center gap-5 border-t border-neutral-900 pt-6">
                  <Link
                    href={`/works?category=${tier.category}`}
                    className="group/btn relative flex flex-1 items-center justify-between overflow-hidden border border-neutral-700 px-5 py-4 text-[9px] tracking-[0.3em] uppercase text-neutral-300 transition-all duration-500 hover:border-[#8a0303] hover:bg-[#8a0303]/10 hover:text-white md:px-7"
                  >
                    <span>Summon</span>
                    <span className="text-[#8a0303] transition-transform duration-300 group-hover/btn:translate-x-2">
                      →
                    </span>
                  </Link>

                  <span className="hidden text-[8px] tracking-[0.2em] uppercase text-neutral-700 sm:block">
                    Select your fate
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* ENDING */}
      <div className="relative flex min-h-[55vh] flex-col items-center justify-center px-6 py-28 text-center">
        <span className="mb-8 text-[9px] tracking-[0.5em] uppercase text-[#8a0303]">
          The Choice Is Yours
        </span>

        <h3 className="max-w-3xl font-cinzel text-3xl uppercase leading-relaxed tracking-[0.12em] text-neutral-200 md:text-5xl">
          Your vision.
          <br />
          <span className="text-[#8a0303]">Our manifestation.</span>
        </h3>

        <p className="mt-8 max-w-md font-sans text-[10px] leading-7 tracking-[0.2em] text-neutral-500">
          Every creation begins with an idea. Choose your pact and bring your
          imagination into existence.
        </p>

        <div className="mt-12 h-16 w-px bg-gradient-to-b from-[#8a0303] to-transparent" />
      </div>
    </section>
  );
}
