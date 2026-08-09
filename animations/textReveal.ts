import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animationTokens } from '@/styles/tokens';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const animateTextReveal = (element: HTMLElement, delay = 0) => {
  if (!element) return;

  gsap.fromTo(
    element,
    { opacity: 0, y: 35 },
    {
      opacity: 1,
      y: 0,
      duration: animationTokens.durations.normal,
      delay,
      ease: animationTokens.easings.expoOut,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    }
  );
};
