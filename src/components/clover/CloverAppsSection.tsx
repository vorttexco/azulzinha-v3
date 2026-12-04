"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { asset } from "@/lib/assets";

interface AppBenefit {
  label?: string;
  text: string;
}

interface AppModal {
  title: string;
  description: string;
  benefits: AppBenefit[];
  image?: string;
  imageClassName?: string;
  imageWidth?: number;
  imageHeight?: number;
}

interface App {
  name: string;
  comingSoon?: boolean;
  modal?: AppModal;
}

interface AppCategory {
  name: string;
  apps: App[];
}

interface SingleCard {
  title: string;
  description: string;
  benefits: { label: string; text: string }[];
}

interface Tab {
  label: string;
  categories?: AppCategory[];
  singleCard?: SingleCard;
}

const tabs: Tab[] = [
  {
    label: "Aplicativos gratuitos",
    categories: [
      {
        name: "Gestão de clientes e equipes",
        apps: [
          {
            name: "Clientes",
            modal: {
              title: "Clientes",
              description:
                "Organize dados dos seus clientes e acompanhe transações com praticidade.",
              benefits: [
                {
                  label: "Cadastro simples",
                  text: "Envio de comprovantes por SMS ou e-mail;",
                },
                {
                  label: "Histórico automático",
                  text: "Vinculação de cartões às compras realizadas;",
                },
                {
                  label: "Acompanhamento eficiente",
                  text: "Vincule cartões e monitore as transações de cada cliente.",
                },
              ],
              image: "/images/clover/tela-clientes.webp",
              imageClassName: "w-[385px] h-[255px] rounded-lg",
            },
          },
          {
            name: "Notas",
            modal: {
              title: "Notas",
              description:
                "Adicione notas digitais nos dispositivos Clover e elimine os recados físicos.",
              benefits: [
                {
                  label: "Comunicação eficiente",
                  text: "Informações claras e acessíveis em todos os dispositivos;",
                },
                {
                  label: "Sustentabilidade",
                  text: "Substitua papéis por notas digitais.",
                },
              ],
            },
          },
          {
            name: "Turnos",
            modal: {
              title: "Turnos",
              description:
                "Gerencie horários de trabalho de forma prática e precisa com o App Turnos.",
              benefits: [
                {
                  label: "Registro automático",
                  text: "Horários de entrada e saída detalhados;",
                },
                {
                  label: "Facilidade para pagamentos",
                  text: "Ideal para estabelecimentos com jornada por hora;",
                },
                {
                  label: "Otimização de processos",
                  text: "Controle eficiente das equipes.",
                },
              ],
              image: "/images/clover/tela-turnos.webp",
              imageClassName: "w-[385px] h-[255px] rounded-lg",
            },
          },
          {
            name: "Gestão de funcionários",
            modal: {
              title: "Gestão de funcionários",
              description:
                "Organize e monitore sua equipe com funcionalidades que garantem eficiência e segurança.",
              benefits: [
                {
                  label: "Criação de perfis",
                  text: "Configure diferentes acessos para cada funcionário;",
                },
                {
                  label: "Rastreabilidade",
                  text: "Registre todas as ações realizadas no sistema;",
                },
                {
                  label: "Controle de vendas",
                  text: "Acompanhe o desempenho individual para gestão de comissões;",
                },
                {
                  label: "Segurança avançada",
                  text: "Defina permissões específicas por cargo, com senhas e rastreamento.",
                },
              ],
            },
          },
        ],
      },
      {
        name: "Finanças e Pagamentos",
        apps: [
          {
            name: "Finanças +",
            modal: {
              title: "Finanças +",
              description:
                "Antecipe seus recebíveis de forma prática e com as melhores condições diretamente pelo App Finanças+.",
              benefits: [
                {
                  label: "Disponibilidade imediata",
                  text: "Veja o valor disponível para antecipação de qualquer adquirente;",
                },
                {
                  label: "Comparação de taxas",
                  text: "Encontre as condições mais competitivas;",
                },
                {
                  label: "Fluxo de caixa otimizado",
                  text: "Configure antecipações automáticas e alavanque seu negócio.",
                },
              ],
              image: "/images/clover/tela-financas.webp",
              imageClassName: "w-[385px] h-[368px] rounded-lg",
            },
          },
          {
            name: "Link de pagamento",
            modal: {
              title: "Link de pagamento",
              description: "Crie links de pagamento em poucos segundos direto na Clover.",
              benefits: [
                {
                  label: "Venda à distância",
                  text: "Gere links e faça o envio por SMS, e-mail ou QR Code;",
                },
                {
                  label: "Agilidade",
                  text: "Ofereça uma experiência de compra mais rápida;",
                },
                {
                  label: "Controle",
                  text: "Acompanhe o status do link – emitido, em pagamento, aprovado ou negado - em tempo real no Portal Clover;",
                },
                {
                  label: "Mais formas de pagamento",
                  text: "Débito, crédito (à vista ou parcelado) e Pix.",
                },
              ],
            },
          },
          {
            name: "Recarga de Celular",
            modal: {
              title: "Recarga de Celular",
              description:
                "Venda recargas de celular diretamente pela Clover e ofereça mais conveniência aos seus clientes a partir de uma operação simples, que pode ser uma nova oportunidade de receita para o seu negócio.",
              benefits: [
                { text: "Receita adicional com as recargas realizadas;" },
                { text: "Mais fluxo de clientes no estabelecimento;" },
                { text: "Oportunidade de vendas complementares;" },
                { text: "Operação rápida e fácil de usar;" },
                { text: "Relatórios para acompanhar as transações." },
              ],
            },
          },
          {
            name: "Conecta fácil",
            modal: {
              title: "Conecta fácil",
              description:
                "Receba Pix e contrate a Conta Pix da CAIXA em poucos minutos direto na sua Clover",
              benefits: [
                { text: "Cadastro 100% online direto na Clover;" },
                { text: "Após aprovação, você já pode começar a vender;" },
                { text: "Recebimento do Pix integrado à Clover;" },
                { text: "Mais controle sobre suas vendas." },
              ],
            },
          },
          { name: "Centraliza", comingSoon: true },
        ],
      },
      {
        name: "Controle do seu negócio",
        apps: [
          {
            name: "Autorização",
            modal: {
              title: "Autorizações",
              description: "Gerencie pré-autorizações com total controle diretamente pelo App.",
              benefits: [
                {
                  label: "Gestão completa",
                  text: "Criação, consulta, confirmação e anulação;",
                },
                {
                  label: "Praticidade",
                  text: "Centralize o controle de autorizações.",
                },
              ],
            },
          },
          {
            name: "Transações",
            modal: {
              title: "Transações",
              description:
                "Gerencie suas transações diretamente pelo App com funcionalidades essenciais.",
              benefits: [
                {
                  label: "Histórico completo",
                  text: "Listagem detalhada de transações feitas na Clover;",
                },
                {
                  label: "Flexibilidade",
                  text: "Cancelamento, reimpressão e envio de comprovantes;",
                },
                {
                  label: "Praticidade",
                  text: "Gestão rápida e eficiente de vendas realizadas.",
                },
              ],
              image: "/images/clover/tela-transacoes.webp",
              imageClassName: "w-[385px] h-[255px] rounded-lg object-contain",
            },
          },
          {
            name: "Vendas",
            modal: {
              title: "Vendas",
              description:
                "Realize vendas com todas as formas de pagamento habilitadas e aceite mais clientes.",
              benefits: [
                {
                  label: "Capilaridade máxima",
                  text: "Aceite todas as formas de pagamento disponíveis via SiTef;",
                },
                {
                  label: "Simplicidade",
                  text: "Todas as opções de pagamento disponíveis no App.",
                },
              ],
              image: "/images/clover/tela-vendas.webp",
              imageClassName: "w-[385px] h-[255px] rounded-lg",
            },
          },
          {
            name: "Relatórios",
            modal: {
              title: "Relatórios",
              description:
                "Simplifique sua gestão com relatórios detalhados e acompanhamento eficiente de transações e equipes.",
              benefits: [
                {
                  label: "Análises completas",
                  text: "Relatórios por período, funcionário e fechamento de caixa;",
                },
                {
                  label: "Fechamento de caixa",
                  text: "Visualize o fechamento de caixa de todas as suas máquinas;",
                },
                {
                  label: "Comissões sob controle",
                  text: "Monitoramento de vendas por funcionário.",
                },
              ],
              image: "/images/clover/tela-relatorios.webp",
              imageClassName: "w-[385px] h-[255px] rounded-lg",
            },
          },
          { name: "Fluxo de caixa" },
        ],
      },
      {
        name: "Suporte a Clover",
        apps: [
          {
            name: "Suporte",
            modal: {
              title: "Suporte",
              description:
                "Resolva problemas técnicos e solicite manutenções do seu dispositivo de forma rápida e prática.",
              benefits: [
                {
                  label: "Solicitação fácil",
                  text: "Atendimento direto pelo App;",
                },
                {
                  label: "Agilidade",
                  text: "Soluções rápidas para garantir o funcionamento do seu negócio.",
                },
              ],
            },
          },
          {
            name: "Impressoras",
            modal: {
              title: "Impressoras",
              description: "Configure e ajuste suas impressoras de forma simples e eficiente.",
              benefits: [
                {
                  label: "Ajustes rápidos",
                  text: "Controle total das impressoras conectadas;",
                },
                {
                  label: "Facilidade",
                  text: "Personalize as configurações conforme sua necessidade.",
                },
              ],
            },
          },
          {
            name: "Ajuda",
            modal: {
              title: "Ajuda",
              description:
                "Encontre respostas rápidas e úteis para suas dúvidas sobre o terminal Clover.",
              benefits: [
                {
                  label: "Suporte completo",
                  text: "Informações práticas e tutoriais;",
                },
                {
                  label: "Autoatendimento",
                  text: "Resolva questões sem precisar de ajuda externa.",
                },
              ],
            },
          },
        ],
      },
    ] as AppCategory[],
  },
  {
    label: "Automações comerciais",
    singleCard: {
      title: "App Market",
      description:
        "Personalize sua experiência com a loja de aplicativos Clover, feita para simplificar sua operação.",
      benefits: [
        {
          label: "Variedade",
          text: "Apps para gerenciamento, estoque, relatórios, e mais;",
        },
        {
          label: "Setores específicos",
          text: "Categorias como e-commerce, alimentação, eventos e serviços;",
        },
        {
          label: "Facilidade",
          text: "Tudo que seu negócio precisa em um único lugar.",
        },
      ],
    },
  },
];

function PlusIcon({ disabled }: { disabled?: boolean }) {
  return (
    <div
      className={`w-[28px] h-[28px] rounded-full flex items-center justify-center shrink-0 ${
        disabled ? "bg-[#B2B2B2]" : "bg-azul"
      }`}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M6 1V11M1 6H11" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const automationCards = [
  { name: "A00S SOFTWARE INTELIGENTES LTDA", image: "/images/clover/automacao/logo-a00s.webp" },
  { name: "ALPINO", image: "/images/clover/automacao/logo-alpino.webp" },
  { name: "APLIPER SOFTWARE", image: "/images/clover/automacao/logo-apliper.webp" },
  {
    name: "ARGO SISTEMAS (ARGO PDV)",
    image: "/images/clover/automacao/argo-sistemas-argo-pdv.webp",
  },
  { name: "Arius PDV Mobile", image: "/images/clover/automacao/arius-pdv-mobile.webp" },
  { name: "BBI Evento", image: "/images/clover/automacao/logo-bitbyte.webp" },
  { name: "BF Play (Bar Fácil)", image: "/images/clover/automacao/logo-barfacil.webp" },
  { name: "Caixa Eventos", image: "/images/clover/automacao/caixa-eventos.webp" },
  { name: "Cicclo Pay", image: "/images/clover/automacao/cicclo-pay.webp" },
  { name: "CISS", image: "/images/clover/automacao/ciss.webp" },
  {
    name: "ComandaX Self-checkout e Auto Atendimento (ÁPICE SISTEMAS)",
    image: "/images/clover/automacao/logo-comandax.webp",
  },
  { name: "COMPU FORTE SISTEMA", image: "/images/clover/automacao/logo-compuforte.webp" },
  {
    name: "Compumate Softwares Corporativos Ltda",
    image: "/images/clover/automacao/compumate-softwares-corporativos-ltda.webp",
  },
  { name: "DIGISAT TECNOLOGIA", image: "/images/clover/automacao/logo-digisat.webp" },
  { name: "Droid PDV (Mobility Droid PDV)", image: "/images/clover/automacao/logo-droidpdv.webp" },
  { name: "EASY@SSIST - EAPOS", image: "/images/clover/automacao/logo-easyassist.webp" },
  { name: "EQUATRO PAY", image: "/images/clover/automacao/equatro-pay.webp" },
  { name: "ERGONTECH SOLUÇÕES", image: "/images/clover/automacao/logo-ergon.webp" },
  { name: "Eye Pro", image: "/images/clover/automacao/logo-eyemobile.webp" },
  { name: "GetCard Pay", image: "/images/clover/automacao/logo-getcardpay.webp" },
  { name: "Goomer", image: "/images/clover/automacao/goomer.webp" },
  { name: "IDEZ SISTEMAS", image: "/images/clover/automacao/logo-idez.webp" },
  { name: "infosoft - ipay", image: "/images/clover/automacao/infosoft-ipay.webp" },
  { name: "JF SYSTEM", image: "/images/clover/automacao/jf-system.webp" },
  { name: "LOSMAQ", image: "/images/clover/automacao/logo-losmaq.webp" },
  { name: "MC Sistemas (MC PAG)", image: "/images/clover/automacao/logo-mcsistemas.webp" },
  { name: "METANET SISTEMAS", image: "/images/clover/automacao/metanet-sistemas.webp" },
  { name: "Mobility Sistemas", image: "/images/clover/automacao/app-icon-mobility.webp" },
  { name: "mPm+", image: "/images/clover/automacao/logo-mpm.webp" },
  { name: "MToll", image: "/images/clover/automacao/logo-mtoll.webp" },
  { name: "Netcontroll - Xmenu", image: "/images/clover/automacao/netcontroll-xmenu.webp" },
  {
    name: "NEW CHOICE – ANOTA AÍ SMART PDV",
    image: "/images/clover/automacao/logo-new-choice.webp",
  },
  { name: "Odhen POS", image: "/images/clover/automacao/app-icon-odhen.webp" },
  { name: "ONPDV", image: "/images/clover/automacao/logo-onpdv.webp" },
  { name: "Pagzilla", image: "/images/clover/automacao/logo-pagzilla.webp" },
  { name: "PDV legal", image: "/images/clover/automacao/pdv-legal.webp" },
  { name: "PDV POS", image: "/images/clover/automacao/logo-pdvpos.webp" },
  { name: "PDV POS e Connect TEF", image: "/images/clover/automacao/app-icon-maqplan.webp" },
  { name: "POS Controle", image: "/images/clover/automacao/pos-controle.webp" },
  { name: "Pratika PDV", image: "/images/clover/automacao/pratika-pdv.webp" },
  { name: "RMS MOBILE", image: "/images/clover/automacao/rms-mobile.webp" },
  { name: "Shop 9 Mobile", image: "/images/clover/automacao/shop-9-mobile.webp" },
  { name: "Sischef POS", image: "/images/clover/automacao/sischef-pos.webp" },
  { name: "SISMEC Mobile", image: "/images/clover/automacao/sismec-mobile.webp" },
  { name: "Skytef", image: "/images/clover/automacao/logo-skytef.webp" },
  { name: "SOFTCOM", image: "/images/clover/automacao/logo-softcom.webp" },
  {
    name: "SUPORTE SOFTWARE DE GESTÃO",
    image: "/images/clover/automacao/suporte-software-de-gestao.webp",
  },
  { name: "SW Totem", image: "/images/clover/automacao/app-icon-sw.webp" },
  { name: "Tacto Food Nuvem", image: "/images/clover/automacao/tacto-food-nuvem.webp" },
  { name: "TACTO SISTEMAS", image: "/images/clover/automacao/logo-tacto.webp" },
  { name: "TEKNISA", image: "/images/clover/automacao/teknisa.webp" },
  { name: "THR SOFTWARES", image: "/images/clover/automacao/logo-thr.webp" },
  {
    name: "Ticket PDV (TICKET PDV SOLUCOES EM TI LTDA)",
    image: "/images/clover/automacao/ticket-pdv-ticket-pdv-solucoes-em-ti-ltda.webp",
  },
  { name: "TOTVS Food", image: "/images/clover/automacao/totvs-food.webp" },
  { name: "TRIRS e TRI.RS", image: "/images/clover/automacao/trirs-e-tri-rs.webp" },
  { name: "Unio Tecnologia", image: "/images/clover/automacao/logo-unio.webp" },
  { name: "VEDAS SISTEMAS – SUPER TEF FÁCIL", image: "/images/clover/automacao/logo-vedas.webp" },
  { name: "Veloce Smart", image: "/images/clover/automacao/logo-velocetech.webp" },
  { name: "VUCA SOLUTION", image: "/images/clover/automacao/logo-vuca.webp" },
  { name: "Waychef", image: "/images/clover/automacao/waychef.webp" },
  { name: "WEB POSTO PAY", image: "/images/clover/automacao/web-posto-pay.webp" },
  { name: "WINDEL SISTEMAS", image: "/images/clover/automacao/windel-sistemas.webp" },
  {
    name: "XPERT PAY (XPERT EMPREENDIMENTOS ELETRONICOS LTDA)",
    image: "/images/clover/automacao/xpert-pay-xpert-empreendimentos-eletronicos-ltda.webp",
  },
  {
    name: "ZUCCHETTI SOFTWARE E SISTEMAS LTDA (ZPOS)",
    image: "/images/clover/automacao/logo-zpos.webp",
  },
];

export default function CloverAppsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedModal, setSelectedModal] = useState<AppModal | null>(null);
  const [showAllAutomacaoLogos, setShowAllAutomacaoLogos] = useState(false);

  return (
    <>
      <section className="bg-[#F4F4F4]">
        <div className="max-w-[1440px] mx-auto py-14 lg:py-20 px-[30px] lg:px-[100px]">
          <h2 className="text-[26px] lg:text-[38px] font-normal leading-[1.3] text-azul text-center mb-8 lg:mb-[60px]">
            Aplicativos que já vêm na Clover
          </h2>

          {/* Tabs */}
          <div className="flex justify-center gap-4 lg:gap-40 mb-8 lg:mb-10">
            {tabs.map((tab, index) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 text-[14px] lg:text-[20px] font-normal cursor-pointer transition-colors border-b ${
                  activeTab === index ? "text-azul border-azul" : "text-black border-transparent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Categories Grid */}
          {tabs[activeTab].categories && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-[30px]">
              {tabs[activeTab].categories!.map((category) => (
                <div key={category.name} className="flex flex-col gap-3">
                  <h3 className="text-[14px] lg:text-[16px] font-normal leading-[1.4] text-black">
                    {category.name}
                  </h3>
                  <div className="flex flex-col gap-2">
                    {category.apps.map((app) => (
                      <div
                        key={app.name}
                        onClick={() => app.modal && setSelectedModal(app.modal)}
                        className={`flex items-center justify-between gap-3 bg-white rounded-[10px] px-4 py-3 shadow-[0_2px_6px_rgba(0,0,0,0.06)] ${app.comingSoon ? "opacity-60" : ""} ${app.modal ? "cursor-pointer" : ""}`}
                      >
                        <span
                          className={`text-[14px] leading-[1.4] ${
                            app.comingSoon ? "text-[#B2B2B2]" : "text-black"
                          }`}
                        >
                          {app.name}
                          {app.comingSoon && (
                            <span className="text-[12px] text-[#B2B2B2] ml-1">(Em breve)</span>
                          )}
                        </span>
                        <PlusIcon disabled={app.comingSoon} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Single Card (App Market) */}
          {tabs[activeTab].singleCard && (
            <div className="flex justify-center">
              <div className="w-[730px] max-w-full h-[379px] bg-white rounded-[10px] border border-[#F1F1F1] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.08)] p-6 flex flex-col gap-6">
                <h3 className="text-[26px] font-normal leading-[1.4] text-black">
                  {tabs[activeTab].singleCard!.title}
                </h3>
                <p className="text-[14px] font-normal leading-[1.4] text-[#666666]">
                  {tabs[activeTab].singleCard!.description}
                </p>
                <div className="flex flex-col gap-1">
                  <p className="text-[14px] font-normal text-[#666666]">Benefícios</p>
                  <ul className="flex flex-col gap-1">
                    {tabs[activeTab].singleCard!.benefits.map((b) => (
                      <li key={b.label} className="text-[14px] text-[#666666] leading-normal">
                        <span className="font-normal text-[#666666]">• {b.label}: </span>
                        {b.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* App Detail Modal */}
        <Dialog open={!!selectedModal} onOpenChange={(open) => !open && setSelectedModal(null)}>
          <DialogContent className="w-217.5 max-w-[calc(100%-2rem)] rounded-[10px] border border-[#E0E0E0] p-8 gap-3! flex flex-col">
            <DialogHeader>
              <DialogTitle className="text-[26px] font-normal pb-4 leading-[1.4] text-black">
                {selectedModal?.title}
              </DialogTitle>
            </DialogHeader>
            <p className="text-[14px] font-normal pb-4 leading-[1.4] text-[#666666]">
              {selectedModal?.description}
            </p>
            <div className="flex flex-col gap-3">
              <p className="text-[14px] font-normal text-[#666666]">Benefícios</p>
              <ul className="flex flex-col gap-1">
                {selectedModal?.benefits.map((b) => (
                  <li key={b.label ?? b.text} className="text-[14px] text-[#666666] leading-normal">
                    {b.label ? (
                      <>
                        <span className="font-normal text-[#666666]">• {b.label}: </span>
                        {b.text}
                      </>
                    ) : (
                      <>• {b.text}</>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            {selectedModal?.image && (
              <div className="mt-2">
                <Image
                  src={asset(selectedModal.image)}
                  alt={selectedModal.title}
                  width={selectedModal.imageWidth || 385}
                  height={selectedModal.imageHeight || 255}
                  className={selectedModal.imageClassName || "rounded-lg"}
                />
              </div>
            )}
          </DialogContent>
        </Dialog>
        <div className="py-25">
          <h2 className="section-title text-azul mb-8 lg:mb-[60px]">
            Contrate aplicativos de automação <br />
            feitos para o seu negócio
          </h2>
          <div
            className={`flex flex-wrap justify-center gap-4 max-w-[1100px] mx-auto ${showAllAutomacaoLogos ? "" : "max-h-[160px] overflow-hidden"}`}
          >
            {automationCards.map((card) => (
              <div
                key={card.name}
                className="w-[140px] lg:w-[148px] h-[72px] flex items-center justify-center bg-white border border-[#e3e3e3] rounded-[12px] px-3.5 py-2.5"
              >
                <Image
                  src={asset(card.image)}
                  alt={card.name}
                  width={119}
                  height={52}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={() => setShowAllAutomacaoLogos((isOpen) => !isOpen)}
              className="text-azul font-bold underline cursor-pointer"
            >
              {showAllAutomacaoLogos ? "Ver menos" : "Ver mais"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
