/* Los datos de contacto viajan sellados en el HTML: no se leen a simple vista ni los juntan
   los bots que buscan emails y teléfonos. No es un secreto: se abren al tocar el botón. */
export const seal = (text: string) => btoa([...text].reverse().join(""));
export const unseal = (sealed: string) => [...atob(sealed)].reverse().join("");
