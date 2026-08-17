import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Contact, Plus, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type Companion = { name: string; phone: string | null };

export const MAX_COMPANIONS = 20;

export const companionSchema = z.object({
  name: z.string().trim().min(1, "Informe o nome").max(80, "Nome muito longo"),
  phone: z
    .string()
    .trim()
    .max(20, "Telefone muito longo")
    .regex(/^[0-9+()\s-]*$/, "Telefone inválido")
    .optional()
    .or(z.literal("")),
});

/** Normalizes a phone to wa.me digits (assumes Brazil when no country code). */
export function toWhatsAppNumber(phone: string | null | undefined): string | null {
  if (!phone) return null;
  let digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.length <= 11) digits = `55${digits}`;
  if (digits.length < 12 || digits.length > 15) return null;
  return digits;
}

type ContactsManager = {
  select: (
    props: string[],
    options?: { multiple?: boolean },
  ) => Promise<Array<{ name?: string[]; tel?: string[] }>>;
};

function getContactsManager(): ContactsManager | null {
  if (typeof navigator === "undefined") return null;
  const nav = navigator as Navigator & { contacts?: ContactsManager };
  if (nav.contacts && typeof nav.contacts.select === "function" && "ContactsManager" in window) {
    return nav.contacts;
  }
  return null;
}

export function CompanionPicker({
  companions,
  onChange,
}: {
  companions: Companion[];
  onChange: (next: Companion[]) => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const contactsManager = getContactsManager();

  function add(entry: Companion) {
    if (companions.length >= MAX_COMPANIONS) {
      toast.error(`Máximo de ${MAX_COMPANIONS} pessoas`);
      return false;
    }
    const key = entry.name.toLowerCase();
    if (companions.some((c) => c.name.toLowerCase() === key)) return false;
    onChange([...companions, entry]);
    return true;
  }

  function handleAdd() {
    const parsed = companionSchema.safeParse({ name, phone });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Dados inválidos");
      return;
    }
    if (add({ name: parsed.data.name, phone: parsed.data.phone?.trim() || null })) {
      setName("");
      setPhone("");
    }
  }

  async function pickFromContacts() {
    if (!contactsManager) return;
    try {
      const picked = await contactsManager.select(["name", "tel"], { multiple: true });
      let added = 0;
      for (const c of picked) {
        const cname = (c.name?.[0] ?? "").trim().slice(0, 80);
        if (!cname) continue;
        const ctel = (c.tel?.[0] ?? "").trim().slice(0, 20) || null;
        if (add({ name: cname, phone: ctel })) added += 1;
      }
      if (added > 0) toast.success(`${added} contato(s) adicionado(s)`);
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div>
      <Label className="flex items-center gap-2">
        <Users className="h-4 w-4" /> Quem estava no passeio (opcional)
      </Label>

      {companions.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {companions.map((c) => (
            <span
              key={c.name}
              className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-xs text-accent"
            >
              {c.name}
              <button
                type="button"
                aria-label={`Remover ${c.name}`}
                onClick={() => onChange(companions.filter((x) => x.name !== c.name))}
                className="rounded-full p-0.5 hover:bg-accent/20"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <Input
          value={name}
          maxLength={80}
          placeholder="Nome"
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
        />
        <Input
          value={phone}
          maxLength={20}
          inputMode="tel"
          placeholder="WhatsApp (opcional)"
          onChange={(e) => setPhone(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
        />
        <Button type="button" variant="secondary" onClick={handleAdd} className="shrink-0">
          <Plus className="mr-1 h-4 w-4" /> Adicionar
        </Button>
      </div>

      {contactsManager && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-2"
          onClick={() => void pickFromContacts()}
        >
          <Contact className="mr-1 h-4 w-4" /> Buscar nos contatos do celular
        </Button>
      )}

      <p className="mt-1 text-xs text-muted-foreground">
        As pessoas marcadas aparecem na página da rota e no compartilhamento por WhatsApp.
      </p>
    </div>
  );
}
