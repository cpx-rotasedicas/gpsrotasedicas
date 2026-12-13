import logoAsset from "@/assets/gpsrotas_dicas_logo_v3.png.asset.json";
import { normalizeLevel } from "@/lib/routeLevel";

export type ShareRouteData = {
  title: string;
  slug: string;
  region?: string | null;
  distanceKm?: number | null;
  elevationM?: number | null;
  difficulty?: string | null;
  rating?: number | null;
  ratingCount?: number | null;
  imageUrl?: string | null;
  brand?: string;
};

const W = 1200;
const H = 1200;
const PADDING = 48;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const ir = img.width / img.height;
  const tr = w / h;
  let sx = 0,
    sy = 0,
    sw = img.width,
    sh = img.height;
  if (ir > tr) {
    sw = img.height * tr;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / tr;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
      if (lines.length === maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  if (lines.length === maxLines) {
    let last = lines[maxLines - 1];
    while (ctx.measureText(last + "…").width > maxWidth && last.length > 0) {
      last = last.slice(0, -1);
    }
    lines[maxLines - 1] = last + "…";
  }
  return lines;
}

function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startSize: number,
  minSize: number,
  fontWeight = 800,
): number {
  let size = startSize;
  while (size > minSize) {
    ctx.font = `${fontWeight} ${size}px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

export async function buildRouteShareImage(d: ShareRouteData): Promise<File | null> {
  try {
    const logo = await loadImage(logoAsset.url);
    const base = d.imageUrl ? await loadImage(d.imageUrl).catch(() => null) : null;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const photoH = Math.round(H * 0.62);
    const panelY = photoH;
    const panelH = H - panelY;

    // Photo area
    if (base) {
      drawCover(ctx, base, 0, 0, W, photoH);
    } else {
      // Fallback gradient when no photo
      const bg = ctx.createLinearGradient(0, 0, 0, photoH);
      bg.addColorStop(0, "#0f172a");
      bg.addColorStop(1, "#020617");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, photoH);
      ctx.fillStyle = "rgba(255,255,255,0.15)";
      ctx.font = "600 28px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
      ctx.textAlign = "center";
      ctx.fillText("🏍️ Rota GPS", W / 2, photoH / 2);
      ctx.textAlign = "left";
    }

    // Dark gradient over photo bottom for title legibility
    const overlay = ctx.createLinearGradient(0, photoH - 260, 0, photoH);
    overlay.addColorStop(0, "rgba(2,6,23,0)");
    overlay.addColorStop(1, "rgba(2,6,23,0.82)");
    ctx.fillStyle = overlay;
    ctx.fillRect(0, photoH - 260, W, 260);

    // Top accent bar
    const accent = ctx.createLinearGradient(0, 0, W, 0);
    accent.addColorStop(0, "#22c55e");
    accent.addColorStop(1, "#0ea5e9");
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, W, 10);

    // Title over photo bottom
    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "alphabetic";
    const titleSize = fitFont(ctx, d.title, W - PADDING * 2, 56, 30);
    const titleLines = wrapText(ctx, d.title, W - PADDING * 2, 2);
    let ty = photoH - 40 - (titleLines.length - 1) * (titleSize + 12);
    for (const line of titleLines) {
      ctx.fillText(line, PADDING, ty);
      ty += titleSize + 12;
    }

    // Region pill on photo
    if (d.region) {
      const label = `📍 ${d.region}`;
      ctx.font = "600 24px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
      const tw = ctx.measureText(label).width;
      const pillW = tw + 48;
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      roundRect(ctx, W - PADDING - pillW, PADDING, pillW, 56, 28);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.textBaseline = "middle";
      ctx.fillText(label, W - PADDING - pillW + 24, PADDING + 28);
      ctx.textBaseline = "alphabetic";
    }

    // Bottom info panel
    const panel = ctx.createLinearGradient(0, panelY, 0, H);
    panel.addColorStop(0, "#ffffff");
    panel.addColorStop(1, "#f8fafc");
    ctx.fillStyle = panel;
    ctx.fillRect(0, panelY, W, panelH);

    // Stats
    const stats: { label: string; value: string }[] = [];
    if (d.distanceKm != null) stats.push({ label: "DISTÂNCIA", value: `${d.distanceKm} km` });
    if (d.elevationM != null) stats.push({ label: "ELEVAÇÃO", value: `↑ ${d.elevationM} m` });
    if (d.difficulty) stats.push({ label: "NÍVEL", value: normalizeLevel(d.difficulty) ?? d.difficulty });
    if (d.rating != null) {
      stats.push({
        label: "AVALIAÇÃO",
        value: `★ ${d.rating.toFixed(1)}${d.ratingCount ? ` (${d.ratingCount})` : ""}`,
      });
    }

    if (stats.length) {
      const cardW = (W - PADDING * 2 - (stats.length - 1) * 20) / stats.length;
      const cardH = 150;
      const cy = panelY + 42;
      stats.forEach((s, i) => {
        const cx = PADDING + i * (cardW + 20);
        ctx.fillStyle = "rgba(15,23,42,0.05)";
        roundRect(ctx, cx, cy, cardW, cardH, 18);
        ctx.fill();
        ctx.strokeStyle = "rgba(34,197,94,0.35)";
        ctx.lineWidth = 2;
        roundRect(ctx, cx, cy, cardW, cardH, 18);
        ctx.stroke();

        ctx.fillStyle = "#64748b";
        ctx.font = "600 18px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(s.label, cx + 18, cy + 42);

        ctx.fillStyle = "#0f172a";
        const valueSize = fitFont(ctx, s.value, cardW - 36, 32, 20);
        ctx.fillText(s.value, cx + 18, cy + 100);
      });
    }

    // Footer: brand/logo
    const fy = H - 70;
    const logoRatio = logo.height / logo.width;
    const logoW = Math.min(W * 0.45, 420);
    const logoH = logoW * logoRatio;
    ctx.drawImage(logo, (W - logoW) / 2, fy - logoH / 2, logoW, logoH);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 22px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(d.brand ?? "gpsrotasedicas.com.br", W / 2, H - 28);
    ctx.textAlign = "left";

    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/jpeg", 0.92),
    );
    if (!blob) return null;
    return new File([blob], `${d.slug}-rota.jpg`, { type: "image/jpeg" });
  } catch {
    return null;
  }
}
