import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/useAuth";
import { listCourseInterests } from "@/lib/courseInterest.functions";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/interessados-curso")({
  head: () => ({ meta: [
    { title: "Interessados no Curso Off-Road — GPS Rotas & Dicas" },
    { name: "description", content: "Área privada de interessados no Curso Off-Road Kssim." },
    { property: "og:title", content: "Interessados no Curso Off-Road — GPS Rotas & Dicas" },
    { property: "og:description", content: "Área privada de interessados no Curso Off-Road Kssim." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex,nofollow" },
  ] }),
  component: InterestsPage,
});

type InterestRow = {
  id: string;
  name: string;
  phone: string;
  email: string;
  campaign: string;
  consent_at: string;
  created_at: string;
};

function fileStamp() {
  return new Date().toISOString().slice(0, 10);
}

async function exportXlsx(rows: InterestRow[]) {
  const XLSX = await import("xlsx");
  const data = rows.map((r) => ({
    Data: new Date(r.created_at).toLocaleString("pt-BR"),
    Nome: r.name,
    WhatsApp: `+${r.phone}`,
    "E-mail": r.email,
    Origem: r.campaign,
  }));
  const ws = XLSX.utils.json_to_sheet(data);
  ws["!cols"] = [{ wch: 20 }, { wch: 32 }, { wch: 16 }, { wch: 32 }, { wch: 24 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Interessados");
  XLSX.writeFile(wb, `interessados-curso-${fileStamp()}.xlsx`);
}

async function exportPdf(rows: InterestRow[]) {
  const [{ jsPDF }, autoTableModule] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);
  const autoTable = autoTableModule.default;
  const doc = new jsPDF({ orientation: "landscape" });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Interessados no Curso Off-Road", 14, 16);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(
    `Gerado em ${new Date().toLocaleString("pt-BR")} — ${rows.length} interessado(s)`,
    14,
    22,
  );
  autoTable(doc, {
    startY: 26,
    head: [["Data", "Nome", "WhatsApp", "E-mail", "Origem"]],
    body: rows.map((r) => [
      new Date(r.created_at).toLocaleString("pt-BR"),
      r.name,
      `+${r.phone}`,
      r.email,
      r.campaign,
    ]),
    styles: { font: "helvetica", fontSize: 9 },
    headStyles: { fillColor: [0, 63, 148] },
  });
  doc.save(`interessados-curso-${fileStamp()}.pdf`);
}

function InterestsPage() {
  const { user, loading } = useAuth();
  const list = useServerFn(listCourseInterests);
  const { data, isPending, isError } = useQuery({
    queryKey: ["course-interests", user?.id],
    queryFn: () => list(),
    enabled: Boolean(user),
    retry: false,
  });

  const rows = data ?? [];
  const hasRows = rows.length > 0;

  return <main className="container mx-auto min-h-[60vh] px-4 py-12">
    <h1 className="text-3xl font-extrabold">Interessados no Curso Off-Road</h1>
    {loading || (user && isPending) ? <p className="mt-6 text-muted-foreground">Carregando…</p> : !user ? (
      <div className="mt-6"><p>Entre na sua conta para consultar esta área.</p><Button asChild className="mt-4"><Link to="/auth">Entrar</Link></Button></div>
    ) : isError ? <p className="mt-6 text-destructive">Acesso não autorizado ou lista indisponível.</p> : (
      <div className="mt-8">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <p className="text-muted-foreground">{rows.length} interessado(s)</p>
          {hasRows && <>
            <Button variant="outline" size="sm" onClick={() => void exportXlsx(rows)}>
              Exportar planilha (.xlsx)
            </Button>
            <Button variant="outline" size="sm" onClick={() => void exportPdf(rows)}>
              Exportar PDF
            </Button>
          </>}
        </div>
        <div className="overflow-x-auto border-y border-border">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead><tr className="border-b border-border text-muted-foreground"><th className="p-3">Data</th><th className="p-3">Nome</th><th className="p-3">WhatsApp</th><th className="p-3">E-mail</th><th className="p-3">Origem</th></tr></thead>
            <tbody>{rows.map((item) => <tr key={item.id} className="border-b border-border last:border-0">
              <td className="p-3">{new Date(item.created_at).toLocaleString("pt-BR")}</td>
              <td className="p-3">{item.name}</td>
              <td className="p-3"><a className="text-primary underline" href={`https://wa.me/${item.phone}`} target="_blank" rel="noopener noreferrer">+{item.phone}</a></td>
              <td className="p-3"><a className="text-primary underline" href={`mailto:${item.email}`}>{item.email}</a></td>
              <td className="p-3">{item.campaign}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
    )}
  </main>;
}
