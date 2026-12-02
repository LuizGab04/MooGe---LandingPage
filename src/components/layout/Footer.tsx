/**
 * Footer — rodapé institucional da landing page.
 *
 * Só mostra o que existe: marca, navegação e contato (e-mail e WhatsApp de `BRAND`).
 * Redes sociais, páginas institucionais (Sobre, Blog…), links legais e newsletter
 * ficam de fora até existirem de verdade.
 */

import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { Logo } from '@/components/ui/Logo'
import { BRAND, NAV_LINKS } from '@/config/brand'

const columnTitle = 'font-label-caps text-label-caps uppercase text-on-surface-variant mb-4'
const footerLink =
  'block py-1.5 font-body-sm text-body-sm text-on-surface-variant transition-colors hover:text-primary'

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low pt-16 pb-8">
      <h2 className="sr-only">Rodapé do site</h2>

      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          {/* Marca */}
          <div className="md:col-span-4">
            <Logo variant="full" className="h-14" />

            <p className="mt-stack-gap max-w-xs font-body-sm text-body-sm text-on-surface-variant">
              {BRAND.description}
            </p>

          </div>

          {/* Navegação */}
          <nav aria-labelledby="rodape-navegacao" className="md:col-span-3 md:col-start-6">
            <h3 id="rodape-navegacao" className={columnTitle}>
              Navegação
            </h3>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={footerLink}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div className="md:col-span-4">
            <h3 className={columnTitle}>Contato</h3>

            <ul className="flex flex-col gap-1">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-inline-gap py-1.5 font-body-sm text-body-sm text-on-surface-variant transition-colors hover:text-primary"
                >
                  <Icon name="mail" size={18} className="shrink-0 text-primary" />
                  <span className="min-w-0 break-words">{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-inline-gap py-1.5 font-body-sm text-body-sm text-on-surface-variant transition-colors hover:text-primary"
                >
                  <Icon name="chat" size={18} className="shrink-0 text-primary" />
                  {BRAND.phone} · WhatsApp
                </a>
              </li>
            </ul>

          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 flex flex-col gap-4 border-t border-outline-variant pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            © {BRAND.founded} {BRAND.legalName}. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  )
}
