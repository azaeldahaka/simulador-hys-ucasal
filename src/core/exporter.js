/**
 * Exportador 100% Offline de Modelos Rendidos (PDF, Tarjeta Resumen PNG e Imagen Completa PNG).
 * Usa Web Share API en móviles (WhatsApp/Telegram/Drive) con fallback directo a descarga en PC.
 */

function formatDateAr(dateIso) {
  try {
    return new Date(dateIso || Date.now()).toLocaleString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return "";
  }
}

function buildSafeFilename(prefix, score, ext) {
  const cleanScore = String(score).replace(".", "-");
  const stamp = new Date().toISOString().slice(0, 10);
  return `${prefix}_HyS_UCASAL_${cleanScore}pts_${stamp}.${ext}`;
}

export async function shareOrDownloadBlob(blob, filename, shareTitle) {
  const file = new File([blob], filename, { type: blob.type || "image/png" });

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: shareTitle,
        text: `${shareTitle} — Simulador Final HyS UCASAL`,
        files: [file]
      });
      return "shared";
    } catch (err) {
      if (err && err.name === "AbortError") return "cancelled";
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return "downloaded";
}

/* ============================================================================
 * OPCIÓN 1: PDF COMPLETO VECTORIAL (Nativo @media print)
 * ========================================================================== */
export function exportExamPdf({ grading }) {
  const prevTitle = document.title;
  document.title = buildSafeFilename("Simulacro_Final", grading.percentage, "pdf").replace(/\.pdf$/, "");

  const detailsList = [...document.querySelectorAll("#exam-export-root details")];
  const wasOpen = detailsList.map((d) => d.open);
  detailsList.forEach((d) => { d.open = true; });

  window.print();

  detailsList.forEach((d, i) => { d.open = wasOpen[i]; });
  document.title = prevTitle;
}

/* ============================================================================
 * OPCIÓN 2: TARJETA RESUMEN PNG (1080 × 1350 — Canvas 2D Nativo)
 * ========================================================================== */
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function exportSummaryCardPng({ exam, grading, dateIso }) {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Fondo oscuro con gradiente técnico
  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, "#0b1324");
  bgGrad.addColorStop(1, "#090d16");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Halo superior según aprobado/desaprobado
  const accentColor = grading.passed ? "#10b981" : "#f43f5e";
  const glow = ctx.createRadialGradient(W / 2, 120, 40, W / 2, 120, 520);
  glow.addColorStop(0, grading.passed ? "rgba(16, 185, 129, 0.22)" : "rgba(244, 63, 94, 0.22)");
  glow.addColorStop(1, "rgba(9, 13, 22, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 640);

  // Header Badge
  roundRect(ctx, 64, 58, 120, 52, 14);
  ctx.fillStyle = "#10b981";
  ctx.fill();
  ctx.fillStyle = "#052e16";
  ctx.font = "900 26px system-ui, -apple-system, Segoe UI, sans-serif";
  ctx.fillText("HyS", 97, 93);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 34px system-ui, -apple-system, Segoe UI, sans-serif";
  ctx.fillText("Simulador Final • Higiene y Seguridad", 204, 88);

  const scopeTxt = exam.scope === "FULL_U1_U7" ? "Programa Completo (U1–U7)" : "Estructura Modelo 2026";
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 23px system-ui, -apple-system, Segoe UI, sans-serif";
  ctx.fillText(`UCASAL • ${scopeTxt} • ${formatDateAr(dateIso)}`, 204, 122);

  // Hero Score Card
  roundRect(ctx, 64, 168, W - 128, 230, 26);
  ctx.fillStyle = "#121826";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = accentColor;
  ctx.stroke();

  // Estado Pill
  roundRect(ctx, 100, 200, grading.passed ? 320 : 360, 46, 12);
  ctx.fillStyle = grading.passed ? "rgba(16, 185, 129, 0.18)" : "rgba(244, 63, 94, 0.18)";
  ctx.fill();
  ctx.fillStyle = grading.passed ? "#34d399" : "#fda4af";
  ctx.font = "800 22px system-ui, -apple-system, Segoe UI, sans-serif";
  ctx.fillText(grading.passed ? "APROBADO (CORTE ≥ 60)" : "DESAPROBADO (CORTE 60)", 120, 231);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "900 82px system-ui, -apple-system, Segoe UI, sans-serif";
  ctx.fillText(`${grading.percentage} / 100`, 100, 336);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 24px system-ui, -apple-system, Segoe UI, sans-serif";
  ctx.fillText("puntos obtenidos", 104, 372);

  // Desglose de los 7 puntos
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "800 26px system-ui, -apple-system, Segoe UI, sans-serif";
  ctx.fillText("Desglose por Punto Evaluado", 68, 452);

  let y = 482;
  grading.sections.forEach((sec) => {
    roundRect(ctx, 64, y, W - 128, 96, 18);
    ctx.fillStyle = "#121826";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(255,255,255,0.09)";
    ctx.stroke();

    const ratio = sec.maxPoints > 0 ? Math.max(0, Math.min(1, sec.earnedPoints / sec.maxPoints)) : 0;
    const barColor = ratio >= 0.99 ? "#10b981" : ratio <= 0.01 ? "#f43f5e" : "#f59e0b";

    const cleanTitle = sec.title.length > 52 ? `${sec.title.slice(0, 50)}…` : sec.title;
    ctx.fillStyle = "#f1f5f9";
    ctx.font = "700 23px system-ui, -apple-system, Segoe UI, sans-serif";
    ctx.fillText(cleanTitle, 92, y + 40);

    const scoreLabel = `${sec.earnedPoints} / ${sec.maxPoints} pts`;
    ctx.fillStyle = barColor;
    ctx.font = "800 24px system-ui, -apple-system, Segoe UI, sans-serif";
    const textW = ctx.measureText(scoreLabel).width;
    ctx.fillText(scoreLabel, W - 92 - textW, y + 40);

    // Barra de progreso
    const barX = 92;
    const barY = y + 60;
    const barW = W - 184;
    roundRect(ctx, barX, barY, barW, 14, 7);
    ctx.fillStyle = "#1e293b";
    ctx.fill();

    if (ratio > 0) {
      roundRect(ctx, barX, barY, Math.max(14, barW * ratio), 14, 7);
      ctx.fillStyle = barColor;
      ctx.fill();
    }

    y += 108;
  });

  // Footer
  ctx.fillStyle = "#64748b";
  ctx.font = "600 21px system-ui, -apple-system, Segoe UI, sans-serif";
  ctx.fillText("azaeldahaka.github.io/simulador-hys-ucasal • Ingeniería en Informática UCASAL", 68, 1296);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  const filename = buildSafeFilename("Tarjeta_Resumen", grading.percentage, "png");
  return shareOrDownloadBlob(blob, filename, `Resultado HyS: ${grading.percentage}/100 pts`);
}

/* ============================================================================
 * OPCIÓN 3: IMAGEN COMPLETA DEL MODELO RENDIDO (P1–P7 completos en PNG)
 * ========================================================================== */
const KEY_STYLES = [
  "display", "position", "top", "bottom", "left", "right",
  "box-sizing", "width", "min-width", "max-width", "height", "min-height",
  "margin", "margin-top", "margin-bottom", "margin-left", "margin-right",
  "padding", "padding-top", "padding-bottom", "padding-left", "padding-right",
  "background", "background-color", "color",
  "border", "border-top", "border-bottom", "border-left", "border-right", "border-radius",
  "font-family", "font-size", "font-weight", "font-style", "line-height", "letter-spacing", "text-align", "text-transform",
  "flex", "flex-direction", "flex-wrap", "align-items", "justify-content", "gap",
  "grid-template-columns", "vertical-align", "white-space", "overflow"
];

function inlineStylesDeep(srcNode, cloneNode) {
  if (srcNode.nodeType !== 1 || cloneNode.nodeType !== 1) return;
  const tag = srcNode.tagName.toLowerCase();
  if (tag !== "svg" && !srcNode.closest("svg")) {
    const cs = window.getComputedStyle(srcNode);
    const styleStr = KEY_STYLES.map((p) => `${p}:${cs.getPropertyValue(p)};`).join("");
    cloneNode.setAttribute("style", styleStr);
  }

  const srcChildren = [...srcNode.children];
  const cloneChildren = [...cloneNode.children];
  for (let i = 0; i < srcChildren.length; i += 1) {
    if (cloneChildren[i]) inlineStylesDeep(srcChildren[i], cloneChildren[i]);
  }
}

function freezeFormControls(srcRoot, cloneRoot) {
  const srcInputs = [...srcRoot.querySelectorAll("input, select")];
  const cloneInputs = [...cloneRoot.querySelectorAll("input, select")];

  srcInputs.forEach((srcEl, idx) => {
    const cloneEl = cloneInputs[idx];
    if (!cloneEl) return;

    if (srcEl.tagName === "INPUT" && srcEl.type === "checkbox") {
      const box = document.createElement("span");
      box.textContent = srcEl.checked ? "☑" : "☐";
      box.setAttribute(
        "style",
        `display:inline-block;font-size:18px;line-height:1;color:${srcEl.checked ? "#34d399" : "#64748b"};margin-right:4px;flex-shrink:0;`
      );
      cloneEl.replaceWith(box);
      return;
    }

    const valText =
      srcEl.tagName === "SELECT"
        ? srcEl.options[srcEl.selectedIndex]?.text || "Sin responder"
        : srcEl.value?.trim() || "Sin responder";

    const pill = document.createElement("div");
    pill.textContent = valText;
    pill.setAttribute(
      "style",
      "min-height:40px;padding:9px 12px;border-radius:9px;background:#090d16;border:1px solid rgba(255,255,255,0.16);color:#f8fafc;font-size:14px;font-weight:600;display:flex;align-items:center;"
    );
    cloneEl.replaceWith(pill);
  });
}

export async function exportFullExamPng(targetEl, { grading }) {
  if (!targetEl) throw new Error("No se encontró el contenedor del examen.");

  const rect = targetEl.getBoundingClientRect();
  const width = Math.ceil(Math.min(1040, Math.max(rect.width, 360)));

  const clone = targetEl.cloneNode(true);
  inlineStylesDeep(targetEl, clone);
  freezeFormControls(targetEl, clone);

  // Quitar botones de acción para que la imagen quede limpia como reporte
  clone.querySelectorAll(".no-export").forEach((el) => el.remove());

  // Medir altura exacta del clon en un contenedor oculto del mismo ancho
  const sandbox = document.createElement("div");
  sandbox.style.cssText = `position:fixed;left:-9999px;top:0;width:${width}px;padding:24px;background:#090d16;z-index:-1;`;
  clone.style.width = "100%";
  clone.style.margin = "0";
  sandbox.appendChild(clone);
  document.body.appendChild(sandbox);
  const totalHeight = Math.ceil(sandbox.scrollHeight);
  document.body.removeChild(sandbox);

  const wrapper = document.createElement("div");
  wrapper.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
  wrapper.setAttribute(
    "style",
    `width:${width}px;height:${totalHeight}px;padding:24px;background:#090d16;color:#f8fafc;box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,sans-serif;`
  );
  wrapper.appendChild(clone);

  const xhtml = new XMLSerializer().serializeToString(wrapper);
  const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${totalHeight}"><foreignObject width="100%" height="100%">${xhtml}</foreignObject></svg>`;
  const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;

  const img = await new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = (e) => reject(e);
    i.src = svgDataUrl;
  });

  // Limitar escala máxima para no exceder textura GPU en móviles (16384 px)
  const maxCanvasPx = 14000;
  const scale = Math.min(2, Math.max(0.75, maxCanvasPx / Math.max(totalHeight, width)));

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(totalHeight * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#090d16";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.scale(scale, scale);
  ctx.drawImage(img, 0, 0);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("No se pudo generar el archivo PNG.");
  const filename = buildSafeFilename("Examen_Completo", grading.percentage, "png");
  return shareOrDownloadBlob(blob, filename, `Examen Completo HyS (${grading.percentage}/100)`);
}
