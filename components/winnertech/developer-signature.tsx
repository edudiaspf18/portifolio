import { Dialog } from "@base-ui/react/dialog";
import { ArrowUpRight, CalendarClock, Check, X } from "lucide-react";
import { Sora } from "next/font/google";
import { WinnerMark } from "./winner-mark";

// Tipografia da WinnerTech, igual em todos os sites, independente das fontes do cliente.
const sora = Sora({ subsets: ["latin"], preload: false });

const fade = "transition-all duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none";

// No celular a janela vira uma folha que sobe da base da tela.
const sheet = "max-md:inset-x-0 max-md:bottom-0 max-md:left-0 max-md:top-auto max-md:w-full max-md:max-w-none max-md:translate-x-0 max-md:translate-y-0 max-md:rounded-b-none max-md:duration-[450ms] max-md:ease-[cubic-bezier(0.32,0.72,0,1)] max-md:data-starting-style:translate-y-full max-md:data-starting-style:scale-100 max-md:data-starting-style:opacity-100 max-md:data-ending-style:translate-y-full max-md:data-ending-style:scale-100 max-md:data-ending-style:opacity-100";

// Assinatura de quem fez o site. O contato é do desenvolvedor, não do escritório.
const developer = { name: "WinnerTech", phone: "5562994267841" };

const numbers = [
  { value: "25+", label: "anos em desenvolvimento" },
  { value: "2+", label: "anos de especialização em sites e landing pages" },
];

const plans = [
  { title: "Sem mensalidade", items: ["Site completo e personalizado", "Ajustes mínimos após a entrega"], note: "Manutenções maiores são cobradas à parte.", request: "Quero um site sem mensalidade.", featured: false },
  { title: "Com mensalidade", items: ["Tudo do plano sem mensalidade", "Hospedagem e domínio", "Ajustes depois da entrega", "Atualizações e manutenções mensais"], note: "", request: "Quero um site com mensalidade.", featured: true },
];

const services = [
  { label: "Sites e landing pages", request: "Quero um site ou landing page." },
  { label: "Sistemas ERP", request: "Quero saber sobre sistemas ERP." },
  { label: "CRM", request: "Quero saber sobre CRM." },
  { label: "Automações", request: "Quero saber sobre automações." },
];

// lucide-react não tem o logo do WhatsApp.
const whatsappPath = "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42";

const eyebrow = "text-xs font-medium uppercase tracking-[0.2em]";
const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8bd73]";

const triggerTones = {
  dark: { label: "text-white/50", mark: "text-white/75 hover:text-[#a8bd73]" },
  light: { label: "text-black/55", mark: "text-black/70 hover:text-[#5f7233]" },
};

interface DeveloperSignatureProps {
  /** Completa a frase "Olá! Vi o site …", por exemplo "da Villa Real". */
  siteRef: string;
  /** Separa o contato do desenvolvedor do contato do cliente. */
  disclaimer: string;
  /** Fundo do rodapé onde a assinatura aparece. */
  tone?: keyof typeof triggerTones;
}

export function DeveloperSignature({ siteRef, disclaimer, tone = "dark" }: DeveloperSignatureProps) {
  const messageHref = (request: string) => `https://wa.me/${developer.phone}?text=${encodeURIComponent(`Olá! Vi o site ${siteRef}. ${request}`)}`;

  return (
    <Dialog.Root>
      <p className={`flex items-center gap-x-3 text-xs uppercase tracking-[0.18em] ${triggerTones[tone].label}`}>
        Site criado por
        <Dialog.Trigger aria-label={developer.name} className={`group inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-1 transition-all duration-200 ${ring} ${triggerTones[tone].mark}`}>
          <WinnerMark className="h-4 w-auto transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
        </Dialog.Trigger>
      </p>
      <Dialog.Portal>
        <Dialog.Backdrop className={`fixed inset-0 z-50 bg-black/65 ${fade}`} />
        <Dialog.Popup className={`${sora.className} fixed left-1/2 top-1/2 z-50 max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-[#07090f] text-[#eef0ea] outline-none data-ending-style:scale-95 data-starting-style:scale-95 md:max-w-3xl ${fade} ${sheet}`}>
        <Dialog.Close aria-label="Fechar" className={`absolute right-2 top-2 z-10 flex size-11 items-center justify-center rounded-full text-white/70 transition-all duration-200 hover:text-white ${ring}`}>
          <X className="size-5" aria-hidden="true" />
        </Dialog.Close>
        {/* Abertura própria da WinnerTech: a marca se desenha e a tela sobe. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 flex animate-wt-lift flex-col items-center justify-center bg-[#07090f] motion-reduce:hidden">
          <WinnerMark draw className="w-24 text-[#a8bd73] md:w-32" />
          <span className="mt-5 flex animate-wt-name flex-col items-center gap-2">
            <span className="text-base font-semibold uppercase tracking-[0.2em] text-[#eef0ea]">Winner Tech</span>
            <span className="text-sm tracking-[0.12em] text-[#9aa5b8]">Soluções em TI</span>
          </span>
        </div>

        <div className="grid md:grid-cols-[2fr_3fr]">
          <div className="flex flex-col border-white/10 p-4 sm:p-8 md:border-r">
            <WinnerMark className="mb-2 h-7 w-auto self-start md:mb-4 md:h-9 text-[#a8bd73]" />
            <p className={`${eyebrow} text-white/60`}>{developer.name}</p>
            <Dialog.Title className="mt-2 text-balance text-xl font-semibold leading-tight tracking-tight md:text-[1.7rem]">Gostou deste site? Fazemos o seu.</Dialog.Title>
            <Dialog.Description className="mt-3 text-sm leading-relaxed text-[#9aa5b8] max-md:sr-only">Sites, landing pages, sistemas ERP, CRM e automações.</Dialog.Description>
            <dl className="mt-3 grid grid-cols-2 gap-3 md:mt-auto md:gap-4 md:grid-cols-1 md:pt-8">
              {numbers.map((item) => (
                <div key={item.label} className="flex flex-col border-t border-white/15 pt-2 md:pt-3">
                  <dt className="order-2 text-xs leading-snug md:text-sm text-white/65">{item.label}</dt>
                  <dd className="text-2xl font-light tracking-tight md:text-4xl">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-[#0e121a] p-4 sm:p-8">
            <p className="flex items-center gap-3 border-b border-white/10 pb-4 md:pr-10 md:pb-5">
              <CalendarClock className="size-7 shrink-0 text-[#a8bd73]" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-base font-semibold leading-snug tracking-tight md:text-xl">Sites entregues em 7 a 10 dias</span>
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3 md:mt-5">
              {plans.map((plan) => (
                <li key={plan.title}>
                  <a href={messageHref(plan.request)} target="_blank" rel="noopener noreferrer" className={`group flex h-full flex-col rounded-xl border p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#a8bd73] hover:bg-[#a8bd73]/10 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8bd73] motion-reduce:transform-none md:p-4 ${plan.featured ? "border-[#a8bd73]/60" : "border-white/15"}`}>
                    <span className="text-sm font-semibold tracking-tight md:text-base">{plan.title}</span>
                    <span className="mt-2 flex flex-col gap-1 text-xs md:gap-1.5 leading-snug text-[#c3cad6] md:text-sm">
                      {plan.items.map((item) => (
                        <span key={item} className="flex gap-1.5">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-[#a8bd73]" aria-hidden="true" />
                          {item}
                        </span>
                      ))}
                    </span>
                    {plan.note && <span className="mt-2 text-xs leading-snug text-[#9aa5b8]">{plan.note}</span>}
                    <span className="mt-auto flex items-center gap-1.5 pt-2 text-xs font-medium md:pt-3 text-[#a8bd73] md:text-sm">
                      Quero este
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-3 flex flex-wrap gap-1.5 text-xs md:mt-5 md:gap-2 md:text-sm">
              {services.map((service) => (
                <li key={service.label}>
                  <a href={messageHref(service.request)} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-1 rounded-full border border-white/15 px-2.5 md:px-3 transition-all duration-200 hover:border-[#a8bd73] hover:text-[#a8bd73] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8bd73]">
                    {service.label}
                    <ArrowUpRight className="hidden size-3.5 opacity-60 md:block transition-all duration-200 group-hover:opacity-100" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <a href={messageHref("Gostaria de falar sobre um projeto.")} target="_blank" rel="noopener noreferrer" className={`mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#a8bd73] px-4 py-3 text-sm font-semibold text-[#07090f] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#bdd085] active:translate-y-0 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e121a] motion-reduce:transform-none md:mt-6 ${ring}`}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5 shrink-0">
                <path d={whatsappPath} />
              </svg>
              Outro projeto? Fale com a gente
            </a>
            <p className="mt-3 text-center text-xs leading-relaxed text-[#9aa5b8]">{disclaimer}</p>
          </div>
        </div>
      </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
