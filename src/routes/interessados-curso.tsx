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

function InterestsPage() {
  const { user, loading } = useAuth();
  const list = useServerFn(listCourseInterests);
  const { data, isPending, isError } = useQuery({
    queryKey: ["course-interests", user?.id],
    queryFn: () => list(),
    enabled: Boolean(user),
    retry: false,
  });

  return <main className="container mx-auto min-h-[60vh] px-4 py-12">
    <h1 className="text-3xl font-extrabold">Interessados no Curso Off-Road</h1>
    {loading || (user && isPending) ? <p className="mt-6 text-muted-foreground">Carregando…</p> : !user ? (
      <div className="mt-6"><p>Entre na sua conta para consultar esta área.</p><Button asChild className="mt-4"><Link to="/auth">Entrar</Link></Button></div>
    ) : isError ? <p className="mt-6 text-destructive">Acesso não autorizado ou lista indisponível.</p> : (
      <div className="mt-8">
        <p className="mb-4 text-muted-foreground">{data?.length ?? 0} interessado(s)</p>
        <div className="overflow-x-auto border-y border-border">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead><tr className="border-b border-border text-muted-foreground"><th className="p-3">Data</th><th className="p-3">Nome</th><th className="p-3">WhatsApp</th><th className="p-3">E-mail</th><th className="p-3">Origem</th></tr></thead>
            <tbody>{data?.map((item) => <tr key={item.id} className="border-b border-border last:border-0">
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