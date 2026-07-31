import { query } from "./db";
import type { Product } from "./catalog-data";

const LARAVEL_API_URL = process.env.LARAVEL_API_URL || "http://127.0.0.1:8000/api";

export async function getProductsFromDb(): Promise<Product[]> {
  // 1. Primary: Fetch from Laravel REST API
  try {
    const res = await fetch(`${LARAVEL_API_URL}/products`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data: Product[] = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    }
  } catch {
    // API server offline, proceed to Direct DB Fallback
  }

  // 2. Fallback: Direct MySQL Pool Query
  try {
    const products: any[] = await query(`
      SELECT 
        p.id,
        p.slug,
        p.name,
        ROUND(p.base_price / 100) AS price,
        c.name AS category,
        c.type,
        p.material,
        p.occasion,
        p.description,
        p.is_new AS isNew
      FROM products p
      JOIN categories c ON p.category_id = c.id
      WHERE p.is_active = TRUE AND p.deleted_at IS NULL
      ORDER BY p.id ASC
    `);

    if (!products.length) return [];

    const productIds = products.map((p) => p.id);

    const variants: any[] = await query(
      `SELECT product_id, color, size FROM product_variants WHERE product_id IN (?) AND is_active = TRUE`,
      [productIds]
    );

    const images: any[] = await query(
      `SELECT product_id, path FROM product_images WHERE product_id IN (?) ORDER BY sort_order ASC`,
      [productIds]
    );

    return products.map((p) => {
      const pVariants = variants.filter((v) => v.product_id === p.id);
      const pImages = images.filter((img) => img.product_id === p.id).map((img) => img.path);

      const colors = [...new Set(pVariants.map((v) => v.color))];
      const size = pVariants[0]?.size || "mediano";

      return {
        slug: p.slug,
        name: p.name,
        price: p.price,
        category: p.category,
        type: p.type,
        colors: colors.length > 0 ? colors : ["Único"],
        material: p.material,
        size,
        occasion: p.occasion,
        description: p.description,
        isNew: Boolean(p.isNew),
        images: pImages.length > 0 ? pImages : ["/placeholder.jpg"],
      };
    });
  } catch (error) {
    console.error("Error fetching products from database:", error);
    return [];
  }
}

export async function getProductBySlugFromDb(slug: string): Promise<Product | undefined> {
  // 1. Primary: Fetch from Laravel REST API
  try {
    const res = await fetch(`${LARAVEL_API_URL}/products/${slug}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data: Product = await res.json();
      if (data && data.slug) {
        return data;
      }
    }
  } catch {
    // API server offline, proceed to Direct DB Fallback
  }

  // 2. Fallback: Direct MySQL Pool Query
  try {
    const products: any[] = await query(
      `
      SELECT 
        p.id,
        p.slug,
        p.name,
        ROUND(p.base_price / 100) AS price,
        c.name AS category,
        c.type,
        p.material,
        p.occasion,
        p.description,
        p.is_new AS isNew
      FROM products p
      JOIN categories c ON p.category_id = c.id
      WHERE p.slug = ? AND p.is_active = TRUE AND p.deleted_at IS NULL
    `,
      [slug]
    );

    if (!products.length) return undefined;
    const p = products[0];

    const variants: any[] = await query(
      `SELECT color, size FROM product_variants WHERE product_id = ? AND is_active = TRUE`,
      [p.id]
    );

    const images: any[] = await query(
      `SELECT path FROM product_images WHERE product_id = ? ORDER BY sort_order ASC`,
      [p.id]
    );

    const colors = [...new Set(variants.map((v) => v.color))];
    const size = variants[0]?.size || "mediano";

    return {
      slug: p.slug,
      name: p.name,
      price: p.price,
      category: p.category,
      type: p.type,
      colors: colors.length > 0 ? colors : ["Único"],
      material: p.material,
      size,
      occasion: p.occasion,
      description: p.description,
      isNew: Boolean(p.isNew),
      images: images.map((img) => img.path),
    };
  } catch (error) {
    console.error(`Error fetching product ${slug} from database:`, error);
    return undefined;
  }
}
