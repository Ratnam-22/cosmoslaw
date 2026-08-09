import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animationTokens } from '@/styles/tokens';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const animateStaggeredCards = (cards: HTMLElement[], triggerContainer: HTMLElement) => {
  if (!cards.length || !triggerContainer) return;

  gsap.fromTo(
    cards,
    { opacity: 0, y: 50, scale: 0.96 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: animationTokens.durations.normal,
      stagger: 0.12,
      ease: animationTokens.easings.expoOut,
      scrollTrigger: {
        trigger: triggerContainer,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    }
  );
};
