import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animationTokens } from '@/styles/tokens';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const animateCounter = (
  element: HTMLElement,
  endValue: number,
  prefix = '',
  suffix = ''
) => {
  if (!element) return;

  const obj = { val: 0 };

  gsap.to(obj, {
    val: endValue,
    duration: animationTokens.durations.slow,
    ease: animationTokens.easings.expoOut,
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    onUpdate: () => {
      element.innerText = `${prefix}${Math.floor(obj.val).toLocaleString()}${suffix}`;
    },
  });
};
