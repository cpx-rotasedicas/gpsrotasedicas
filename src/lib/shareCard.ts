// Generate a beautiful WhatsApp share card for a route as a PNG Blob.
// Renders a 1080x1350 (4:5) "story-style" card with photo, gradient,
// title, stats and branding.

export type ShareCardData = {
  title: string;
  region?: string | null;
  difficulty?: string | null;
  distanceKm?: number | null;
  elevationM?: number | null;
  author?: string | null;
  rating?: number | null;
  ratingCount?: number | null;
  imageUrl?: string | null;
  brand?: string;
  url?: string;
};

const W = 1080;
const H = 1350;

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
  // ellipsis
  if (lines.length === maxLines) {
    let last = lines[maxLines - 1];
    while (ctx.measureText(last + "…").width > maxWidth && last.length > 0) {
      last = last.slice(0, -1);
    }
    lines[maxLines - 1] = last + "…";
  }
  return lines;
}

export async function generateShareCard(d: ShareCardData): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // Base background (dark gradient fallback)
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#0b1220");
  bg.addColorStop(1, "#020617");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Photo area
  const photoH = 820;
  if (d.imageUrl) {
    try {
      const img = await loadImage(d.imageUrl);
      drawCover(ctx, img, 0, 0, W, photoH);
    } catch {
      // ignore — fallback bg shows
    }
  }

  // Dark gradient over photo bottom for legibility
  const overlay = ctx.createLinearGradient(0, photoH - 320, 0, photoH);
  overlay.addColorStop(0, "rgba(2,6,23,0)");
  overlay.addColorStop(1, "rgba(2,6,23,0.85)");
  ctx.fillStyle = overlay;
  ctx.fillRect(0, photoH - 320, W, 320);

  // Top brand chip
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  roundRect(ctx, 36, 36, 280, 64, 32);
  ctx.fill();
  ctx.fillStyle = "#22c55e";
  ctx.beginPath();
  ctx.arc(76, 68, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font =
    "600 24px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
  ctx.textBaseline = "middle";
  ctx.fillText("🏍️  ROTA GPS", 100, 68);

  // Region pill (top right)
  if (d.region) {
    const label = `📍 ${d.region}`;
    ctx.font =
      "600 24px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
    const tw = ctx.measureText(label).width;
    const pillW = tw + 48;
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    roundRect(ctx, W - 36 - pillW, 36, pillW, 64, 32);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillText(label, W - 36 - pillW + 24, 68);
  }

  // Title over photo bottom
  ctx.fillStyle = "#ffffff";
  ctx.font =
    "800 64px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
  ctx.textBaseline = "alphabetic";
  const titleLines = wrapText(ctx, d.title, W - 80, 2);
  let ty = photoH - 60 - (titleLines.length - 1) * 72;
  for (const line of titleLines) {
    ctx.fillText(line, 40, ty);
    ty += 72;
  }

  // Bottom info panel
  const panelY = photoH;
  const panelH = H - panelY;
  const panel = ctx.createLinearGradient(0, panelY, 0, H);
  panel.addColorStop(0, "#0f172a");
  panel.addColorStop(1, "#020617");
  ctx.fillStyle = panel;
  ctx.fillRect(0, panelY, W, panelH);

  // Stats row
  const stats: { label: string; value: string }[] = [];
  if (d.distanceKm != null)
    stats.push({ label: "DISTÂNCIA", value: `${d.distanceKm} km` });
  if (d.elevationM != null)
    stats.push({ label: "ELEVAÇÃO", value: `↑ ${d.elevationM} m` });
  if (d.difficulty) stats.push({ label: "NÍVEL", value: d.difficulty });
  if (d.rating != null)
    stats.push({
      label: "AVALIAÇÃO",
      value: `★ ${d.rating.toFixed(1)}${d.ratingCount ? ` (${d.ratingCount})` : ""}`,
    });

  if (stats.length) {
    const cardW = (W - 80 - (stats.length - 1) * 16) / stats.length;
    const cardH = 140;
    const cy = panelY + 40;
    stats.forEach((s, i) => {
      const cx = 40 + i * (cardW + 16);
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      roundRect(ctx, cx, cy, cardW, cardH, 18);
      ctx.fill();
      ctx.strokeStyle = "rgba(34,197,94,0.35)";
      ctx.lineWidth = 2;
      roundRect(ctx, cx, cy, cardW, cardH, 18);
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font =
        "600 20px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(s.label, cx + 20, cy + 44);

      ctx.fillStyle = "#ffffff";
      ctx.font =
        "800 36px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
      // shrink to fit
      let fs = 36;
      while (ctx.measureText(s.value).width > cardW - 40 && fs > 18) {
        fs -= 2;
        ctx.font = `800 ${fs}px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto`;
      }
      ctx.fillText(s.value, cx + 20, cy + 100);
    });
  }

  // Footer
  const fy = H - 90;
  // author
  if (d.author) {
    ctx.fillStyle = "#cbd5e1";
    ctx.font =
      "500 22px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
    ctx.textBaseline = "middle";
    ctx.fillText(`por ${d.author}`, 40, fy);
  }
  // brand right
  ctx.fillStyle = "#22c55e";
  ctx.font =
    "800 26px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText(d.brand ?? "gpsrotasedicas.com.br", W - 40, fy);
  ctx.textAlign = "left";

  // Top accent bar
  const accent = ctx.createLinearGradient(0, 0, W, 0);
  accent.addColorStop(0, "#22c55e");
  accent.addColorStop(1, "#0ea5e9");
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, W, 8);

  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("toBlob failed"))),
      "image/png",
      0.95,
    );
  });
}
