import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

const outputDir = './public/images/products';
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const products = [
  { file: 'womens-crew-neck-tshirt.png', prompt: 'Professional product photography, luxury white crew neck t-shirt for women, premium cotton fabric, minimalist flat lay on cream background, high fashion e-commerce, studio lighting, soft shadows, ultra high quality' },
  { file: 'womens-skinny-jeans.png', prompt: 'Professional product photography, luxury dark wash skinny jeans for women, premium denim, elegant drape on white mannequin leg, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-oversized-hoodie.png', prompt: 'Professional product photography, luxury oversized hoodie for women, heather gray premium cotton, relaxed fit hanging display, cream minimalist background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-cropped-tank.png', prompt: 'Professional product photography, luxury cropped tank top for women, black premium ribbed cotton, minimalist flat lay, cream background, high fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-denim-jacket.png', prompt: 'Professional product photography, luxury denim jacket for women, medium wash premium denim, classic cut hanging display, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-floral-dress.png', prompt: 'Professional product photography, luxury midi floral dress for women, delicate floral print silk fabric, elegant drape on mannequin, cream background, high fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-pleated-skirt.png', prompt: 'Professional product photography, luxury pleated midi skirt for women, champagne gold premium fabric, elegant flowing pleats, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-joggers.png', prompt: 'Professional product photography, luxury joggers for women, charcoal gray premium cotton blend, tapered fit flat lay, cream background, high fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-satin-shirt.png', prompt: 'Professional product photography, luxury satin button-up shirt for women, ivory white silk fabric, elegant drape, cream background, high fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-knit-cardigan.png', prompt: 'Professional product photography, luxury knit cardigan for women, cream cashmere blend, open front draped display, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-wide-leg-trousers.png', prompt: 'Professional product photography, luxury wide-leg trousers for women, black premium wool blend, elegant drape, cream background, high fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-graphic-tee.png', prompt: 'Professional product photography, luxury graphic tee for women, white premium cotton with minimal abstract art print, flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-cargo-pants.png', prompt: 'Professional product photography, luxury cargo pants for women, olive green premium cotton, utilitarian chic style, flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-puff-sleeve-blouse.png', prompt: 'Professional product photography, luxury puff sleeve blouse for women, dusty rose premium silk, romantic silhouette, cream background, high fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-leggings.png', prompt: 'Professional product photography, luxury high-waist leggings for women, black premium performance fabric, folded flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-zip-sweatshirt.png', prompt: 'Professional product photography, luxury full-zip sweatshirt for women, navy blue premium cotton fleece, hanging display, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-linen-shorts.png', prompt: 'Professional product photography, luxury linen shorts for women, natural beige premium linen, relaxed fit flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-polo-tshirt.png', prompt: 'Professional product photography, luxury polo t-shirt for women, white premium pique cotton, classic fit, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-puffer-vest.png', prompt: 'Professional product photography, luxury puffer vest for women, black premium down, quilted texture, hanging display, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'womens-maxi-dress.png', prompt: 'Professional product photography, luxury sleeveless maxi dress for women, emerald green premium silk, flowing silhouette on mannequin, cream background, high fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-crew-neck-tshirt.png', prompt: 'Professional product photography, luxury crew neck t-shirt for men, white premium supima cotton, clean fit flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-slim-jeans.png', prompt: 'Professional product photography, luxury slim-fit jeans for men, dark indigo premium selvedge denim, elegant drape, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-pullover-hoodie.png', prompt: 'Professional product photography, luxury pullover hoodie for men, charcoal premium heavyweight cotton, relaxed fit, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-polo-shirt.png', prompt: 'Professional product photography, luxury polo shirt for men, navy blue premium pique cotton, classic fit, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-bomber-jacket.png', prompt: 'Professional product photography, luxury bomber jacket for men, black premium nylon with satin lining, hanging display, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-chino-pants.png', prompt: 'Professional product photography, luxury chino pants for men, khaki premium cotton twill, tailored fit flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-cargo-shorts.png', prompt: 'Professional product photography, luxury cargo shorts for men, olive green premium cotton, utility style flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-flannel-shirt.png', prompt: 'Professional product photography, luxury flannel shirt for men, burgundy and black plaid premium cotton, hanging display, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-denim-jacket.png', prompt: 'Professional product photography, luxury denim jacket for men, classic blue premium raw denim, trucker style hanging, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-joggers.png', prompt: 'Professional product photography, luxury joggers for men, black premium french terry, tapered fit flat lay, cream background, fashion e-commerce, studio lighting, high quality' },
  { file: 'mens-graphic-hoodie.png', prompt: 'Professional product photography, luxury graphic hoodie for men, heather gray premium cotton with minimal typography print, cream background, fashion e-commerce, studio lighting, high quality' },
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

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function generateImage(zai, product, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await zai.images.generations.create({
        prompt: product.prompt,
        size: '768x1024'
      });
      const base64 = response.data[0].base64;
      const buffer = Buffer.from(base64, 'base64');
      const outputPath = path.join(outputDir, product.file);
      fs.writeFileSync(outputPath, buffer);
      return { success: true, file: product.file, size: buffer.length };
    } catch (error) {
      console.error(`  Attempt ${attempt} failed for ${product.file}: ${error.message}`);
      if (attempt < retries) await sleep(2000 * attempt);
    }
  }
  return { success: false, file: product.file };
}

async function main() {
  const zai = await ZAI.create();
  console.log(`Generating ${products.length} product images...`);

  const batchSize = 5;
  let completed = 0;
  let failed = 0;

  for (let i = 0; i < products.length; i += batchSize) {
    const batch = products.slice(i, i + batchSize);
    const results = await Promise.all(batch.map(p => generateImage(zai, p)));
    results.forEach(r => {
      if (r.success) {
        completed++;
        console.log(`  OK ${r.file} (${(r.size / 1024).toFixed(0)}KB)`);
      } else {
        failed++;
        console.log(`  FAIL ${r.file}`);
      }
    });

    if (i + batchSize < products.length) {
      await sleep(1000);
    }
  }

  console.log(`\nDone! Generated: ${completed}, Failed: ${failed}, Total: ${products.length}`);
}

main().catch(console.error);