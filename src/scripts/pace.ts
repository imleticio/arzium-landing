/* Freno del scroll: un envión del trackpad recorre varias pantallas y se saltea escenas enteras.
   Dentro de las secciones que se cuentan con el scroll, y solo hacia abajo, lo que pasa del ritmo se descarta.
   Un movimiento normal pasa entero. Teclado, barra, enlaces y pantallas táctiles no se tocan. */
const STORIES = ".chores, .about, .night, [data-numa], .flow.is-pinned, .veylo, [data-yours], .try-grid, [data-layers]";
/** En pantallas: cuánto pasa de golpe y cuánto se recupera por segundo. */
const BURST = 0.4, RATE = 0.9;

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const stories = [...document.querySelectorAll<HTMLElement>(STORIES)];
  const inStory = () => stories.some((el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return top < innerHeight * 0.2 && bottom > innerHeight * 0.8;
  });
  /** Algo adentro que se scrollea por su cuenta: se deja como está. */
  const scrollsInside = (from: EventTarget | null) => {
    for (let el = from instanceof Element ? from : null; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
    }
    return false;
  };

  let left = BURST, last = 0; // el cupo disponible, en pantallas
  let at = 0, to = 0, before = 0, frame = 0;

  const tick = (now: number) => {
    /* Si algo más movió la página (un enlace, el teclado), manda eso. */
    if (Math.abs(scrollY - at) > 2) { frame = 0; return; }
    const dt = Math.min(0.05, (now - before) / 1000);
    before = now;
    const next = Math.abs(to - scrollY) < 1 ? to : scrollY + (to - scrollY) * (1 - Math.exp(-dt * 20));
    /* Al menos un píxel: el navegador puede redondear la posición. */
    scrollTo({ top: next === to ? to : to > scrollY ? Math.max(next, scrollY + 1) : Math.min(next, scrollY - 1), behavior: "instant" });
    at = scrollY;
    frame = next === to ? 0 : requestAnimationFrame(tick);
  };

  /* Un clic o una tecla pueden mover la página: el freno suelta antes, para no cancelarles el viaje. */
  const release = () => { cancelAnimationFrame(frame); frame = 0; };
  for (const type of ["click", "keydown", "pointerdown"]) addEventListener(type, release, { capture: true, passive: true });

  /* Los navegadores solo dejan frenar un gesto desde su primer evento: por eso se lleva el gesto completo. */
  addEventListener("wheel", (e) => {
    if (e.defaultPrevented || !e.cancelable || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || scrollsInside(e.target)) return;
    e.preventDefault();
    let move = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
    const now = performance.now();
    left = Math.min(BURST, left + ((now - last) / 1000) * RATE);
    last = now;
    if (move > 0 && inStory()) {
      move = Math.min(move, left * innerHeight);
      left -= move / innerHeight;
    }
    if (!frame) { at = to = scrollY; before = now; }
    to = Math.min(document.documentElement.scrollHeight - innerHeight, Math.max(0, to + move));
    if (!frame && to !== scrollY) frame = requestAnimationFrame(tick);
  }, { passive: false });
}
