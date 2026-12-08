/**
 * Movimiento con JavaScript (capa 2 del sistema de movimiento, ver global.css).
 *
 * GSAP se carga solo en la página que lo pide, con import dinámico: no pesa en las demás.
 * Con movimiento reducido no se carga y la página queda como se ve sin JavaScript.
 * GSAP escribe estilos con element.style (CSSOM), que la CSP del sitio permite; nunca
 * con atributos style en el HTML.
 *
 * Uso, dentro del <script> de un componente:
 *   const motion = await loadGsap();
 *   if (motion) motion.gsap.from('.pieza', { opacity: 0, y: 24 });
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export async function loadGsap() {
  if (prefersReducedMotion()) return null;
  const [{ gsap }, { ScrollTrigger }, { DrawSVGPlugin }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('gsap/DrawSVGPlugin'),
  ]);
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
  return { gsap, ScrollTrigger };
}
