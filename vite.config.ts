import { defineConfig, type Plugin } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import {
  company, tagline, about, mainSections, pirDirections, pirProjects, smrProjects, supplyProjects, pnrProjects,
} from './src/app/data'

function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id: string) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Статический HTML внутри #root для поисковиков и посетителей без JavaScript;
// React заменяет его при запуске. Контакты скрыты до клика.
function staticSeoContent(): Plugin {
  const proj = (list: typeof pirProjects) =>
    list.map((p) => `<li><strong>${esc(p.title)}</strong> — ${esc(p.location)}, ${esc(p.year)}: ${esc(p.works.join('; '))}</li>`).join('')
  const html = `<div id="root"><div class="seo-static">
<h1>${esc(company.name)} — ${esc(company.slogan)}</h1>
<p>${esc(tagline)}.</p>
<h2>Направления работы</h2>
<ul>${mainSections.map((s) => `<li><strong>${esc(s.title)}</strong>: ${esc(s.summary)}</li>`).join('')}</ul>
${about.map((t) => `<p>${esc(t)}</p>`).join('\n')}
<h2>Проектирование (ПИР)</h2>
<ul>${pirDirections.map((d) => `<li><strong>${esc(d.code ? d.code + ' — ' : '')}${esc(d.title)}</strong>: ${esc(d.items.join('; '))}</li>`).join('')}</ul>
<ul>${proj(pirProjects)}</ul>
<h2>Монтаж (СМР)</h2>
<ul>${proj(smrProjects)}</ul>
<h2>Поставка оборудования</h2>
<ul>${proj(supplyProjects)}</ul>
<h2>Пусконаладочные работы и программирование</h2>
<ul>${proj(pnrProjects)}</ul>
<h2>Контакты</h2>
<p>Контактные данные доступны по клику на сайте.<br>${esc(company.name)}, ИНН ${company.inn}, КПП ${company.kpp}, ОГРН ${company.ogrn}</p>
<p><a href="./privacy/">Политика конфиденциальности</a></p>
</div></div>`
  return {
    name: 'static-seo-content',
    transformIndexHtml(src) {
      return src.replace('<div id="root"></div>', html)
    },
  }
}

export default defineConfig({
  // Относительный base работает одинаково на GitHub Pages (/A-pro.site/) и на корневом домене (arsenal-pro.site)
  base: './',
  plugins: [
    figmaAssetResolver(),
    react(),
    tailwindcss(),
    staticSeoContent(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
