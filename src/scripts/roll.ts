/* Cambia un importe como iOS: solo ruedan los dígitos que cambian; el viejo se va desenfocado
   y el nuevo llega desde el otro lado. Espera el marcado de Roll.astro y un texto "$ 1.234". */
const PREFIX = 2; // "$" y el espacio quedan fijos; el resto se alinea por la derecha

const glyph = (c: string) => {
  const g = document.createElement("i");
  g.textContent = c;
  return g;
};

export function roll(el: HTMLElement, text: string, up: boolean, instant = false) {
  const label = el.querySelector<HTMLElement>(".sr-only")!, view = el.querySelector<HTMLElement>(".roll")!;
  if (label.textContent === text) return;
  label.textContent = text;

  const chars = [...text];
  while (view.children.length > chars.length) view.children[PREFIX]!.remove();
  while (view.children.length < chars.length) view.children[PREFIX - 1]!.after(document.createElement("span"));
  view.style.setProperty("--count", String(chars.length));

  const y = up ? 1 : -1;
  let order = 0;
  chars.forEach((c, i) => {
    const slot = view.children[i] as HTMLElement;
    slot.style.setProperty("--i", String(i));
    if (slot.dataset.c === c) return;
    slot.dataset.c = c;
    const old = slot.lastElementChild as HTMLElement | null, next = glyph(c);
    if (instant) return slot.replaceChildren(next);
    /* Si venía otro cambio en camino, queda solo el último dígito saliendo. */
    slot.replaceChildren(...(old ? [old, next] : [next]));
    const delay = order++ * 35;
    if (old) {
      old.classList.add("is-out");
      old.animate(
        [{ translate: "0 0", scale: 1, opacity: 1, filter: "blur(0)" }, { translate: `0 ${y * -42}%`, scale: 0.7, opacity: 0, filter: "blur(.1em)" }],
        { duration: 320, delay, easing: "cubic-bezier(.4, 0, .6, 1)", fill: "both" },
      ).onfinish = () => old.remove();
    }
    next.animate(
      [{ translate: `0 ${y * 46}%`, scale: 0.7, opacity: 0, filter: "blur(.1em)" }, { opacity: 1, offset: 0.5 }, { translate: "0 0", scale: 1, opacity: 1, filter: "blur(0)" }],
      { duration: 620, delay: delay + 40, easing: "cubic-bezier(.2, 1.2, .35, 1)", fill: "backwards" },
    );
  });
}
