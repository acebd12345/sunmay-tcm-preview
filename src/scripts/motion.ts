import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReduced) {
  // 1. Subtle layered Hero entrance (starts visibly crisp so LCP never looks washed out)
  const heroItems = document.querySelectorAll('[data-hero-stagger]');
  if (heroItems.length > 0) {
    gsap.fromTo(
      heroItems,
      { y: 10 },
      {
        y: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform',
      }
    );
  }

  const wmChars = document.querySelectorAll('[data-wm-char]');
  if (wmChars.length > 0) {
    gsap.fromTo(
      wmChars,
      { y: 8 },
      {
        y: 0,
        duration: 0.58,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
      }
    );
  }

  const heroArt = document.querySelector('[data-hero-art]');
  if (heroArt) {
    gsap.fromTo(
      heroArt,
      { x: 14 },
      {
        x: 0,
        duration: 0.9,
        delay: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
      }
    );
  }

  // 2. Gentle floating butterfly along an organic arc
  const butterfly = document.querySelector('[data-butterfly]');
  if (butterfly) {
    gsap.to(butterfly, {
      y: -14,
      x: 10,
      rotation: 4,
      duration: 4.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }

  // 3. Breeze sway on botanical herb sprig
  const sprigs = document.querySelectorAll('[data-breeze]');
  sprigs.forEach((el) => {
    gsap.to(el, {
      rotation: 2.2,
      x: 3,
      duration: 5.2,
      repeat: -1,
      yoyo: true,
      transformOrigin: 'bottom center',
      ease: 'sine.inOut',
    });
  });

  // 4. Editorial scroll reveal (once: true, subtle movement & never fades out content)
  const reveals = document.querySelectorAll('[data-reveal]');
  reveals.forEach((el) => {
    gsap.fromTo(
      el,
      { y: 14, opacity: 0.82 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      }
    );
  });

  // 5. Subtle parallax on clinic environment photography
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  parallaxEls.forEach((el) => {
    gsap.to(el, {
      y: -18,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8,
      },
    });
  });
}
