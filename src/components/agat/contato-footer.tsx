import { MessageCircle, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { agatConfig, whatsappLink } from "@/lib/agat-config";

export function Contato() {
  const link = whatsappLink(`Olá, ${agatConfig.nome}! Gostaria de conhecer as fragrâncias.`);
  return (
    <section id="contato" className="border-t border-border bg-secondary/40">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-12 sm:flex-row sm:items-center sm:px-10">
        <div>
          <p className="text-[10px] uppercase text-primary">Um atendimento à sua altura</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">
            Sua próxima essência começa aqui.
          </h2>
          {agatConfig.endereco && (
            <p className="mt-3 text-sm text-muted-foreground">{agatConfig.endereco}</p>
          )}
          {agatConfig.telefones.map((t) => (
            <a key={t} href={`tel:${t.replace(/\D/g, "")}`} className="mt-2 block text-sm">
              {t}
            </a>
          ))}
          {agatConfig.horarios.map((h) => (
            <p key={h.dias} className="mt-2 text-xs">
              {h.dias} · {h.horario}
            </p>
          ))}
        </div>
        <div>
          {link ? (
            <Button asChild size="lg">
              <a href={link} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> Falar pelo WhatsApp
              </a>
            </Button>
          ) : (
            <p className="text-xs text-muted-foreground">Novo contato em breve.</p>
          )}
          {agatConfig.instagram && (
            <Button asChild variant="ghost">
              <a
                href={`https://instagram.com/${agatConfig.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram /> Instagram
              </a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center sm:px-10">
        <div>
          <p className="font-display text-2xl">Eduardo e Borges</p>
          <p className="mt-1 text-[9px] uppercase text-primary">Perfumaria</p>
        </div>
        <p className="text-xs text-muted-foreground">Uma essência. Muitas histórias.</p>
        <a href="#catalogo" className="text-xs text-muted-foreground hover:text-primary">
          Voltar à coleção ↑
        </a>
      </div>
    </footer>
  );
}
