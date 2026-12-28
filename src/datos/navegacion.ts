export interface ItemMenu {
  texto: string;
  href: string;
}

export const menuPrincipal: ItemMenu[] = [
  { texto: "Inicio", href: "/" },
  { texto: "Catálogo", href: "/Catalogo" },
  { texto: "Artesanos", href: "/#artesanos" },
  { texto: "Nosotros", href: "/Nosotros" },
  { texto: "Contacto", href: "/Contacto" },
];

export function esActivo(href: string, rutaActual: string): boolean {
  const rutaLimpia = href.split("#")[0] || "/";
  if (rutaLimpia === "/") {
    return rutaActual === "/";
  }
  return rutaActual === rutaLimpia || rutaActual.startsWith(`${rutaLimpia}/`);
}