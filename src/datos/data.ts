export interface Artesano {
  id: number;
  nombre: string;
  ciudad: string;
  especialidad: string;
  imagen: string;
}

export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  descripcion: string;
  imagen: string;
  artesanoId?: number;
}

export interface Categoria {
  nombre: string;
  slug: string;
}

export const artesanos: Artesano[] = [
  {
    id: 1,
    nombre: "Taller Tejedores del Sur",
    ciudad: "Sígsig",
    especialidad: "Tejido tradicional de sombreros y bolsos en paja toquilla.",
    imagen: "/images/poncho.svg",
  },
  {
    id: 2,
    nombre: "Alfarería La Convención",
    ciudad: "Cuenca",
    especialidad: "Cerámica esmaltada con motivos cañaris y barro utilitario.",
    imagen: "/images/jarron.svg",
  },
  {
    id: 3,
    nombre: "Orfebrería Filigrana Real",
    ciudad: "Chordeleg",
    especialidad: "Joyería fina trabajada hilo por hilo en plata 950.",
    imagen: "/images/aretes.svg",
  },
];

export const productos: Producto[] = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0,
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    imagen: "/images/sombrero.svg",
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5,
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    imagen: "/images/jarron.svg",
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0,
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    imagen: "/images/aretes.svg",
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0,
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    imagen: "/images/poncho.svg",
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    imagen: "/images/taza.svg",
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0,
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    imagen: "/images/bolso.svg",
  },
  {
    id: 7,
    nombre: "Alpargatas artesanales",
    categoria: "Calzado",
    precio: 24.0,
    descripcion: "Cosidas a mano con suela de cabuya y tela resistente.",
    imagen: "/images/alpargatas.svg",
  },
  {
    id: 8,
    nombre: "Cuadro de hojalata repujada",
    categoria: "Decoración",
    precio: 38.0,
    descripcion: "Relieve metálico trabajado a mano con motivos tradicionales del Austro.",
    imagen: "/images/hojalata.svg",
  },
  {
    id: 9,
    nombre: "Cesta de mimbre trenzado",
    categoria: "Hogar",
    precio: 19.5,
    descripcion: "Canasto tejido en fibras naturales ideal para frutas o pan.",
    imagen: "/images/cesta.svg",
  },
];

const mapaCategorias = new Map<string, Categoria>();

for (const producto of productos) {
  const slug = producto.categoria
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (!mapaCategorias.has(slug)) {
    mapaCategorias.set(slug, {
      nombre: producto.categoria,
      slug,
    });
  }
}

export const categorias: Categoria[] = Array.from(mapaCategorias.values());