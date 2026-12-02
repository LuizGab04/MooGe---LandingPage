/**
 * Seção “Como funciona” — como a fazenda começa a usar o MooGe.
 *
 * Sem prazos, custos ou garantias: quando o processo comercial e de
 * implantação estiver definido, acrescente aqui com os dados reais.
 */

import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { BRAND, CTA } from '@/config/brand'

const STEPS = [
  {
    number: '01',
    icon: 'forum',
    title: 'Conversa e proposta',
    text: 'Entendemos o tamanho do rebanho, quantas propriedades e quem vai usar, e enviamos uma proposta.',
  },
  {
    number: '02',
    icon: 'upload_file',
    title: 'Cadastro da fazenda',
    text: 'Propriedades, piquetes e animais entram no sistema — digitados ou pelo módulo Importar dados.',
  },
  {
    number: '03',
    icon: 'contactless',
    title: 'App no curral',
    text: 'A equipe usa o app com a balança e o bastão leitor. Sem internet, os registros ficam na fila offline.',
  },
  {
    number: '04',
    icon: 'dashboard',
    title: 'Gestão no painel',
    text: 'O gestor acompanha rebanho, piquetes, saúde e financeiro no painel web, de qualquer lugar.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="relative overflow-hidden bg-brand py-20 text-on-brand md:py-28"
    >
      {/* Textura e halo decorativos */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-paper opacity-5" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary-fixed/10 blur-3xl"
      />

      <Container className="relative">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-on-brand/30 bg-on-brand/10 px-3 py-1.5 font-label-caps text-label-caps text-on-brand uppercase">
            <Icon name="route" size={16} />
            Como começar
          </span>

          <h2
            id="como-funciona-titulo"
            className="font-headline-lg text-headline-lg text-on-brand text-balance md:font-display-lg md:text-display-lg"
          >
            Do primeiro contato ao rebanho no painel
          </h2>

          <p className="font-body-lg text-body-lg opacity-90 text-pretty">
            Quatro passos para a fazenda sair do caderno e da planilha e passar a registrar tudo
            no {BRAND.name}.
          </p>
        </Reveal>

        {/* Trilha de passos */}
        <div className="relative mt-14 md:mt-16">
          {/* Conector horizontal (md+) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 hidden h-px bg-on-brand/25 md:block"
          />
          {/* Conector vertical (mobile) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-6 w-px bg-on-brand/25 md:hidden"
          />

          <ol className="grid list-none grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
            {STEPS.map((step, i) => (
              <Reveal
                as="li"
                key={step.number}
                delay={i * 70}
                className="relative flex gap-5 md:block"
              >
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-fixed font-data-metric text-data-metric text-on-primary-fixed">
                  {step.number}
                </span>

                <div className="min-w-0 md:mt-6">
                  <h3 className="flex items-center gap-2 font-headline-sm text-headline-sm text-on-brand">
                    <Icon name={step.icon} size={20} className="shrink-0 opacity-80" />
                    {step.title}
                  </h3>

                  <p className="mt-2 font-body-md text-body-md opacity-90 text-pretty">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Faixa de fechamento */}
        <Reveal delay={120} className="mt-14 md:mt-20">
          <div className="flex flex-col gap-6 rounded-xl bg-primary-fixed p-6 text-on-primary-fixed md:flex-row md:items-center md:justify-between md:p-8">
            <div className="max-w-2xl">
              <p className="font-headline-sm text-headline-sm">
                Quer ver como fica com o rebanho da sua fazenda?
              </p>
              <p className="mt-2 font-body-md text-body-md">
                Mostramos o painel e o app de campo e montamos uma proposta para a sua operação.
              </p>
            </div>

            {/* A faixa usa tokens “fixed” (idênticos nos dois temas), por isso o botão
                também fixa fundo e texto: bg-primary ficaria claro sobre claro no tema escuro. */}
            <Button
              variant="filled"
              size="lg"
              href={CTA.primary.href}
              className="w-full shrink-0 bg-on-primary-fixed text-primary-fixed hover:bg-on-primary-fixed-variant md:w-auto"
            >
              {CTA.primary.label}
              <Icon name="arrow_forward" size={20} />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
