// Render the four exhibition walls, ceiling and floor as a Pannellum cube.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
const dir = "public/exhibit";
await mkdir(dir, { recursive: true });
const walls = [
  ["In the courtyard", "school 1", "#ffcf54"],
  ["Yoga outdoors", "all activities/aa5", "#ffb7aa"],
  [
    "Annual dance",
    "activities/annual dance performance/annual dance 1",
    "#fc8f73",
  ],
  ["Graduation day", "activities/graduation/graduation 1", "#ffa1aa"],
];
function face(markup) {
  return sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1536">
<defs>
<radialGradient id="light"><stop stop-color="#fffef7"/><stop offset="1" stop-color="#dad4c7"/></radialGradient>
<pattern id="floor" width="256" height="256" patternUnits="userSpaceOnUse"><rect width="256" height="256" fill="#ecc9a4" stroke="#d4aa82" stroke-width="4"/></pattern>
</defs>${markup}</svg>`),
  );
}
for (const [i, [name, photo, accent]] of walls.entries()) {
  const input = await sharp("public/images/" + photo + ".jpeg")
    .rotate()
    .resize(924, 616, { fit: "contain", background: "#fffdf7" })
    .png()
    .toBuffer();
  await face(`<rect width="1536" height="1536" fill="url(#light)"/>
 <path d="M0 40H1536M0 1496H1536" stroke="#b8ab96" stroke-width="80"/>
 <rect x="212" y="146" width="1112" height="1190" rx="400" fill="${accent}"/>
 <rect x="240" y="384" width="1056" height="748" fill="#553d29" opacity=".2"/>
 <rect x="250" y="340" width="1036" height="746" fill="white" stroke="#791427" stroke-width="18"/>
 <g text-anchor="middle" font-family="Arial" fill="#691226" font-weight="bold">
 <text x="768" y="270" font-size="42">KING’S PARK   /   0${i + 1}</text>
 <text x="768" y="1230" font-size="66">${name}</text></g>`)
    .composite([{ input, top: 405, left: 306 }])
    .webp({ quality: 88 })
    .toFile(dir + "/" + i + ".webp");
}
await face(
  '<rect width="1536" height="1536" fill="url(#light)"/><circle cx="768" cy="768" r="360" fill="white" stroke="#ffce54" stroke-width="32"/>',
)
  .webp()
  .toFile(dir + "/4.webp");
await face(
  '<rect width="1536" height="1536" fill="url(#floor)"/><circle cx="768" cy="768" r="548" fill="#a31329" stroke="#fff" stroke-width="18"/><circle cx="768" cy="768" r="490" fill="none" stroke="#ffca45" stroke-width="12" stroke-dasharray="30 15"/>',
)
  .webp()
  .toFile(dir + "/5.webp");
