import gsap from 'gsap';
import { animationTokens } from '@/styles/tokens';

export const initHeroAnimations = (
  containerRef: HTMLElement,
  typographyRefs: HTMLElement[],
  ctaRef: HTMLElement,
  scrollIndicatorRef?: HTMLElement
) => {
  if (!containerRef) return null;

  const tl = gsap.timeline({
    defaults: {
      duration: animationTokens.durations.normal,
      ease: animationTokens.easings.expoOut,
    },
  });

  // Initial opacity set
  gsap.set(typographyRefs, { opacity: 0, y: 40 });
  if (ctaRef) gsap.set(ctaRef, { opacity: 0, y: 30 });
  if (scrollIndicatorRef) gsap.set(scrollIndicatorRef, { opacity: 0 });

  tl.to(typographyRefs, {
    opacity: 1,
    y: 0,
    stagger: 0.15,
    duration: animationTokens.durations.hero,
    ease: animationTokens.easings.power4Out,
  })
    .to(
      ctaRef,
      {
        opacity: 1,
        y: 0,
        duration: animationTokens.durations.normal,
      },
      '-=0.8'
    )
    .to(
      scrollIndicatorRef || [],
      {
        opacity: 1,
        duration: animationTokens.durations.fast,
      },
      '-=0.4'
    );

  return tl;
};
