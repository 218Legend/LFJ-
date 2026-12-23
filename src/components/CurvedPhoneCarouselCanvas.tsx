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
  /** Real reel (mp4 in /public). Plays when this card is in the phone. */
  video?: string;
  /** Still frame shown while the card is off-centre or loading. */
  poster?: string;
  /** View count, e.g. "10.9K" (shown in the side-card label) */
  views?: string;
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
/** Draws media (image or current video frame) into a box, cropped like object-fit: cover. */
function drawCover(
  ctx: CanvasRenderingContext2D,
  media: CanvasImageSource,
  mw: number,
  mh: number,
  x: number,
  y: number,
  w: number,
  h: number
) {
  if (!mw || !mh) return;
  const scale = Math.max(w / mw, h / mh);
  const sw = w / scale;
  const sh = h / scale;
  ctx.drawImage(media, (mw - sw) / 2, (mh - sh) / 2, sw, sh, x, y, w, h);
}

function mediaSize(media: CanvasImageSource): [number, number] {
  if (media instanceof HTMLVideoElement) return [media.videoWidth, media.videoHeight];
  if (media instanceof HTMLImageElement) return [media.naturalWidth, media.naturalHeight];
  return [0, 0];
}

/* ---------- Helpers ---------- */

function fitText(ctx: CanvasRenderingContext2D, text: string, maxW: number): string {
  if (ctx.measureText(text).width <= maxW) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(t + '…').width > maxW) t = t.slice(0, -1);
  return t + '…';
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/* ---------- Media card textures ---------- */

const MEDIA_RADIUS = 30;

/** The reel itself, full-bleed (no text, no icons). */
function buildMediaCardTexture(
  _card: CarouselCardSpec,
  width: number,
  height: number,
  media: CanvasImageSource,
  target?: HTMLCanvasElement
): HTMLCanvasElement {
  const canvas = target ?? document.createElement('canvas');
  const tw = Math.round(width * TEXTURE_SCALE);
  const th = Math.round(height * TEXTURE_SCALE);
  if (canvas.width !== tw || canvas.height !== th) {
    canvas.width = tw;
    canvas.height = th;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  ctx.setTransform(TEXTURE_SCALE, 0, 0, TEXTURE_SCALE, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  traceRoundedRect(ctx, 0, 0, width, height, MEDIA_RADIUS);
  ctx.clip();
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, width, height);
  const [mw, mh] = mediaSize(media);
  drawCover(ctx, media, mw, mh, 0, 0, width, height);
  ctx.restore();
  return canvas;
}

/**
 * Label layer for cards outside the phone: soft bottom shade + "Client · views".
 * Kept separate so it can fade out as the card enters the phone.
 */
function buildLabelTexture(card: CarouselCardSpec, width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * TEXTURE_SCALE);
  canvas.height = Math.round(height * TEXTURE_SCALE);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  ctx.setTransform(TEXTURE_SCALE, 0, 0, TEXTURE_SCALE, 0, 0);
  ctx.save();
  traceRoundedRect(ctx, 0, 0, width, height, MEDIA_RADIUS);
  ctx.clip();
  const g = ctx.createLinearGradient(0, height * 0.6, 0, height);
  g.addColorStop(0, 'rgba(10,8,6,0)');
  g.addColorStop(1, 'rgba(10,8,6,0.75)');
  ctx.fillStyle = g;
  ctx.fillRect(0, height * 0.6, width, height * 0.4);
  ctx.restore();
  ctx.save();
  ctx.font = '600 12px "Space Grotesk", system-ui, sans-serif';
  ctx.fillStyle = '#f6f1e8';
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 4;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'bottom';
  ctx.fillText(fitText(ctx, card.label, width - 30), 15, height - 18);
  ctx.restore();
  return canvas;
}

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
    labels: (HTMLCanvasElement | null)[];
  } | null>(null);

  useEffect(() => {
    const lastStateRef = { current: null as CurvedCanvasRenderState | null };

    // ---- Real reels: posters (images) + videos, created once ----
    const posters: (HTMLImageElement | null)[] = cards.map((card) => {
      if (!card.poster) return null;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        texturesRef.current = null; // rebuild with the poster
        if (lastStateRef.current) drawFrame(lastStateRef.current);
      };
      return img;
    });
    const videos: (HTMLVideoElement | null)[] = cards.map((card) => {
      if (!card.video) return null;
      const v = document.createElement('video');
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute('muted', '');
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.loop = true;
      v.preload = 'none';
      v.src = card.video;
      return v;
    });
    // Posters and reels wait until the visitor scrolls near the carousel, so they never
    // compete with the hero video for bandwidth. Off screen, the reel is paused.
    let isNear = false;
    let postersRequested = false;
    const loadPosters = () => {
      if (postersRequested) return;
      postersRequested = true;
      posters.forEach((img, i) => {
        if (img && cards[i].poster) img.src = cards[i].poster as string;
      });
    };
    const playActive = () => {
      const v = activeVideoIdx >= 0 ? videos[activeVideoIdx] : null;
      if (!v || !isNear) return;
      if (v.preload !== 'auto') v.preload = 'auto';
      v.play().catch(() => {});
    };
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        isNear = entry.isIntersecting;
        if (isNear) {
          loadPosters();
          playActive();
        } else if (activeVideoIdx >= 0) videos[activeVideoIdx]?.pause();
      },
      { rootMargin: '150px 0px' }
    );
    if (canvasRef.current) nearObserver.observe(canvasRef.current);
    const posterTimer = window.setTimeout(loadPosters, 4000);
    // Once the hero video and the pictures are in, fetch the first reel ahead of time.
    const warmUp = () => {
      loadPosters();
      const v = videos[Math.max(activeVideoIdx, 0)];
      if (v && v.preload !== 'auto') v.preload = 'auto';
    };
    window.addEventListener('lfj:pictures-ready', warmUp);

    let activeVideoIdx = -1;
    let videoRaf = 0;
    let lastVideoPaint = 0;

    const setActiveVideo = (idx: number) => {
      if (idx === activeVideoIdx) return;
      if (activeVideoIdx >= 0) videos[activeVideoIdx]?.pause();
      activeVideoIdx = videos[idx] ? idx : -1;
      playActive();
    };

    // While the centred reel plays, repaint its card ~30 times a second.
    const pumpVideo = (now: number) => {
      videoRaf = window.requestAnimationFrame(pumpVideo);
      const v = activeVideoIdx >= 0 ? videos[activeVideoIdx] : null;
      const st = lastStateRef.current;
      if (!v || !st || v.paused || v.readyState < 2 || !texturesRef.current) return;
      if (now - lastVideoPaint < 33) return;
      lastVideoPaint = now;
      const list = texturesRef.current.list;
      list[activeVideoIdx] = buildMediaCardTexture(
        cards[activeVideoIdx],
        st.cardWidth,
        st.cardHeight,
        v,
        list[activeVideoIdx]
      );
      drawFrame(st, true);
    };
    if (videos.some(Boolean)) videoRaf = window.requestAnimationFrame(pumpVideo);

    function drawFrame(state: CurvedCanvasRenderState, fromVideo = false) {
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
          list: cards.map((card, i) => {
            const poster = posters[i];
            return poster && poster.complete && poster.naturalWidth > 0
              ? buildMediaCardTexture(card, state.cardWidth, state.cardHeight, poster)
              : buildCardTexture(card, state.cardWidth, state.cardHeight);
          }),
          labels: cards.map((card, i) => {
            const poster = posters[i];
            return poster && poster.complete && poster.naturalWidth > 0
              ? buildLabelTexture(card, state.cardWidth, state.cardHeight)
              : null;
          }),
        };
      }

      const textures = texturesRef.current.list;
      const labelTextures = texturesRef.current.labels;
      // How far "inside the phone" a card is: 1 = centred in the phone, 0 = outside.
      const inPhoneOf = (absDist: number) =>
        smooth(clamp01(1 - absDist / (state.cardSpacing * 0.42)));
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

      if (!fromVideo && sortedIndices.length) {
        const front = sortedIndices[sortedIndices.length - 1];
        setActiveVideo(front.absDist < state.cardSpacing * 0.5 ? front.idx : -1);
      }

      for (const item of sortedIndices) {
        const tex = textures[item.idx];
        if (!tex) continue;
        const isMedia = Boolean(cards[item.idx].poster || cards[item.idx].video);
        const labelTex = labelTextures[item.idx];
        const labelAlpha = 1 - inPhoneOf(item.absDist);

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

          // Slight sub-pixel overlap (+0.75px) prevents hairline seams between curved slices.
          // Slices are drawn fully opaque (overlapping semi-transparent slices caused
          // visible vertical stripes); fading + depth shading is applied afterwards
          // as one pixel-snapped, non-overlapping dark layer.
          const overlapW = drawW + 0.75;

          ctx.globalAlpha = 1;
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

          // Side-card label ("Client · views"), fading out as the card enters the phone.
          // Pixel-snapped and non-overlapping, so the semi-transparent layer has no stripes.
          if (labelTex && labelAlpha > 0.01) {
            const lx0 = Math.round(dxLeft * dpr) / dpr;
            const lx1 = Math.round(dxRight * dpr) / dpr;
            if (lx1 > lx0) {
              ctx.globalAlpha = labelAlpha;
              ctx.drawImage(labelTex, s * srcSliceW, 0, srcSliceW, labelTex.height, lx0, drawY, lx1 - lx0, drawH);
              ctx.globalAlpha = 1;
            }
          }

          // Fade (off-centre cards) + cylindrical depth shading, as one dark overlay.
          const overlayA = 1 - midGeom.opacity * (1 - Math.max(0, midGeom.shadeAlpha));
          if (overlayA > 0.01) {
            const sliceCenterX = ((s + 0.5) / SLICE_COUNT) * state.cardWidth;
            const cornerR = isMedia ? MEDIA_RADIUS : 20;
            const edgeDist = Math.min(sliceCenterX, state.cardWidth - sliceCenterX);
            let cornerInsetPx = 0;
            if (edgeDist < cornerR) {
              const t = 1 - edgeDist / cornerR;
              cornerInsetPx = cornerR * (1 - Math.sqrt(Math.max(0, 1 - t * t))) * midGeom.heightScale;
            }
            const shadeH = Math.max(0, drawH - cornerInsetPx * 2);
            if (shadeH > 1) {
              const x0 = Math.round(dxLeft * dpr) / dpr;
              const x1 = Math.round(dxRight * dpr) / dpr;
              if (x1 > x0) {
                ctx.fillStyle = `rgba(17, 14, 11, ${Math.min(1, overlayA).toFixed(3)})`;
                ctx.fillRect(x0, drawY + cornerInsetPx, x1 - x0, shadeH);
              }
            }
          }
        }
      }

      ctx.globalAlpha = 1;
    }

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
      window.cancelAnimationFrame(videoRaf);
      window.clearTimeout(posterTimer);
      nearObserver.disconnect();
      window.removeEventListener('lfj:pictures-ready', warmUp);
      videos.forEach((v) => {
        if (!v) return;
        v.pause();
        v.removeAttribute('src');
        v.load();
      });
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
