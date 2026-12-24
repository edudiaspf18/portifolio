import { getTranslations } from "next-intl/server";
import { DeveloperSignature } from "@/components/winnertech/developer-signature";

const signature = {
  siteRef: "do Eduardo Dias",
  disclaimer: "Contato sobre projetos digitais. Para falar só com o Eduardo, use a seção de contato.",
};

export async function Footer() {
  const t = await getTranslations("footer");
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted-foreground">
        <p className="font-display text-2xl text-foreground">Eduardo Dias</p>
        <div className="mt-6 flex flex-wrap justify-between gap-2">
          <p>{t("rights", { year: new Date().getFullYear() })}</p>
          <p>{t("built")}</p>
        </div>
        {/* A assinatura tem tom fixo; uma por tema. */}
        <div className="mt-6 flex justify-center dark:hidden">
          <DeveloperSignature {...signature} tone="light" />
        </div>
        <div className="mt-6 hidden justify-center dark:flex">
          <DeveloperSignature {...signature} />
        </div>
      </div>
    </footer>
  );
}
