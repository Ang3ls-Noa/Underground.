import { createCanvas, GlobalFonts, loadImage } from "@napi-rs/canvas";
import * as gifencModule from "gifenc";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const { applyPalette, GIFEncoder, quantize } = gifencModule.default ?? gifencModule;
if (!applyPalette || !GIFEncoder || !quantize) throw new Error("The installed gifenc package has an unsupported export format.");

const here = dirname(fileURLToPath(import.meta.url));
const width = 800;
const height = 340;
const box = { x: 184, y: 28, width: 590, height: 284 };
const textX = box.x + 28;
const textY = box.y + 32;
const lineHeight = 36;
const linesPerPage = 5;
const revealStep = 4;
const revealDelay = 65;

const fontPath = resolve(here, "node_modules/@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2");
if (!GlobalFonts.registerFromPath(fontPath, "UndertalePixel")) {
  throw new Error("Could not load the Undertale dialogue font.");
}
const sans = await loadImage(resolve(here, "assets/sans.png"));

function wrapMessage(ctx, message) {
  const availableWidth = box.width - 56;
  const result = [];
  const paragraphs = `* ${message}`.split(/\r?\n/);

  for (const paragraph of paragraphs) {
    if (!paragraph) {
      result.push("");
      continue;
    }
    const words = paragraph.split(/\s+/);
    let line = "";
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (ctx.measureText(candidate).width <= availableWidth) {
        line = candidate;
        continue;
      }
      if (line) result.push(line);
      if (ctx.measureText(word).width <= availableWidth) {
        line = word;
      } else {
        const chars = Array.from(word);
        line = "";
        while (chars.length) {
          let part = "";
          while (chars.length && ctx.measureText(part + chars[0]).width <= availableWidth) part += chars.shift();
          if (part) result.push(part);
          else result.push(chars.shift());
        }
      }
    }
    if (line) result.push(line);
  }
  return result.length ? result : ["* "];
}

function makePageLines(lines, characterCount) {
  let remaining = characterCount;
  return lines.map(line => {
    const chars = Array.from(line);
    const visible = chars.slice(0, Math.max(remaining, 0)).join("");
    remaining -= chars.length;
    return visible;
  });
}

function drawFrame(ctx, staticLayer, lines, characterCount, pageNumber, pageCount) {
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(staticLayer, 0, 0);
  const visibleLines = makePageLines(lines, characterCount);
  ctx.font = '16px "UndertalePixel"';
  ctx.fillStyle = "#ffffff";
  ctx.textBaseline = "top";
  visibleLines.forEach((line, index) => ctx.fillText(line, textX, textY + index * lineHeight));
  ctx.fillStyle = "#bdbdbd";
  ctx.font = '9px "UndertalePixel"';
  ctx.fillText(`${pageNumber}/${pageCount}`, box.x + box.width - 63, box.y + box.height - 22);
  return ctx.getImageData(0, 0, width, height).data;
}

export async function makeUndertaleTextGif(message) {
  const normalizedMessage = message
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map(line => line.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const measureCanvas = createCanvas(1, 1);
  const measureContext = measureCanvas.getContext("2d");
  measureContext.font = '16px "UndertalePixel"';
  const lines = wrapMessage(measureContext, normalizedMessage);
  const pages = [];
  for (let index = 0; index < lines.length; index += linesPerPage) pages.push(lines.slice(index, index + linesPerPage));

  const baseCanvas = createCanvas(width, height);
  const base = baseCanvas.getContext("2d");
  base.fillStyle = "#000000";
  base.fillRect(0, 0, width, height);
  base.drawImage(sans, 8, 64, 166, 206);
  base.fillStyle = "#000000";
  base.fillRect(box.x, box.y, box.width, box.height);
  base.lineWidth = 6;
  base.strokeStyle = "#ffffff";
  base.strokeRect(box.x + 3, box.y + 3, box.width - 6, box.height - 6);
  const staticLayer = baseCanvas;

  const frameCanvas = createCanvas(width, height);
  const ctx = frameCanvas.getContext("2d");
  const completeFrame = drawFrame(ctx, staticLayer, pages[0], Number.MAX_SAFE_INTEGER, 1, pages.length);
  const palette = quantize(completeFrame, 2, { format: "rgb444" });
  const gif = GIFEncoder();

  pages.forEach((pageLines, pageIndex) => {
    const count = pageLines.reduce((total, line) => total + Array.from(line).length, 0);
    for (let visible = Math.min(revealStep, count); visible < count; visible += revealStep) {
      const pixels = drawFrame(ctx, staticLayer, pageLines, visible, pageIndex + 1, pages.length);
      gif.writeFrame(applyPalette(pixels, palette), width, height, { palette, delay: revealDelay, repeat: 0 });
    }
    const finalPixels = drawFrame(ctx, staticLayer, pageLines, count, pageIndex + 1, pages.length);
    gif.writeFrame(applyPalette(finalPixels, palette), width, height, { palette, delay: 1000, repeat: 0 });
  });

  gif.finish();
  return Buffer.from(gif.bytes());
}
