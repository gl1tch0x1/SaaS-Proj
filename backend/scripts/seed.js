import "dotenv/config";

import { initFirebaseAdmin, getDb } from "../src/config/firebaseAdmin.js";

async function seedCollection(collection, docs) {
  const batch = getDb().batch();
  docs.forEach((doc) => {
    const ref = getDb().collection(collection).doc();
    batch.set(ref, doc);
  });
  await batch.commit();
  console.log(`Seeded ${docs.length} docs in ${collection}`);
}

async function run() {
  initFirebaseAdmin();
  const orgId = process.env.SEED_ORG_ID || "default-org";

  const now = new Date().toISOString();

  await seedCollection("products", [
    { name: "Premium Hoodie", sku: "SKU-1001", category: "Apparel", stock: 64, price: "$59.00", status: "Published", variants: ["Black", "Blue"], orgId, createdAt: now, added: now.slice(0, 10) },
    { name: "Wireless Earbuds", sku: "SKU-1002", category: "Electronics", stock: 18, price: "$129.00", status: "Low Stock", variants: ["Standard"], orgId, createdAt: now, added: now.slice(0, 10) }
  ]);

  await seedCollection("categories", [
    { name: "Apparel", sold: "$12,320.00", stock: 248, orgId, createdAt: now, added: now.slice(0, 10) },
    { name: "Electronics", sold: "$29,810.00", stock: 94, orgId, createdAt: now, added: now.slice(0, 10) }
  ]);

  await seedCollection("discounts", [
    { code: "WELCOME15", name: "Welcome Discount", type: "Percentage Discount", value: "15", appliesTo: "All Products", usageLimit: "1000", orgId, createdAt: now },
    { code: "SHIPFREE20", name: "Shipping Boost", type: "Free Shipping", value: "0", appliesTo: "All Products", usageLimit: "500", orgId, createdAt: now }
  ]);

  console.log("Seed complete.");
}

run().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
