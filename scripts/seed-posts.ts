/**
 * Run once to seed sample blog posts:
 *   npx tsx scripts/seed-posts.ts
 *
 * Requires MONGODB_URI in .env.local
 */
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const MONGODB_URI = process.env.MONGODB_URI!;
if (!MONGODB_URI) throw new Error("MONGODB_URI not set");

const PostSchema = new mongoose.Schema({
  title:       String,
  slug:        { type: String, unique: true },
  excerpt:     String,
  content:     String,
  category:    String,
  coverImage:  String,
  author:      { type: String, default: "Fade & Blade" },
  publishedAt: { type: Date, default: Date.now },
  readMin:     Number,
});
const Post = mongoose.models.Post ?? mongoose.model("Post", PostSchema);

const POSTS = [
  {
    title:      "How to Maintain Your Fade Between Visits",
    slug:       "how-to-maintain-your-fade",
    excerpt:    "A clean fade looks best the day you leave the chair — but a few simple habits can keep it sharp for weeks.",
    category:   "Grooming Tips",
    readMin:    4,
    author:     "Marcus Reed",
    publishedAt: new Date("2026-05-20"),
    content: `<p>Getting a perfect fade is an art form. Keeping it sharp between visits? That's a discipline.</p>

<h2>1. Use the right products</h2>
<p>A light pomade or matte clay on the top keeps your style in place without weighing it down. Avoid heavy waxes near the faded sides — they emphasise any regrowth.</p>

<h2>2. Shape your neckline</h2>
<p>A beard trimmer on its lowest guard can keep your neckline clean. Follow the natural curve, two fingers above the Adam's apple.</p>

<h2>3. Moisturise your scalp</h2>
<p>Dry scalp makes fades look patchy. A dime-sized drop of lightweight scalp oil after your shower goes a long way.</p>

<h2>4. Book your next visit before you leave</h2>
<p>Three to four weeks is the sweet spot for most fade styles. Book it while you're still in the chair — it's the easiest way to stay consistent.</p>

<p>Come in and see us when you're ready for a refresh. The chair is always waiting.</p>`,
  },
  {
    title:      "The Straight-Razor Shave: What to Expect",
    slug:       "straight-razor-shave-guide",
    excerpt:    "Never had a hot-towel straight-razor shave? Here's what happens in the chair, why it's closer than any cartridge razor, and how to prepare your skin.",
    category:   "Services",
    readMin:    5,
    author:     "Elijah Osei",
    publishedAt: new Date("2026-05-12"),
    content: `<p>There's a reason the straight-razor shave has survived centuries. It's an experience as much as a service.</p>

<h2>The ritual</h2>
<p>We start with a hot towel to open the pores and soften the beard. A rich lather — worked in with a badger-hair brush — lifts each hair away from the skin. Then the blade does its work: a single, clean pass (or two, against and with the grain for ultra-smooth results).</p>

<h2>Why it's closer</h2>
<p>A cartridge razor cuts above the skin surface. A straight razor, in trained hands, cuts flush — removing the hair at the follicle opening without the multiple micro-passes that cause razor burn.</p>

<h2>How to prepare</h2>
<ul>
  <li>Come in with at least two days of growth — scruff shaves cleaner than stubble.</li>
  <li>Hydrate the day before. Well-moisturised skin holds lather better.</li>
  <li>Skip the gym that morning — heat and sweat make skin reactive.</li>
</ul>

<h2>After the shave</h2>
<p>We finish with a cold towel to close the pores and a soothing aftershave balm. Your skin will thank you for days.</p>

<p>Ready to try it? Book a hot-towel shave with any of our barbers.</p>`,
  },
  {
    title:      "5 Beard-Care Essentials Every Man Should Own",
    slug:       "beard-care-essentials",
    excerpt:    "From boar-bristle brushes to premium beard balms — these five products will take your beard from wild to refined.",
    category:   "Products",
    readMin:    3,
    author:     "Diego Varela",
    publishedAt: new Date("2026-05-03"),
    content: `<p>A great beard is 20% genetics and 80% maintenance. Here are the five tools our barbers actually use.</p>

<h2>1. Boar-bristle beard brush</h2>
<p>Distributes natural oils, trains growth direction, and exfoliates the skin beneath. Use it every morning — it takes thirty seconds.</p>

<h2>2. Beard oil</h2>
<p>Jojoba and argan-based oils hydrate both the hair and the skin. A few drops patted in after showering prevent itchiness and dandruff.</p>

<h2>3. Beard balm</h2>
<p>Where oil moisturises, balm shapes. A small amount worked between your palms and pressed into your beard will tame flyaways and add a subtle hold with no crunch.</p>

<h2>4. Precision trimmer</h2>
<p>For maintaining your neckline and cheek line between appointments. Look for one with at least three guard lengths.</p>

<h2>5. Fine-tooth beard comb</h2>
<p>A wide-tooth comb detangles; a fine comb finishes. Run it through after applying balm to distribute it evenly and set the shape.</p>

<p>Ask your barber for product recommendations at your next visit — we stock everything we use.</p>`,
  },
];

async function main() {
  await mongoose.connect(MONGODB_URI);
  for (const post of POSTS) {
    await Post.findOneAndUpdate({ slug: post.slug }, post, { upsert: true });
    console.log(`Seeded: ${post.slug}`);
  }
  await mongoose.disconnect();
  console.log("Done.");
}

main().catch((err) => { console.error(err); process.exit(1); });
