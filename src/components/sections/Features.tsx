/**
 * ============================================================
 *  SEÇÃO DE RECURSOS — grade bento
 * ============================================================
 *  Só descreve o que existe no sistema (ver as prints em
 *  src/assets/screens e o menu lateral) e no app de campo.
 *  Nada de números, lotes ou códigos de exemplo: ao adicionar
 *  um card, confirme antes que o recurso está no produto.
 */

import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

type CardTone = 'default' | 'accent'

type FeatureCard = {
  id: string
  icon: string
  title: string
  description: string
  /** Classe de span no bento (aplicada só a partir de md). */
  span: string
  tone: CardTone
}

/**
 * Os tokens `*-fixed` valem para os dois temas (não são redefinidos em
 * `.dark`), então tudo que senta sobre `bg-primary-fixed` precisa usar
 * um `on-primary-fixed*` — `text-primary` viraria verde claro sobre
 * verde claro no tema escuro.
 */
const TONE: Record<CardTone, { card: string; iconBox: string; title: string; body: string }> = {
  default: {
    card: 'bg-surface-container-lowest',
    iconBox: 'bg-primary-fixed text-on-primary-fixed-variant',
    title: 'text-primary',
    body: 'text-on-surface-variant',
  },
  accent: {
    card: 'bg-primary-container',
    iconBox: 'bg-primary-fixed text-on-primary-fixed',
    title: 'text-on-primary-container',
    body: 'text-on-primary-container',
  },
}

const FEATURES: readonly FeatureCard[] = [
  {
    id: 'saude',
    icon: 'vaccines',
    title: 'Saúde do rebanho em dia',
    description:
      'Vacinas, protocolos e tratamentos por etapa organizados pelo prazo: o que está atrasado, o que vence hoje e o que vem nos próximos 7 dias, com o animal, o lote e o piquete de cada tarefa.',
    span: 'md:col-span-2',
    tone: 'default',
  },
  {
    id: 'carencia',
    icon: 'block',
    title: 'Carência sob controle',
    description:
      'Animal medicado entra em carência e fica com venda e abate bloqueados até o fim do prazo.',
    span: '',
    tone: 'accent',
  },
  {
    id: 'campo',
    icon: 'contactless',
    title: 'Balança, bastão e fila offline',
    description:
      'O app de campo lê o chip pelo bastão, recebe o peso da balança e guarda os registros numa fila no aparelho quando não há internet.',
    span: '',
    tone: 'default',
  },
  {
    id: 'piquetes',
    icon: 'grid_on',
    title: 'Piquetes e lotação',
    description:
      'Veja quantas cabeças há em cada piquete e a lotação em UA (peso vivo ÷ 450 kg) contra a capacidade.',
    span: '',
    tone: 'default',
  },
  {
    id: 'pesagem',
    icon: 'monitor_weight',
    title: 'Pesagem e GMD',
    description:
      'O painel avisa quais animais estão há mais de 90 dias sem pesagem, antes que o GMD fique desatualizado.',
    span: '',
    tone: 'default',
  },
  {
    id: 'financeiro',
    icon: 'account_balance_wallet',
    title: 'Financeiro da fazenda',
    description:
      'Aprovações, lançamentos, contas a pagar e receber e fechamento de caixa no mesmo sistema do rebanho.',
    span: 'md:col-span-2',
    tone: 'default',
  },
  {
    id: 'fazendas',
    icon: 'agriculture',
    title: 'Mais de uma fazenda',
    description:
      'Troque de propriedade pelo seletor do menu. Cadastre parceiros, produtos e importe dados que você já tem.',
    span: '',
    tone: 'default',
  },
]

/** Grade bento de recursos da plataforma. */
export function Features() {
  return (
    <section
      id="recursos"
      aria-label="Recursos da plataforma"
      className="relative overflow-hidden bg-surface py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 animate-float-slow rounded-full bg-primary-fixed opacity-30 blur-3xl"
      />

      <Container className="relative">
        <SectionHeading
          align="center"
          eyebrow="RECURSOS"
          eyebrowIcon="bolt"
          title="Tudo o que acontece no curral vira dado no painel"
          description="Rebanho, piquetes, saúde e financeiro no mesmo lugar, alimentados pelo que a equipe registra no campo."
          className="mx-auto"
        />

        <ul role="list" className="mt-12 grid gap-inline-gap md:grid-cols-3">
          {FEATURES.map((card, i) => {
            const tone = TONE[card.tone]

            return (
              <Reveal
                as="li"
                key={card.id}
                delay={i * 60}
                className={card.span ? `h-full ${card.span}` : 'h-full'}
              >
                <article
                  className={`tonal-card flex h-full flex-col gap-3 rounded-lg p-6 ${tone.card}`}
                >
                  <span className={`inline-flex w-fit rounded-sm p-2 ${tone.iconBox}`}>
                    <Icon name={card.icon} size={22} />
                  </span>

                  <h3 className={`font-headline-sm text-headline-sm text-balance ${tone.title}`}>
                    {card.title}
                  </h3>

                  <p className={`font-body-md text-body-md text-pretty ${tone.body}`}>
                    {card.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
