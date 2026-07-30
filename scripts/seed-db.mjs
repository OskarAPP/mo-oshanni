import mysql from "mysql2/promise";

const connection = await mysql.createConnection({
  host: "127.0.0.1",
  port: 3306,
  user: "root",
  password: "",
  database: "hanni",
});

console.log("Connected to MySQL database 'hanni'!");

const categories = [
  {
    name: "Diademas",
    slug: "diademas",
    type: "diadema",
    image: "https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&w=640&q=80",
    sort_order: 1,
  },
  {
    name: "Clips de Brillo",
    slug: "clips",
    type: "clip",
    image: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=640&q=80",
    sort_order: 2,
  },
  {
    name: "Sets para Fiesta",
    slug: "sets",
    type: "set",
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=640&q=80",
    sort_order: 3,
  },
  {
    name: "Colecciones Especiales",
    slug: "colecciones",
    type: "set",
    image: "https://images.unsplash.com/photo-1467043237213-65f2da53396f?auto=format&fit=crop&w=640&q=80",
    sort_order: 4,
  },
];

const categoryIdMap = new Map();

for (const cat of categories) {
  const [result] = await connection.execute(
    `INSERT INTO categories (name, slug, type, image, sort_order)
     VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE name=VALUES(name), type=VALUES(type), image=VALUES(image), sort_order=VALUES(sort_order)`,
    [cat.name, cat.slug, cat.type, cat.image, cat.sort_order]
  );
  
  const [rows] = await connection.execute("SELECT id FROM categories WHERE slug = ?", [cat.slug]);
  categoryIdMap.set(cat.slug, rows[0].id);
  categoryIdMap.set(cat.name, rows[0].id);
}

console.log("Categories seeded!");

const products = [
  {
    slug: "lazito-aurora",
    name: "Lazito Aurora",
    price: 269,
    categorySlug: "clips",
    categoryName: "Clips",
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
    categorySlug: "diademas",
    categoryName: "Diademas",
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
    categorySlug: "sets",
    categoryName: "Sets",
    type: "set",
    colors: ["Rosa Rubor", "Oro Rosa"],
    material: "Tul y algodón",
    size: "mediano",
    occasion: "ceremonia",
    isNew: false,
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
    categorySlug: "clips",
    categoryName: "Clips",
    type: "clip",
    colors: ["Menta suave"],
    material: "Algodón orgánico",
    size: "mini",
    occasion: "diario",
    isNew: false,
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
    categorySlug: "diademas",
    categoryName: "Diademas",
    type: "diadema",
    colors: ["Lavanda pálido"],
    material: "Terciopelo",
    size: "mediano",
    occasion: "fiesta",
    isNew: false,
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
    categorySlug: "sets",
    categoryName: "Sets",
    type: "set",
    colors: ["Crema", "Oro Rosa"],
    material: "Satín y perla sintética",
    size: "grande",
    occasion: "ceremonia",
    isNew: false,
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
    categorySlug: "clips",
    categoryName: "Clips",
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
    categorySlug: "diademas",
    categoryName: "Diademas",
    type: "diadema",
    colors: ["Melocotón silenciado"],
    material: "Lino y rayón",
    size: "grande",
    occasion: "fiesta",
    isNew: false,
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
    categorySlug: "sets",
    categoryName: "Sets",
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

for (const p of products) {
  const categoryId = categoryIdMap.get(p.categorySlug) || categoryIdMap.get(p.categoryName);
  const basePriceCentavos = Math.round(p.price * 100);

  await connection.execute(
    `INSERT INTO products (category_id, slug, name, description, base_price, material, occasion, is_new, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, TRUE)
     ON DUPLICATE KEY UPDATE
       category_id=VALUES(category_id), name=VALUES(name), description=VALUES(description),
       base_price=VALUES(base_price), material=VALUES(material), occasion=VALUES(occasion), is_new=VALUES(is_new)`,
    [categoryId, p.slug, p.name, p.description, basePriceCentavos, p.material, p.occasion, p.isNew ? 1 : 0]
  );

  const [prodRows] = await connection.execute("SELECT id FROM products WHERE slug = ?", [p.slug]);
  const productId = prodRows[0].id;

  for (const color of p.colors) {
    const sku = `${p.slug}-${color.toLowerCase().replace(/\s+/g, "-")}-${p.size}`;
    await connection.execute(
      `INSERT INTO product_variants (product_id, sku, color, size, stock, is_active)
       VALUES (?, ?, ?, ?, 50, TRUE)
       ON DUPLICATE KEY UPDATE stock=VALUES(stock)`,
      [productId, sku, color, p.size]
    );
  }

  // Clear existing images for clean seed
  await connection.execute("DELETE FROM product_images WHERE product_id = ?", [productId]);

  for (let idx = 0; idx < p.images.length; idx++) {
    await connection.execute(
      `INSERT INTO product_images (product_id, path, alt, sort_order, is_primary)
       VALUES (?, ?, ?, ?, ?)`,
      [productId, p.images[idx], p.name, idx + 1, idx === 0 ? 1 : 0]
    );
  }
}

console.log("Products, variants, and images successfully seeded into MySQL!");

await connection.end();
