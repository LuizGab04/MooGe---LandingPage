/**
 * ============================================================
 *  SEÇÃO DE PLANOS — proposta sob medida
 * ============================================================
 *  Por decisão comercial, o site NÃO publica valores, faixas de
 *  rebanho nem níveis de plano: tudo leva ao contato para uma
 *  proposta. A lista "O que está incluído" só cita módulos que
 *  existem no sistema. Quando houver planos definidos, eles
 *  entram aqui com os dados reais.
 */

import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { BRAND } from '@/config/brand'

const INCLUSO = [
  'Painel web: rebanho, piquetes, saúde, nutrição e lotes de entrada',
  'Financeiro: aprovações, lançamentos, contas a pagar e receber e fechamento de caixa',
  'App de campo com balança, bastão leitor de chip e fila offline',
  'Cadastros de propriedades rurais, parceiros e produtos',
  'Mais de uma fazenda na mesma conta',
  'Importação dos dados que você já tem',
] as const

const PERGUNTAMOS = [
  { icon: 'pets', texto: 'Tamanho do rebanho' },
  { icon: 'agriculture', texto: 'Quantas propriedades' },
  { icon: 'groups', texto: 'Quem vai usar o sistema' },
] as const

export function Pricing() {
  return (
    <section
      id="planos"
      aria-label="Planos"
      className="relative overflow-hidden bg-surface py-20 md:py-28"
    >
      <Container>
        <SectionHeading
          align="center"
          eyebrow="PLANOS"
          eyebrowIcon="request_quote"
          title="Um plano do tamanho da sua operação"
          description={`Cada fazenda é diferente. Conte como é a sua operação e montamos uma proposta do ${BRAND.name} sob medida.`}
        />

        <Reveal className="mx-auto mt-12 max-w-4xl">
          <article className="tonal-card grid overflow-hidden rounded-xl bg-surface-container-lowest md:grid-cols-5">
            <div className="p-6 md:col-span-3 md:p-8">
              <h3 className="font-headline-sm text-headline-sm text-primary">
                O que está incluído
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {INCLUSO.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Icon
                      name="check_circle"
                      size={18}
                      filled
                      className="mt-0.5 shrink-0 text-primary"
                    />
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6 bg-primary-container p-6 text-on-primary-container md:col-span-2 md:p-8">
              <div>
                <p className="inline-flex items-center gap-2 font-headline-sm text-headline-sm text-primary-fixed">
                  <Icon name="request_quote" size={24} />
                  Valor sob proposta
                </p>
                <p className="mt-3 font-body-sm text-body-sm">Para montar a proposta, perguntamos:</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {PERGUNTAMOS.map((p) => (
                    <li key={p.texto} className="flex items-center gap-2 font-body-md text-body-md">
                      <Icon name={p.icon} size={18} className="shrink-0 text-primary-fixed" />
                      {p.texto}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="inverse"
                  className="w-full"
                >
                  <Icon name="chat" size={18} />
                  Solicitar proposta
                </Button>
                <a
                  href={`mailto:${BRAND.email}?subject=${encodeURIComponent(`Proposta ${BRAND.name}`)}`}
                  className="text-center font-body-sm text-body-sm text-primary-fixed underline underline-offset-4 hover:no-underline"
                >
                  ou por e-mail: {BRAND.email}
                </a>
              </div>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  )
}
