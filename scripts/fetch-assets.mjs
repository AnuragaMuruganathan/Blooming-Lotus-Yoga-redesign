// Downloads the original Blooming Lotus Yoga assets into /public and /src/fonts.
// Usage: node scripts/fetch-assets.mjs
import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const U = "https://www.blooming-lotus-yoga.com/wp-content/uploads/";

/** [remote path under /uploads, local path relative to project root] */
const assets = [
  // brand
  ["2023/05/Medium-Logo-Transparent.png", "public/brand/lotus.png"],
  ["et-fonts/Sansation_Bold.ttf", "src/fonts/Sansation_Bold.ttf"],

  // home
  ["2020/03/bali-yoga-teacher-training-5.jpg", "public/images/bali-yoga-teacher-training-5.jpg"],
  ["2020/03/yoga-teacher-training-bali-5.jpg", "public/images/yoga-teacher-training-bali-5.jpg"],
  ["2019/09/bw-flower-bg3.jpg", "public/images/texture-flower-3.jpg"],

  // teacher training
  ["2020/02/Yoga-Resort-in-Ubud-Bali-1.jpg", "public/images/yoga-resort-ubud.jpg"],
  ["2020/02/hatha-yoga-teacher-training-Bali.jpg", "public/images/hatha-ytt.jpg"],
  ["2020/02/vinyasa-yoga-teacher-training-bali-1.jpg", "public/images/vinyasa-ytt.jpg"],
  ["2020/02/3-Yoga-Teachers-practicing-asana-during-a-trainng-course.jpg", "public/images/three-teachers.jpg"],
  ["2020/02/Bali-yoga-and-meditation-training.jpg", "public/images/yoga-meditation-training.jpg"],
  ["2020/02/Yoga-Teacher-Training-Graduate-Student-from-Bali.jpg", "public/images/graduate.jpg"],
  ["2020/02/bali-yoga-training-for-beginners-1.jpg", "public/images/training-beginners.jpg"],
  ["2020/02/yoga-teacher-accommodations-in-Bali.jpg", "public/images/accommodations.jpg"],
  ["2020/02/yoga-teacher-training-courses-in-ubud-bali.jpg", "public/images/ytt-courses-ubud.jpg"],
  ["2020/02/yoga-teacher-training-overseas-1.jpg", "public/images/ytt-overseas.jpg"],
  ["2020/02/yoga-training-accommodatiosn-options.jpg", "public/images/accommodation-options.jpg"],
  ["2020/08/Lighting-the-Lamp4-scaled.jpg", "public/images/lighting-the-lamp.jpg"],
  ["2022/05/Family-yoga-villa.jpg", "public/images/family-villa.jpg"],
  ["2022/05/bali-bliss-retreats.jpg", "public/images/bali-bliss-retreats.jpg"],
  ["2022/05/bali-detox-retreat-reviews.jpg", "public/images/retreat-reviews.jpg"],
  ["2022/05/spiritual-retreats.jpg", "public/images/spiritual-retreats.jpg"],
  ["2022/05/yoga-retreat-in-bali.jpg", "public/images/yoga-retreat-in-bali.jpg"],
  ["2022/05/yogaretreats.jpg", "public/images/yogaretreats.jpg"],
  ["2022/07/YogaTeacher-scaled.jpg", "public/images/yoga-teacher.jpg"],

  // retreats, meditation, contact
  ["2020/03/bali-yoga-retreat-5.jpg", "public/images/bali-yoga-retreat-5.jpg"],
  ["2020/01/Ubud-Meditation-Retreat-1.jpg", "public/images/ubud-meditation-retreat.jpg"],
  ["2020/04/meditation-retreat-Bali-1.jpg", "public/images/meditation-retreat-bali.jpg"],
  ["2020/03/How-to-attend-a-Yoga-Certification-course.jpg", "public/images/yoga-certification-course.jpg"],

  // badges & featured
  ["2026/09/RYS200-1.png", "public/badges/rys200.png"],
  ["2026/09/ERYT500.png", "public/badges/eryt500.png"],
  ["2026/09/YACEP.png", "public/badges/yacep.png"],
  ["2023/06/Yoga-Retreat-of-the-Year-Award.png", "public/badges/retreat-of-the-year.png"],
  ["2021/10/2021-winners-badge-PNG.png", "public/badges/tha-2021.png"],
  ["2021/10/tripadvisor-yoga-retreat-certificate-of-excellence-for-bali-1.png", "public/badges/tripadvisor.png"],
  ["2014/03/budget-yoga-retreat-bali.jpg", "public/badges/featured-1.jpg"],
  ["2014/03/ubud-yoga-teacher-training.jpg", "public/badges/featured-2.jpg"],
  ["2014/03/yoga-retreat-ubud.jpg", "public/badges/featured-3.jpg"],
  ["2019/02/ubud-yoga-retreat-1.jpg", "public/badges/featured-4.jpg"],
  ["2020/02/Yoga-Retreat-Teachers-in-Bali.jpg", "public/images/retreat-teachers.jpg"],
  ["2020/02/train-with-a-bali-yoga-teacher.jpg", "public/images/train-with-teacher.jpg"],
];

const S3 = "https://bloominglotusyoga.s3.us-east-2.amazonaws.com/";
// The hero video is no longer used; the hero is a still photo.
const videos = [];

const exists = (p) => access(p).then(() => true, () => false);

let ok = 0;
const failed = [];
const all = [...assets.map(([r, l]) => [U + r, l]), ...videos.map(([r, l]) => [S3 + r, l])];
await Promise.all(
  all.map(async ([url, local]) => {
    const dest = join(root, local);
    if (await exists(dest)) return ok++;
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!res.ok) throw new Error(String(res.status));
      await mkdir(dirname(dest), { recursive: true });
      await writeFile(dest, Buffer.from(await res.arrayBuffer()));
      ok++;
    } catch (e) {
      failed.push(`${url} (${e.message})`);
    }
  }),
);

console.log(`Downloaded ${ok}/${all.length}`);
if (failed.length) console.log("Failed:\n  " + failed.join("\n  "));
