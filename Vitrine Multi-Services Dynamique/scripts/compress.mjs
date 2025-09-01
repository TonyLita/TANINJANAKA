import { promises as fs } from 'fs';
import path from 'path';
import zlib from 'zlib';

const distDir = path.resolve('dist');

async function compressFile(filePath) {
  try {
    const data = await fs.readFile(filePath);
    const gzipped = zlib.gzipSync(data, { level: 9 });
    const brotli = zlib.brotliCompressSync(data, {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 }
    });
    
    await Promise.all([
      fs.writeFile(filePath + '.gz', gzipped),
      fs.writeFile(filePath + '.br', brotli)
    ]);
    
    console.log(`✓ Compressed: ${path.relative(distDir, filePath)}`);
  } catch (error) {
    console.error(`✗ Error compressing ${filePath}:`, error.message);
  }
}

async function walkDirectory(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      await walkDirectory(fullPath);
    } else if (/\.(js|css|html|svg|json|wasm|webp|png)$/.test(entry.name)) {
      await compressFile(fullPath);
    }
  }
}

try {
  await walkDirectory(distDir);
  console.log('🎉 Compression terminée avec succès!');
} catch (error) {
  console.error('❌ Erreur lors de la compression:', error.message);
  process.exit(1);
}