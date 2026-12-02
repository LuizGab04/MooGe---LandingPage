/**
 * ============================================================
 *  SEÇÃO FAQ — PERGUNTAS FREQUENTES
 * ============================================================
 *  As respostas só afirmam o que o produto já faz (prints do
 *  sistema + app de campo). Prazos, contratos, integrações e
 *  certificações entram aqui apenas quando estiverem confirmados.
 */

import { useState } from 'react'
import { BRAND } from '@/config/brand'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

type FaqItem = {
  /** Identificador estável — controla qual item está aberto. */
  id: string
  question: string
  answer: string
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'conectividade',
    question: 'Preciso de internet no curral para usar o app?',
    answer:
      'Não. Sem sinal, cada registro feito no app de campo — pesagem, leitura de chip, vacina, tratamento — fica guardado numa fila offline no próprio aparelho e é enviado assim que o celular volta a ter conexão. O painel web, usado pelo gestor, precisa de internet.',
  },
  {
    id: 'dispositivos',
    question: 'Quais dispositivos da fazenda o app usa?',
    answer:
      'O app se conecta à balança, para o peso entrar direto no registro do animal, e ao bastão leitor de chip, para identificar o animal sem digitar número. Fale com a gente para confirmar se o seu modelo é compatível.',
  },
  {
    id: 'fazendas',
    question: 'Consigo gerenciar mais de uma fazenda?',
    answer:
      'Sim. Cada propriedade rural fica cadastrada no sistema e você troca entre elas pelo seletor no topo do menu, sem precisar de outra conta.',
  },
  {
    id: 'importacao',
    question: 'Como coloco no sistema o rebanho que já tenho?',
    answer:
      'O painel tem um módulo de Importar dados para trazer o que você já tem. Também dá para cadastrar animais, piquetes e lotes de entrada direto no sistema. Na conversa inicial vemos juntos o melhor caminho para o seu caso.',
  },
  {
    id: 'carencia',
    question: 'Como funciona o controle de carência?',
    answer:
      'Quando um animal recebe medicamento, ele entra em carência e o sistema bloqueia venda e abate até o fim do prazo. Os animais em carência aparecem destacados na tela de saúde.',
  },
  {
    id: 'preco',
    question: 'Quanto custa?',
    answer:
      'O valor é definido em proposta, de acordo com o tamanho do rebanho, o número de propriedades e quem vai usar o sistema. Chame no WhatsApp ou mande um e-mail para receber a sua.',
  },
]

/** Seção de perguntas frequentes: acordeão controlado, um item aberto por vez. */
export function Faq() {
  const [openId, setOpenId] = useState<string | null>('conectividade')

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section
      id="faq"
      aria-label="Perguntas frequentes"
      className="relative overflow-hidden bg-surface-container-low py-20 md:py-28"
    >
      {/* Ornamento decorativo — não interativo, não altera o fluxo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-32 h-80 w-80 rounded-full bg-primary-fixed/30 blur-3xl animate-float-slow"
      />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* ---------- Coluna esquerda: título + canal de contato ---------- */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-8 lg:sticky lg:top-28">
              <SectionHeading
                align="left"
                eyebrow="DÚVIDAS"
                eyebrowIcon="support_agent"
                title="As perguntas que chegam antes da primeira visita"
                description="Internet no campo, dispositivos, cadastro do rebanho e proposta — respondidos de forma direta."
              />

              <Reveal delay={120}>
                <div className="tonal-card rounded-lg bg-surface-container-lowest p-6">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-fixed text-on-primary-fixed">
                      <Icon name="support_agent" size={20} />
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline-sm text-headline-sm text-primary">
                        Não achou sua dúvida?
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant text-pretty">
                        Chame a equipe {BRAND.name} no WhatsApp ou por e-mail.
                      </p>
                    </div>
                  </div>

                  <Button
                    href={BRAND.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    className="mt-5 w-full"
                  >
                    Falar no WhatsApp
                    <Icon name="arrow_forward" size={18} />
                  </Button>

                  <p className="mt-4 font-body-sm text-body-sm text-on-surface-variant">
                    Ou escreva para{' '}
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="text-primary underline underline-offset-4 hover:opacity-80"
                    >
                      {BRAND.email}
                    </a>
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* ---------- Coluna direita: acordeão ---------- */}
          <div className="lg:col-span-7">
            <ul className="flex flex-col gap-3">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openId === item.id
                const panelId = `faq-panel-${item.id}`
                const buttonId = `faq-button-${item.id}`

                return (
                  <Reveal as="li" key={item.id} delay={index * 70}>
                    <div
                      className={cn(
                        'tonal-card overflow-hidden rounded-lg bg-surface-container-lowest transition-colors duration-300',
                        isOpen && 'bg-surface-container-low',
                      )}
                    >
                      <h3>
                        <button
                          type="button"
                          id={buttonId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggle(item.id)}
                          className="flex w-full items-start gap-4 p-5 text-left"
                        >
                          <span className="mt-1.5 hidden font-label-caps text-label-caps text-on-surface-variant tabular-nums sm:inline">
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <span className="flex-1 font-headline-sm text-headline-sm text-primary text-balance">
                            {item.question}
                          </span>

                          <Icon
                            name="expand_more"
                            size={24}
                            className={cn(
                              'mt-0.5 shrink-0 text-primary transition-transform duration-300 motion-reduce:transition-none',
                              isOpen && 'rotate-180',
                            )}
                          />
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={cn(
                          'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
                          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                        )}
                      >
                        {/* `inert` tira o texto recolhido da leitura de tela e da ordem de foco. */}
                        <div className="overflow-hidden" inert={!isOpen}>
                          <p className="px-5 pb-5 font-body-md text-body-md text-on-surface-variant text-pretty sm:pl-14">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </ul>

          </div>
        </div>
      </Container>
    </section>
  )
}
