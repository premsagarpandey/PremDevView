import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig, build as viteBuild, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function prerenderRoutesPlugin(): Plugin {
  let isSsrBuild = false;
  let rootDir = process.cwd();
  let outDir = 'dist';

  return {
    name: 'premdevview-prerender',
    apply: 'build',
    configResolved(config) {
      isSsrBuild = Boolean(config.build.ssr);
      rootDir = config.root;
      outDir = config.build.outDir || 'dist';
    },
    async closeBundle() {
      if (isSsrBuild) return;

      const resolvedDistDir = path.resolve(rootDir, outDir);
      const ssrOutDir = path.resolve(rootDir, 'dist-ssr');
      const templatePath = path.join(resolvedDistDir, 'index.html');

      if (!fs.existsSync(templatePath)) {
        throw new Error(`Prerender template missing at ${templatePath}`);
      }

      const templateHtml = fs.readFileSync(templatePath, 'utf-8');

      try {
        await viteBuild({
          configFile: false,
          root: rootDir,
          plugins: [react()],
          build: {
            ssr: path.resolve(rootDir, 'src/entry-server.tsx'),
            outDir: ssrOutDir,
            emptyOutDir: true,
            rollupOptions: {
              output: {
                format: 'es',
                entryFileNames: 'entry-server.mjs',
              },
            },
          },
          logLevel: 'silent',
        });

        const serverEntryUrl = `${pathToFileURL(path.join(ssrOutDir, 'entry-server.mjs')).href}?t=${Date.now()}`;
        const serverModule = (await import(serverEntryUrl)) as {
          ROUTE_META: Record<string, { page: string; outFile: string }>;
          renderRouteHtml: (page: string) => {
            appHtml: string;
            headSeoHtml: string;
            outFile: string;
          };
        };

        const pages = Object.keys(serverModule.ROUTE_META);
        for (const page of pages) {
          const { appHtml, headSeoHtml, outFile } = serverModule.renderRouteHtml(page);

          const withSeo = templateHtml.replace(
            /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/,
            `<!-- SEO:START -->\n    ${headSeoHtml}\n    <!-- SEO:END -->`
          );

          const finalHtml = withSeo.replace(
            '<div id="root"></div>',
            `<div id="root">${appHtml}</div>`
          );

          fs.writeFileSync(path.join(resolvedDistDir, outFile), finalHtml, 'utf-8');
        }
      } finally {
        fs.rmSync(ssrOutDir, { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), prerenderRoutesPlugin()],
  server: {
    port: 5174,
    open: true,
  },
});
