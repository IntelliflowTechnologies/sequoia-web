import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const DURATION = {
  fast: 0.35,
  base: 0.7,
  slow: 1.0,
  xslow: 1.4,
} as const;

export const EASE = {
  out: "power2.out",
  inOut: "power3.inOut",
  elegant: "expo.out",
  bounce: "back.out(1.4)",
} as const;

export const STAGGER = {
  tight: 0.08,
  normal: 0.12,
  loose: 0.22,
} as const;

export const DEFAULT_TRIGGER = {
  start: "top 82%",
  once: true,
} as const;

export function fadeUp(
  targets: gsap.TweenTarget,
  options: {
    delay?: number;
    duration?: number;
    stagger?: number;
    trigger?: Element | string;
    start?: string;
    y?: number;
  } = {}
) {
  const {
    delay = 0,
    duration = DURATION.slow,
    stagger = 0,
    trigger,
    start = DEFAULT_TRIGGER.start,
    y = 48,
  } = options;

  const vars: gsap.TweenVars = {
    y: 0,
    opacity: 1,
    duration,
    delay,
    ease: EASE.out,
    stagger,
  };

  if (trigger) {
    return gsap.from(targets, {
      y,
      opacity: 0,
      ...vars,
      scrollTrigger: { trigger, start, once: true },
    });
  }

  return gsap.from(targets, { y, opacity: 0, ...vars });
}

export function fadeIn(
  targets: gsap.TweenTarget,
  options: {
    delay?: number;
    duration?: number;
    trigger?: Element | string;
    start?: string;
  } = {}
) {
  const {
    delay = 0,
    duration = DURATION.base,
    trigger,
    start = DEFAULT_TRIGGER.start,
  } = options;

  const vars: gsap.TweenVars = { opacity: 1, duration, delay, ease: EASE.out };

  if (trigger) {
    return gsap.from(targets, {
      opacity: 0,
      ...vars,
      scrollTrigger: { trigger, start, once: true },
    });
  }

  return gsap.from(targets, { opacity: 0, ...vars });
}

export function revealClip(
  targets: gsap.TweenTarget,
  options: {
    delay?: number;
    duration?: number;
    stagger?: number;
    trigger?: Element | string;
    start?: string;
    direction?: "up" | "left" | "right";
  } = {}
) {
  const {
    delay = 0,
    duration = DURATION.slow,
    stagger = 0,
    trigger,
    start = DEFAULT_TRIGGER.start,
    direction = "up",
  } = options;

  const clipFrom =
    direction === "up"
      ? "inset(0 0 100% 0)"
      : direction === "left"
        ? "inset(0 100% 0 0)"
        : "inset(0 0 0 100%)";

  const vars: gsap.TweenVars = {
    clipPath: "inset(0 0 0% 0)",
    duration,
    delay,
    ease: EASE.elegant,
    stagger,
  };

  if (trigger) {
    return gsap.from(targets, {
      clipPath: clipFrom,
      ...vars,
      scrollTrigger: { trigger, start, once: true },
    });
  }

  return gsap.from(targets, { clipPath: clipFrom, ...vars });
}

export function lineGrow(
  targets: gsap.TweenTarget,
  options: {
    delay?: number;
    duration?: number;
    trigger?: Element | string;
    start?: string;
  } = {}
) {
  const {
    delay = 0,
    duration = DURATION.base,
    trigger,
    start = DEFAULT_TRIGGER.start,
  } = options;

  const vars: gsap.TweenVars = {
    scaleX: 1,
    duration,
    delay,
    ease: EASE.out,
    transformOrigin: "left center",
  };

  if (trigger) {
    return gsap.from(targets, {
      scaleX: 0,
      ...vars,
      scrollTrigger: { trigger, start, once: true },
    });
  }

  return gsap.from(targets, { scaleX: 0, ...vars });
}

export function countUp(
  targets: Element[],
  options: { duration?: number; trigger?: Element | string; start?: string } = {}
) {
  const {
    duration = 2.0,
    trigger,
    start = DEFAULT_TRIGGER.start,
  } = options;

  targets.forEach((el) => {
    const target = parseFloat(el.getAttribute("data-target") || "0");

    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: target,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = Math.round(obj.val).toString();
      },
    });

    if (trigger) {
      tween.pause();
      ScrollTrigger.create({
        trigger,
        start,
        once: true,
        onEnter: () => tween.play(),
      });
    }
  });
}
