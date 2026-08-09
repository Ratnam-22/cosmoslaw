export const breakpoints = {
  xs320: '320px',
  xs375: '375px',
  xs390: '390px',
  xs414: '414px',
  sm480: '480px',
  sm576: '576px',
  sm640: '640px',
  md768: '768px',
  md820: '820px',
  lg1024: '1024px',
  xl1280: '1280px',
  xl1440: '1440px',
  xxl1600: '1600px',
  xxl1920: '1920px',
  ultra2560: '2560px',
} as const;

export type Breakpoints = typeof breakpoints;
