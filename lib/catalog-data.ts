export type Product = {
  slug: string;
  name: string;
  price: number;
  category: "Clips" | "Diademas" | "Sets";
  type: "clip" | "diadema" | "set";
  colors: string[];
  material: string;
  size: "mini" | "mediano" | "grande";
  occasion: "diario" | "fiesta" | "ceremonia";
  description: string;
  isNew?: boolean;
  images: string[];
};

export const categories = [
  {
    name: "Diademas",
    slug: "diademas",
    image:
      "https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&w=640&q=80",
  },
  {
    name: "Clips de Brillo",
    slug: "clips",
    image:
      "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=640&q=80",
  },
  {
    name: "Sets para Fiesta",
    slug: "sets",
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=640&q=80",
  },
  {
    name: "Colecciones Especiales",
    slug: "colecciones",
    image:
      "https://images.unsplash.com/photo-1467043237213-65f2da53396f?auto=format&fit=crop&w=640&q=80",
  },
];

export const products: Product[] = [
  {
    slug: "lazito-aurora",
    name: "Lazito Aurora",
    price: 269,
    category: "Clips",
    type: "clip",
    colors: ["Rosa Rubor", "Lavanda Pálido"],
    material: "Satín italiano",
    size: "mediano",
    occasion: "fiesta",
    isNew: true,
    description: "Clip artesanal con doble capa satinada y centro perlado.",
    images: [
      "https://images.unsplash.com/photo-1469504512102-900f29606341?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    slug: "diadema-miel",
    name: "Diadema Miel Suave",
    price: 319,
    category: "Diademas",
    type: "diadema",
    colors: ["Melocotón", "Crema"],
    material: "Lino premium",
    size: "grande",
    occasion: "diario",
    isNew: true,
    description: "Diadema acolchada con acabado suave, ideal para uso diario.",
    images: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    slug: "set-luna-fiesta",
    name: "Set Luna Fiesta",
    price: 489,
    category: "Sets",
    type: "set",
    colors: ["Rosa Rubor", "Oro Rosa"],
    material: "Tul y algodón",
    size: "mediano",
    occasion: "ceremonia",
    description: "Set de 3 piezas coordinadas para eventos especiales.",
    images: [
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    slug: "clip-jardin-menta",
    name: "Clip Jardín Menta",
    price: 249,
    category: "Clips",
    type: "clip",
    colors: ["Menta suave"],
    material: "Algodón orgánico",
    size: "mini",
    occasion: "diario",
    description: "Clip mini de pétalos fruncidos para peinados suaves.",
    images: [
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    slug: "diadema-nube-lavanda",
    name: "Diadema Nube Lavanda",
    price: 339,
    category: "Diademas",
    type: "diadema",
    colors: ["Lavanda pálido"],
    material: "Terciopelo",
    size: "mediano",
    occasion: "fiesta",
    description: "Diadema flexible con volumen ligero y textura aterciopelada.",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    slug: "set-perlitas-encanto",
    name: "Set Perlitas Encanto",
    price: 529,
    category: "Sets",
    type: "set",
    colors: ["Crema", "Oro Rosa"],
    material: "Satín y perla sintética",
    size: "grande",
    occasion: "ceremonia",
    description: "Set de diadema + dos clips decorados con mini perlas.",
    images: [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    slug: "clip-suspiro-rosa",
    name: "Clip Suspiro Rosa",
    price: 239,
    category: "Clips",
    type: "clip",
    colors: ["Rosa Rubor"],
    material: "Satín suave",
    size: "mini",
    occasion: "diario",
    isNew: true,
    description: "Lazo mini con pinza antideslizante para cabello fino.",
    images: [
      "https://images.unsplash.com/photo-1514315384763-ba401779410f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1506863530036-1efeddceb993?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    slug: "diadema-sol-durazno",
    name: "Diadema Sol Durazno",
    price: 359,
    category: "Diademas",
    type: "diadema",
    colors: ["Melocotón silenciado"],
    material: "Lino y rayón",
    size: "grande",
    occasion: "fiesta",
    description: "Diadema estructurada con nudo central y textura ligera.",
    images: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    slug: "set-dulce-princesa",
    name: "Set Dulce Princesa",
    price: 569,
    category: "Sets",
    type: "set",
    colors: ["Rosa Rubor", "Menta suave"],
    material: "Algodón peinado",
    size: "mediano",
    occasion: "fiesta",
    isNew: true,
    description: "Cuatro piezas combinables para looks creativos.",
    images: [
      "https://images.unsplash.com/photo-1526510747491-58f928ec870f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1516726817505-f5ed825624d8?auto=format&fit=crop&w=900&q=80",
    ],
  },
];

export const testimonials = [
  {
    name: "Karen L.",
    text: "Los lazitos llegaron hermosos y súper suaves. A mi niña le encantaron.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Adriana M.",
    text: "Se ven premium, no jalan el cabello y los colores son preciosos.",
    avatar:
      "https://images.unsplash.com/photo-1546961329-78bef0414d7c?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Paola R.",
    text: "La presentación es divina, perfecto para regalo y para fotos.",
    avatar:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=300&q=80",
  },
];

export const heroSlides = [
  {
    title: "Lazitos hechos con amor",
    subtitle: "Diseños artesanales para peinados tiernos y elegantes.",
    cta: "Explorar Colección",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Suaves para cada día",
    subtitle: "Materiales delicados para cabello sensible de niñas.",
    cta: "Ver Recién Llegados",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Detalles para momentos especiales",
    subtitle: "Sets y diademas para ceremonia, fiesta y fotos familiares.",
    cta: "Comprar Ahora",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
  },
];

export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/shop", label: "Lo Nuevo" },
  { href: "/shop", label: "Catálogo Completo" },
  { href: "/shop?collection=especiales", label: "Colecciones Especiales" },
  { href: "/about", label: "Sobre Nosotros" },
  { href: "/contact", label: "Contacto" },
];

export const subCategories = ["Clips", "Diademas", "Sets"];

export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);
