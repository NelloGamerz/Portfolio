export function useScrollAnimation() {
  return (variant) => ({
    variants: variant,
    initial: 'hidden',
    whileInView: 'show',
    viewport: { once: true, amount: 0.2 },
  })
}
