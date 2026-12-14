import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MessageSquare, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { models } from "@/data/models";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — GPS Rotas & Dicas" },
      { name: "description", content: "Fale com a equipe GPS Rotas & Dicas: suporte técnico, dúvidas sobre mapas e modelos." },
      { property: "og:title", content: "Contato — GPS Rotas & Dicas" },
      { property: "og:description", content: "Entre em contato com nossa equipe." },
      { property: "og:url", content: absoluteUrl("/contato") },
    ],
    links: [canonicalLink("/contato")],
    scripts: [breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Contato", path: "/contato" }])],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  const [model, setModel] = useState<string>("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const nome = formData.get("nome") as string;
    const email = formData.get("email") as string;
    const assunto = formData.get("assunto") as string;
    const mensagem = formData.get("mensagem") as string;
    const modeloTexto = model
      ? models.find((m) => m.id === model)?.name ?? model
      : "Não informado";

    const text = `Olá! Meu nome é ${nome}.\n\nE-mail: ${email}\nModelo do GPS: ${modeloTexto}\nAssunto: ${assunto}\n\nMensagem:\n${mensagem}`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/5531992636979?text=${encoded}`, "_blank");
    form.reset();
    setModel("");
  }

  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Fale conosco</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Contato</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Tem dúvida sobre um mapa, modelo ou processo de atualização? Escreva pra gente.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-border bg-card p-8 shadow-[var(--shadow-card)]"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome</Label>
                <Input id="nome" required placeholder="Seu nome" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" required placeholder="voce@email.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="modelo">Modelo do GPS</Label>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger id="modelo"><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>
                    {models.map((m) => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}
                    <SelectItem value="outro">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="assunto">Assunto</Label>
                <Input id="assunto" required placeholder="Ex: Atualização de mapa" />
              </div>
            </div>
            <div className="mt-5 space-y-2">
              <Label htmlFor="mensagem">Mensagem</Label>
              <Textarea id="mensagem" required rows={6} placeholder="Descreva sua dúvida ou problema..." />
            </div>
            <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
              <MessageSquare className="mr-2 h-4 w-4" /> Enviar mensagem
            </Button>
          </form>

          <aside className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-green-600/15 text-green-600">
                <Phone className="h-5 w-5" />
              </div>
              <h3 className="font-bold">WhatsApp</h3>
              <a
                href="https://wa.me/5531992636979"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm text-primary hover:underline"
              >
                +55 31 99263-6979
              </a>
              <p className="mt-2 text-xs text-muted-foreground">
                Todos os contatos são enviados diretamente pelo WhatsApp. Responderemos o mais breve possível.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-accent/15 text-accent">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="font-bold">Garantia e políticas</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Mapas oferecidos sem garantia oficial Garmin. Para garantia de hardware, contate seu revendedor
                autorizado ou o suporte oficial.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
