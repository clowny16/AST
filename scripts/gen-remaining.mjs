import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

const outputDir = './public/images/products';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const missing = [
  { file: 'mens-vneck-sweater.png', prompt: 'Professional product photography, luxury v-neck sweater for men, cream premium merino wool, lightweight knit flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-linen-shirt.png', prompt: 'Professional product photography, luxury linen shirt for men, white premium european linen, relaxed fit, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-crew-sweatshirt.png', prompt: 'Professional product photography, luxury crew neck sweatshirt for men, forest green premium cotton fleece, flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-overshirt.png', prompt: 'Professional product photography, luxury overshirt for men, charcoal premium cotton blend, button front style, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-performance-tee.png', prompt: 'Professional product photography, luxury performance tee for men, black premium technical fabric, athletic fit, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-relaxed-shorts.png', prompt: 'Professional product photography, luxury relaxed shorts for men, stone premium cotton, flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-quilted-vest.png', prompt: 'Professional product photography, luxury quilted vest for men, navy blue premium down, diamond quilting, hanging display, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-henley.png', prompt: 'Professional product photography, luxury henley shirt for men, white premium thermal cotton, three-button placket, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-puffer-jacket.png', prompt: 'Professional product photography, luxury puffer jacket for men, black premium down, matte finish, hanging display, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'kids-graphic-tshirt.png', prompt: 'Professional product photography, luxury graphic t-shirt for kids, white premium organic cotton with fun minimal print, flat lay, cream background, children fashion e-commerce, studio lighting, high quality' },
  { file: 'kids-denim-overalls.png', prompt: 'Professional product photography, luxury denim overalls for kids, light blue premium soft denim, classic style, cream background, children fashion e-commerce, studio lighting, high quality' },
  { file: 'kids-hoodie.png', prompt: 'Professional product photography, luxury hoodie for kids, soft pink premium cotton fleece, kangaroo pocket, flat lay, cream background, children fashion e-commerce, studio lighting, high quality' },
  { file: 'kids-joggers.png', prompt: 'Professional product photography, luxury joggers for kids, navy blue premium cotton, elastic waistband, flat lay, cream background, children fashion e-commerce, studio lighting, high quality' },
  { file: 'kids-polo.png', prompt: 'Professional product photography, luxury polo shirt for kids, white premium pique cotton, classic fit, cream background, children fashion e-commerce, studio lighting, high quality' },
  { file: 'kids-denim-jacket.png', prompt: 'Professional product photography, luxury denim jacket for kids, medium blue premium soft denim, hanging display, cream background, children fashion e-commerce, studio lighting, high quality' },
  { file: 'kids-leggings.png', prompt: 'Professional product photography, luxury leggings for kids, black premium cotton blend, comfortable stretch, flat lay, cream background, children fashion e-commerce, studio lighting, high quality' },
  { file: 'kids-puffer-vest.png', prompt: 'Professional product photography, luxury puffer vest for kids, red premium down, mini quilted style, hanging display, cream background, children fashion e-commerce, studio lighting, high quality' },
  { file: 'kids-sweatshirt.png', prompt: 'Professional product photography, luxury crew neck sweatshirt for kids, gray premium cotton fleece, flat lay, cream background, children fashion e-commerce, studio lighting, high quality' },
  { file: 'kids-shorts-set.png', prompt: 'Professional product photography, luxury shorts set for kids, mint green premium cotton, matching top and shorts, flat lay, cream background, children fashion e-commerce, studio lighting, high quality' },
];

async function main() {
  const zai = await ZAI.create();
  let ok = 0, fail = 0;
  for (const p of missing) {
    const fp = path.join(outputDir, p.file);
    if (fs.existsSync(fp) && fs.statSync(fp).size > 20000) {
      console.log(`SKIP ${p.file} (exists, ${(fs.statSync(fp).size/1024).toFixed(0)}KB)`);
      continue;
    }
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        console.log(`Generating ${p.file} (attempt ${attempt})...`);
        const resp = await zai.images.generations.create({ prompt: p.prompt, size: '768x1344' });
        const buf = Buffer.from(resp.data[0].base64, 'base64');
        fs.writeFileSync(fp, buf);
        console.log(`  OK ${p.file} (${(buf.length/1024).toFixed(0)}KB)`);
        ok++;
        break;
      } catch (e) {
        console.log(`  FAIL ${p.file}: ${e.message}`);
        if (attempt < 3) await sleep(10000);
        else { fail++; console.log(`  GAVE UP ${p.file}`); }
      }
    }
    await sleep(3000);
  }
  console.log(`\nResults: ${ok} generated, ${fail} failed`);
}

main().catch(console.error);
