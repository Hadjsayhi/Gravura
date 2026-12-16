const sharp = require('sharp');
const fs = require('node:fs/promises');
const path = require('node:path');
async function main() {
 for (const name of ['identity-front','identity-back','street-story','editorial-04']) {
  const input = path.join('public','images',name+'.png');
  const output = path.join('public','images',name+'.webp');
  const original = await fs.readFile(input);
  const encoded = await sharp(original).keepMetadata().webp({lossless:true,effort:6}).toBuffer();
  const a = await sharp(original).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const b = await sharp(encoded).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  if(a.info.width!==b.info.width || a.info.height!==b.info.height || !a.data.equals(b.data)) throw new Error('Pixel mismatch: '+name);
  await fs.writeFile(output,encoded);
  console.log(name+': '+original.length+' -> '+encoded.length+' bytes; decoded pixels identical');
  if(encoded.length>=original.length) console.warn('WebP not smaller: '+name);
 }
}
main().catch(e=>{console.error(e);process.exitCode=1});
