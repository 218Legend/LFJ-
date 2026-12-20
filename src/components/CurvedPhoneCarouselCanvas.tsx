import React, { useEffect, useRef } from 'react';
import {
  computeRibbonSliceGeometry,
  wrapTrackPosition,
  type CurvedCarouselConfig,
} from '../utils/phonePassThrough';

export interface CarouselCardSpec {
  id: string;
  index: string;
  format: string;
  label: string;
  bg: string;
  accentBg: string;
  ink: string;
  mutedInk: string;
  border: string;
}

export interface CurvedCanvasRenderState {
  offset: number;
  velocity: number;
  cardSpacing: number;
  cardWidth: number;
  cardHeight: number;
  config: CurvedCarouselConfig;
}

interface CurvedPhoneCarouselCanvasProps {
  cards: CarouselCardSpec[];
  renderTriggerRef: React.MutableRefObject<((state: CurvedCanvasRenderState) => void) | null>;
}

const SLICE_COUNT = 72;
const TEXTURE_SCALE = 2;

function traceRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/**
 * Pre-renders a razor-sharp 2x DPR editorial placeholder card texture matching
 * the studio's warm paper/stone/clay/charcoal social wireframe style.
 */
function buildCardTexture(
  card: CarouselCardSpec,
  width: number,
  height: number
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * TEXTURE_SCALE);
  canvas.height = Math.round(height * TEXTURE_SCALE);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.scale(TEXTURE_SCALE, TEXTURE_SCALE);

  const pad = 15;
  const radius = 20;

  // Base rounded card surface
  traceRoundedRect(ctx, 1, 1, width - 2, height - 2, radius);
  ctx.fillStyle = card.bg;
  ctx.fill();
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = card.border;
  ctx.stroke();

  // Subtle top highlight lip
  ctx.save();
  traceRoundedRect(ctx, 1.5, 1.5, width - 3, height - 3, radius - 0.5);
  ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.09)';
  ctx.fillRect(0, 0, width, 1.5);
  ctx.restore();

  // Header strip: avatar circle + two minimal wireframe bars + mono index/format
  const headerY = pad;
  const avatarR = 9.5;
  ctx.beginPath();
  ctx.arc(pad + avatarR, headerY + avatarR, avatarR, 0, Math.PI * 2);
  ctx.fillStyle = card.accentBg;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = card.border;
  ctx.stroke();

  // Wireframe handle bars next to avatar
  ctx.save();
  ctx.fillStyle = card.ink;
  ctx.globalAlpha = 0.34;
  traceRoundedRect(ctx, pad + avatarR * 2 + 8, headerY + 4, 46, 4.5, 2.25);
  ctx.fill();
  ctx.globalAlpha = 0.2;
  traceRoundedRect(ctx, pad + avatarR * 2 + 8, headerY + 11.5, 30, 3.5, 1.75);
  ctx.fill();
  ctx.restore();

  // Top-right monospace index + format
  ctx.save();
  ctx.font = '700 9px "Courier Prime", ui-monospace, monospace';
  ctx.fillStyle = card.mutedInk;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${card.index} · ${card.format}`, width - pad, headerY + avatarR);
  ctx.restore();

  // Blank Editorial Media Placeholder Box
  const mediaTop = headerY + avatarR * 2 + 12;
  const footerReserve = 50;
  const mediaH = Math.max(120, height - mediaTop - footerReserve - pad);
  const mediaW = width - pad * 2;

  ctx.save();
  traceRoundedRect(ctx, pad, mediaTop, mediaW, mediaH, 12);
  ctx.fillStyle = card.accentBg;
  ctx.fill();
  ctx.setLineDash([4, 3]);
  ctx.lineWidth = 1;
  ctx.strokeStyle = card.border;
  ctx.stroke();
  ctx.setLineDash([]);

  // Centered minimal circular aperture mark + "BLANK MEDIA"
  const centerX = width / 2;
  const mediaCenterY = mediaTop + mediaH / 2;
  ctx.beginPath();
  ctx.arc(centerX, mediaCenterY - 9, 13, 0, Math.PI * 2);
  ctx.strokeStyle = card.ink;
  ctx.globalAlpha = 0.34;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.font = '700 8.5px "Courier Prime", ui-monospace, monospace';
  ctx.fillStyle = card.ink;
  ctx.globalAlpha = 0.62;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('BLANK MEDIA', centerX, mediaCenterY + 11);
  ctx.restore();

  // Footer caption & minimal action wireframe bars
  const footerTop = mediaTop + mediaH + 14;
  ctx.save();
  ctx.font = '500 12px "Inter", system-ui, sans-serif';
  ctx.fillStyle = card.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(card.label, pad, footerTop);

  // Two subtle action dots on the right
  ctx.fillStyle = card.ink;
  ctx.globalAlpha = 0.3;
  ctx.beginPath();
  ctx.arc(width - pad - 13, footerTop + 6, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.18;
  ctx.beginPath();
  ctx.arc(width - pad - 3.5, footerTop + 6, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Bottom progress/caption wireframe bars
  const barY = footerTop + 21;
  ctx.globalAlpha = 0.24;
  traceRoundedRect(ctx, pad, barY, mediaW - 40, 4.5, 2.25);
  ctx.fill();
  ctx.globalAlpha = 0.14;
  traceRoundedRect(ctx, width - pad - 32, barY, 32, 4.5, 2.25);
  ctx.fill();
  ctx.restore();

  return canvas;
}

export const CurvedPhoneCarouselCanvas: React.FC<CurvedPhoneCarouselCanvasProps> = ({
  cards,
  renderTriggerRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const texturesRef = useRef<{
    width: number;
    height: number;
    list: HTMLCanvasElement[];
  } | null>(null);

  useEffect(() => {
    const lastStateRef = { current: null as CurvedCanvasRenderState | null };

    const drawFrame = (state: CurvedCanvasRenderState) => {
      lastStateRef.current = state;
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Use layout clientWidth/clientHeight so ancestor FLIP scale transforms during open morph
      // never cause a blurry low-resolution canvas snapshot on first paint
      const cssW = canvas.clientWidth;
      const cssH = canvas.clientHeight;
      if (cssW <= 0 || cssH <= 0) return;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Rebuild pre-rendered crisp card textures only when card dimensions change
      if (
        !texturesRef.current ||
        texturesRef.current.width !== state.cardWidth ||
        texturesRef.current.height !== state.cardHeight
      ) {
        texturesRef.current = {
          width: state.cardWidth,
          height: state.cardHeight,
          list: cards.map((card) =>
            buildCardTexture(card, state.cardWidth, state.cardHeight)
          ),
        };
      }

      const textures = texturesRef.current.list;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      const stageCenterX = cssW / 2;
      const stageCenterY = cssH / 2;
      const trackWidth = cards.length * state.cardSpacing;
      const halfCardW = state.cardWidth / 2;

      // Sort visible cards back-to-front by distance from convex apex (painter's order)
      const sortedIndices = cards
        .map((_, idx) => {
          const centerTrackX = wrapTrackPosition(
            idx * state.cardSpacing + state.offset,
            trackWidth
          );
          return { idx, centerTrackX, absDist: Math.abs(centerTrackX) };
        })
        .filter((item) => item.absDist < state.config.arcRadius * 1.38)
        .sort((a, b) => b.absDist - a.absDist);

      for (const item of sortedIndices) {
        const tex = textures[item.idx];
        if (!tex) continue;

        const srcSliceW = tex.width / SLICE_COUNT;
        const cardSliceTrackStep = state.cardWidth / SLICE_COUNT;

        // Evaluate continuous 3D convex cylinder + hourglass/almond warp + bezel squeeze per slice
        for (let s = 0; s < SLICE_COUNT; s++) {
          const leftTrackX = item.centerTrackX - halfCardW + s * cardSliceTrackStep;
          const rightTrackX = leftTrackX + cardSliceTrackStep;
          const midTrackX = (leftTrackX + rightTrackX) * 0.5;

          const leftGeom = computeRibbonSliceGeometry(leftTrackX, state.config, state.velocity);
          const rightGeom = computeRibbonSliceGeometry(rightTrackX, state.config, state.velocity);
          const midGeom = computeRibbonSliceGeometry(midTrackX, state.config, state.velocity);

          if (midGeom.opacity <= 0.01) continue;

          const dxLeft = stageCenterX + leftGeom.screenX;
          const dxRight = stageCenterX + rightGeom.screenX;
          const drawW = dxRight - dxLeft;
          if (drawW <= 0.25) continue;

          const drawH = state.cardHeight * midGeom.heightScale;
          const drawY = stageCenterY - drawH / 2;

          // Slight sub-pixel overlap (+0.75px) prevents hairline seams between curved slices
          const overlapW = drawW + 0.75;

          ctx.globalAlpha = midGeom.opacity;
          ctx.drawImage(
            tex,
            s * srcSliceW,
            0,
            srcSliceW,
            tex.height,
            dxLeft,
            drawY,
            overlapW,
            drawH
          );

          // Subtle 3D cylindrical depth shading respecting the card's rounded corner silhouette
          if (midGeom.shadeAlpha > 0.015) {
            const sliceCenterX = ((s + 0.5) / SLICE_COUNT) * state.cardWidth;
            const cornerR = 20;
            const edgeDist = Math.min(sliceCenterX, state.cardWidth - sliceCenterX);
            let cornerInsetPx = 0;
            if (edgeDist < cornerR) {
              const t = 1 - edgeDist / cornerR;
              cornerInsetPx = cornerR * (1 - Math.sqrt(Math.max(0, 1 - t * t))) * midGeom.heightScale;
            }
            const shadeH = Math.max(0, drawH - cornerInsetPx * 2);
            if (shadeH > 1) {
              ctx.fillStyle = `rgba(18, 18, 16, ${midGeom.shadeAlpha.toFixed(3)})`;
              ctx.fillRect(dxLeft, drawY + cornerInsetPx, overlapW, shadeH);
            }
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    renderTriggerRef.current = drawFrame;

    const canvasEl = canvasRef.current;
    let observer: ResizeObserver | null = null;
    if (canvasEl && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        if (lastStateRef.current) {
          drawFrame(lastStateRef.current);
        }
      });
      observer.observe(canvasEl);
    }

    return () => {
      observer?.disconnect();
      renderTriggerRef.current = null;
    };
  }, [cards, renderTriggerRef]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="curved-carousel-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  );
};
