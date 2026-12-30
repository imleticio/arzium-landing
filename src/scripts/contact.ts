import { unseal } from "./seal";

/* [data-wa] abre WhatsApp con el mensaje de [data-say]; [data-mail] lo pone en un correo y copia la dirección. */
document.addEventListener("click", (e) => {
  const el = (e.target as Element).closest<HTMLElement>("[data-wa], [data-mail]");
  if (!el) return;
  e.preventDefault();
  if (el.dataset.wa) {
    window.open(`https://wa.me/${unseal(el.dataset.wa)}?text=${encodeURIComponent(el.dataset.say ?? "")}`, "_blank", "noopener");
    return;
  }
  const mail = unseal(el.dataset.mail!);
  // Muchas computadoras no tienen un correo configurado: la dirección copiada sirve igual.
  navigator.clipboard?.writeText(mail).then(() => {
    el.dataset.copied = "";
    const status = document.querySelector("[data-contact-status]");
    if (status) status.textContent = "Email copiado";
    window.setTimeout(() => { delete el.dataset.copied; if (status) status.textContent = ""; }, 2400);
  }, () => {});
  location.href = `mailto:${mail}?subject=${encodeURIComponent("Quiero contarles un proyecto")}&body=${encodeURIComponent(el.dataset.say ?? "")}`;
});
