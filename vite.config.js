import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  plugins: [
    {
      name: 'framer-cdn-fallback',
      async resolveId(source, importer) {
        if (!importer) return null;

        const domains = ['framerusercontent.com', 'app.framerstatic.com', 'fonts.gstatic.com', 'framer.com', 'events.framer.com'];
        const isClonedDomain = domains.some(domain => importer.includes(domain));

        if (isClonedDomain && source.startsWith('.')) {
          const importerDir = path.dirname(importer);
          const localPath = path.resolve(importerDir, source);

          if (!fs.existsSync(localPath)) {
            const rootDir = path.resolve('.');
            const relativeImporterDir = path.relative(rootDir, importerDir);
            const cleanPath = path.join(relativeImporterDir, source).replace(/\\/g, '/');
            const cdnUrl = `https://${cleanPath}`;

            console.log(`\n[CDN Fallback] Missing file: ${localPath}`);
            console.log(`[CDN Fallback] Downloading from: ${cdnUrl}`);

            try {
              const response = await fetch(cdnUrl);
              if (response.ok) {
                const content = await response.text();
                fs.mkdirSync(path.dirname(localPath), { recursive: true });
                fs.writeFileSync(localPath, content, 'utf8');
                console.log(`[CDN Fallback] Successfully downloaded and cached!\n`);
                return localPath;
              } else {
                console.error(`[CDN Fallback] Failed to download: ${response.status} ${response.statusText}\n`);
              }
            } catch (err) {
              console.error(`[CDN Fallback] Error downloading:`, err, '\n');
            }
          }
        }
        return null;
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve('index.html'),
        company: path.resolve('company.html'),
        mep: path.resolve('mep-hvac-solutions.html'),
        products: path.resolve('products.html'),
        offers: path.resolve('offers.html'),
        support: path.resolve('support.html'),
        careers: path.resolve('careers.html')
      }
    }
  }
});
