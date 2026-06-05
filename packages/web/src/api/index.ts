import { Hono } from "hono";
import { cors } from "hono/cors";
import { db } from "./database";
import * as schema from "./database/schema";
import { eq } from "drizzle-orm";

const app = new Hono()
  .basePath("api")
  .use(cors({ origin: "*" }))
  .get("/health", (c) => c.json({ status: "ok" }, 200))

  // Submit a quote request
  .post("/quotes", async (c) => {
    try {
      const body = await c.req.json();
      const [quote] = await db
        .insert(schema.quoteRequests)
        .values({
          name: body.name,
          email: body.email,
          phone: body.phone,
          address: body.address,
          serviceType: body.serviceType,
          description: body.description,
          urgency: body.urgency,
          treeSize: body.treeSize || null,
          nearStructures: body.nearStructures || null,
          stormDamage: body.stormDamage || null,
          cleanupNeeded: body.cleanupNeeded || null,
          accessDifficulty: body.accessDifficulty || null,
          photoUrls: body.photoUrls ? JSON.stringify(body.photoUrls) : null,
          status: "pending",
        })
        .returning();
      return c.json({ success: true, id: quote.id }, 201);
    } catch (err) {
      return c.json({ success: false, error: "Failed to submit quote" }, 500);
    }
  })

  // Get all quotes (admin)
  .get("/quotes", async (c) => {
    const quotes = await db.select().from(schema.quoteRequests).all();
    return c.json({ quotes }, 200);
  })

  // Get testimonials
  .get("/testimonials", async (c) => {
    const items = await db.select().from(schema.testimonials).all();
    return c.json({ testimonials: items }, 200);
  })

  // Seed testimonials
  .post("/seed", async (c) => {
    const existing = await db.select().from(schema.testimonials).all();
    if (existing.length > 0) {
      return c.json({ message: "Already seeded" }, 200);
    }
    await db.insert(schema.testimonials).values([
      {
        name: "Mike Hendricks",
        location: "Ames, IA",
        rating: 5,
        text: "Called Finco on a Sunday after a storm dropped a massive oak limb on my fence. They were out within 2 hours, had everything cleared by nightfall. Insane response time.",
        service: "Emergency Tree Removal",
      },
      {
        name: "Sarah Kowalski",
        location: "Nevada, IA",
        rating: 5,
        text: "Got three quotes, Finco was competitive and actually showed up on time. Did a beautiful job trimming our silver maple — looks like a different yard.",
        service: "Tree Trimming",
      },
      {
        name: "Dave Olson",
        location: "Story City, IA",
        rating: 5,
        text: "Had four stumps in the yard from a previous owner. Finco ground every one of them in half a day. Yard looks amazing. Will use again for firewood delivery.",
        service: "Stump Grinding",
      },
      {
        name: "Tom Fischer",
        location: "Huxley, IA",
        rating: 5,
        text: "Ordered a full cord of split firewood for winter. Delivered neatly stacked, exactly on time, and the wood is excellent quality. Way better than the box stores.",
        service: "Firewood Delivery",
      },
      {
        name: "Rachel Bennett",
        location: "Gilbert, IA",
        rating: 5,
        text: "Finco trimmed a giant cottonwood that was hanging over our roof. Professional, fast, and left the yard cleaner than when they arrived. Highly recommend.",
        service: "Tree Trimming",
      },
      {
        name: "Joe Marsh",
        location: "Ames, IA",
        rating: 5,
        text: "Used the photo upload feature on the website to get a quote. Had a callback in under an hour with a solid estimate. Super easy process.",
        service: "Photo Estimate",
      },
    ]);
    return c.json({ message: "Seeded" }, 201);
  });

export type AppType = typeof app;
export default app;
