export const zIndex = {
  canvas: -1,
  base: 0,
  content: 1,
  sticky: 10,
  header: 100,
  drawer: 200,
  modal: 300,
  toast: 400,
  cursor: 9999,
} as const;

export type ZIndex = typeof zIndex;
