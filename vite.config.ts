import { defineConfig, type Plugin } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import {
  company, tagline, about, services, recentProjects, energyProjects, earlierProjects,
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

// Статический HTML с основной информацией внутри #root: его видят поисковики
// и посетители без JavaScript; React заменяет его при запуске.
function staticSeoContent(): Plugin {
  const proj = (list: typeof recentProjects) =>
    list.map((p) => `<li><strong>${esc(p.title)}</strong> — ${esc(p.location)}, ${esc(p.year)}${p.tag ? ` (${esc(p.tag.toLowerCase())})` : ''}${p.client ? `, заказчик: ${esc(p.client)}` : ''}: ${esc(p.works.join('; '))}</li>`).join('')
  const html = `<div id="root"><div class="seo-static">
<h1>${esc(company.name)}: строим будущее — инженерные системы</h1>
<p>${esc(tagline)}.</p>
${about.map((t) => `<p>${esc(t)}</p>`).join('\n')}
<h2>Услуги</h2><ul>${services.map((s) => `<li><strong>${esc(s.title)}</strong>: ${esc(s.description)}</li>`).join('')}</ul>
<h2>Проекты 2023–2026</h2><ul>${proj(recentProjects)}</ul>
<h2>Энергетика и теплоснабжение</h2><ul>${proj(energyProjects)}${proj(earlierProjects)}</ul>
<h2>Контакты</h2>
<p>Телефон: <a href="${company.phoneHref}">${esc(company.phone)}</a><br>E-mail: <a href="mailto:${company.email}">${company.email}</a><br>Адрес: ${esc(company.postalCode)}, ${esc(company.address)}<br>${esc(company.name)}, ИНН ${company.inn}, КПП ${company.kpp}, ОГРН ${company.ogrn}</p>
<p><a href="/privacy/">Политика конфиденциальности</a></p>
</div></div>`
  return {
    name: 'static-seo-content',
    transformIndexHtml(src) {
      return src.replace('<div id="root"></div>', html)
    },
  }
}

export default defineConfig({
  // Cloudflare Pages отдаёт сайт с корня домена — абсолютный base
  base: '/',
  plugins: [
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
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
