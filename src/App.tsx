import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
/*
 * Fora da página por enquanto (os arquivos continuam em sections/):
 *  - LogoCloud    → "Empresas que já usam": entra quando houver parceiros autorizados.
 *  - Metrics      → "Resultados": entra quando houver números reais medidos.
 *  - Testimonials → "Depoimentos": entra com depoimentos reais e autorizados.
 */
import { ProductShowcase } from '@/components/sections/ProductShowcase'
import { AppCampo } from '@/components/sections/AppCampo'
import { Features } from '@/components/sections/Features'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Pricing } from '@/components/sections/Pricing'
import { Faq } from '@/components/sections/Faq'
import { FinalCta } from '@/components/sections/FinalCta'

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:font-body-md focus:text-body-md focus:text-on-primary"
      >
        Pular para o conteúdo
      </a>

      <Navbar />

      <main id="conteudo">
        <Hero />
        <ProductShowcase />
        <AppCampo />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
    </div>
  )
}
