import { Snowflake, Wrench, MapPlus, Settings2, RefreshCw, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Tip = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  category: string;
};

export const tips: Tip[] = [
  {
    id: "atualizar-5-passos",
    title: "Como atualizar seu GPS em 5 passos",
    description: "Guia rápido e direto para baixar e instalar a versão mais recente do seu mapa sem complicações.",
    icon: RefreshCw,
    category: "Atualização",
  },
  {
    id: "ghost-touch",
    title: "Resolvendo o Ghost Touch (Toque Fantasma)",
    description: "Diagnóstico e soluções definitivas para o problema mais comum em GPS Garmin com tela touch.",
    icon: Smartphone,
    category: "Problemas",
  },
  {
    id: "climas-frios",
    title: "Dicas para GPS em climas frios",
    description: "Como preparar seu equipamento para viagens à Patagônia, Andes e regiões com temperaturas negativas.",
    icon: Snowflake,
    category: "Viagem",
  },
  {
    id: "manutencao",
    title: "Manutenção preventiva do seu GPS",
    description: "Boas práticas de limpeza, armazenamento e calibração para aumentar a vida útil do aparelho.",
    icon: Wrench,
    category: "Cuidados",
  },
  {
    id: "mapas-customizados",
    title: "Como instalar mapas customizados",
    description: "Passo a passo para instalar mapas .img de terceiros, mantendo o original como backup.",
    icon: MapPlus,
    category: "Avançado",
  },
  {
    id: "configuracoes-viagem",
    title: "Configurações recomendadas para viagens",
    description: "Ajustes essenciais de rota, alertas e tela para viagens longas de moto, carro ou motorhome.",
    icon: Settings2,
    category: "Viagem",
  },
];
