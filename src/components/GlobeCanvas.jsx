import React, { useEffect, useRef } from 'react';
import createGlobe from 'cobe';

// Exact unit-sphere mapping matching cobe's internal `U([lat, lng])` convention
function latLngToUnitVec(lat, lng) {
  const r = (lat * Math.PI) / 180;
  const a = (lng * Math.PI) / 180 - Math.PI;
  const o = Math.cos(r);
  return [-o * Math.cos(a), Math.sin(r), o * Math.sin(a)];
}

function unitVecToLatLng([x, y, z]) {
  const lat = (Math.asin(Math.max(-1, Math.min(1, y))) * 180) / Math.PI;
  const a = Math.atan2(z, -x);
  let lng = ((a + Math.PI) * 180) / Math.PI;
  if (lng > 180) lng -= 360;
  if (lng < -180) lng += 360;
  return [lat, lng];
}

function rotatePoint([px, py, pz], phi, theta) {
  const c = Math.cos(theta);
  const d = Math.sin(theta);
  const e = Math.cos(phi);
  const f = Math.sin(phi);
  return [
    e * px + f * pz,
    f * d * px + c * py - e * d * pz,
    -f * c * px + d * py + e * c * pz,
  ];
}

function locationToAngles(lat, lng) {
  return [
    1.5 * Math.PI - (lng * Math.PI) / 180,
    (lat * Math.PI) / 180,
  ];
}

function getPairForMarket(market, hubs) {
  if (market.name === 'United Arab Emirates') {
    return { origin: hubs.dubai, target: hubs.india, isInterHub: true };
  }
  if (market.name === 'India') {
    return { origin: hubs.india, target: hubs.dubai, isInterHub: true };
  }
  return {
    origin: hubs[market.hub],
    target: { name: market.name, lat: market.lat, lng: market.lng },
    isInterHub: false,
  };
}

function getMidpointAngles(origin, target) {
  const u1 = latLngToUnitVec(origin.lat, origin.lng);
  const u2 = latLngToUnitVec(target.lat, target.lng);
  const sx = u1[0] + u2[0];
  const sy = u1[1] + u2[1];
  const sz = u1[2] + u2[2];
  const len = Math.hypot(sx, sy, sz) || 1;
  const [midLat, midLng] = unitVecToLatLng([sx / len, sy / len, sz / len]);
  return locationToAngles(midLat, midLng);
}

function shortestAngleDiff(from, to) {
  const twoPi = Math.PI * 2;
  const diff = (((to - from) % twoPi) + twoPi) % twoPi;
  return diff > Math.PI ? diff - twoPi : diff;
}

export default function GlobeCanvas({ activeMarketObj, allMarkets, hubs, isVisible }) {
  const webglCanvasRef = useRef(null);
  const overlayCanvasRef = useRef(null);
  const isVisibleRef = useRef(isVisible);

  const initialPair = getPairForMarket(activeMarketObj, hubs);
  const initialAngles = getMidpointAngles(initialPair.origin, initialPair.target);

  const animStateRef = useRef({
    currentPhi: initialAngles[0],
    currentTheta: initialAngles[1],
    startPhi: initialAngles[0],
    startTheta: initialAngles[1],
    targetPhi: initialAngles[0],
    targetTheta: initialAngles[1],
    startTime: performance.now(),
    duration: 700,
    selectedMarketObj: activeMarketObj,
  });

  // Animate camera smoothly whenever activeMarketObj changes
  useEffect(() => {
    const st = animStateRef.current;
    if (st.selectedMarketObj?.name === activeMarketObj.name) return;
    const pair = getPairForMarket(activeMarketObj, hubs);
    const [nextPhi, nextTheta] = getMidpointAngles(pair.origin, pair.target);
    st.startPhi = st.currentPhi;
    st.startTheta = st.currentTheta;
    st.targetPhi = st.currentPhi + shortestAngleDiff(st.currentPhi, nextPhi);
    st.targetTheta = nextTheta;
    st.startTime = performance.now();
    st.duration = 700;
    st.selectedMarketObj = activeMarketObj;
  }, [activeMarketObj, hubs]);

  useEffect(() => {
    isVisibleRef.current = isVisible;
  }, [isVisible]);

  useEffect(() => {
    const webglCanvas = webglCanvasRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    if (!webglCanvas || !overlayCanvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let size = webglCanvas.parentElement?.clientWidth || 440;
    let needsResize = false;
    let rafId = 0;

    const syncSizes = () => {
      const nextSize = webglCanvas.parentElement?.clientWidth || 440;
      if (nextSize !== size) {
        size = nextSize;
        needsResize = true;
      }
      overlayCanvas.width = Math.round(size * dpr);
      overlayCanvas.height = Math.round(size * dpr);
    };
    overlayCanvas.width = Math.round(size * dpr);
    overlayCanvas.height = Math.round(size * dpr);
    window.addEventListener('resize', syncSizes, { passive: true });

    const globe = createGlobe(webglCanvas, {
      devicePixelRatio: dpr,
      width: size,
      height: size,
      phi: animStateRef.current.currentPhi,
      theta: animStateRef.current.currentTheta,
      dark: 1,
      diffuse: 1.25,
      mapSamples: 16000,
      mapBrightness: 6.2,
      mapBaseBrightness: 0.08,
      baseColor: [11 / 255, 31 / 255, 58 / 255],
      markerColor: [200 / 255, 162 / 255, 77 / 255],
      glowColor: [22 / 255, 55 / 255, 98 / 255],
      markers: [],
      arcs: [],
    });

    const ctx = overlayCanvas.getContext('2d');

    const drawOverlay = (now) => {
      const st = animStateRef.current;
      const elapsed = now - st.startTime;
      const tRaw = Math.min(1, Math.max(0, elapsed / st.duration));
      const ease = 1 - Math.pow(1 - tRaw, 3);

      st.currentPhi = st.startPhi + (st.targetPhi - st.startPhi) * ease;
      st.currentTheta = st.startTheta + (st.targetTheta - st.startTheta) * ease;

      const phi = st.currentPhi;
      const theta = st.currentTheta;

      if (needsResize) {
        needsResize = false;
        globe.update({ phi, theta, width: size, height: size });
      } else {
        globe.update({ phi, theta });
      }

      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const R = size * 0.4;

      const activeMkt = st.selectedMarketObj;
      const pair = getPairForMarket(activeMkt, hubs);

      // 1. Subtle low-opacity dots for inactive markets
      allMarkets.forEach((mkt) => {
        if (mkt.name === activeMkt.name) return;
        if (
          (mkt.name === 'India' && pair.target.name === 'India HQ') ||
          (mkt.name === 'United Arab Emirates' && pair.target.name === 'Dubai Hub')
        ) {
          return;
        }
        const u = latLngToUnitVec(mkt.lat, mkt.lng);
        const [rx, ry, rz] = rotatePoint(u, phi, theta);
        if (rz <= 0.02) return;

        const sx = cx + rx * R;
        const sy = cy - ry * R;
        const depthAlpha = Math.min(1, rz * 1.4) * 0.25;

        ctx.beginPath();
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 162, 77, ${depthAlpha.toFixed(3)})`;
        ctx.fill();
      });

      // 2. Active curved great-circle arc
      const uOrigin = latLngToUnitVec(pair.origin.lat, pair.origin.lng);
      const uTarget = latLngToUnitVec(pair.target.lat, pair.target.lng);
      const dotProduct = Math.max(-1, Math.min(1, uOrigin[0] * uTarget[0] + uOrigin[1] * uTarget[1] + uOrigin[2] * uTarget[2]));
      const angularDist = Math.acos(dotProduct);
      const arcLift = Math.min(0.26, Math.max(0.06, angularDist * 0.2));

      const STEPS = 64;
      const arcScreenPts = [];
      for (let i = 0; i <= STEPS; i++) {
        const s = i / STEPS;
        let vx = uOrigin[0] * (1 - s) + uTarget[0] * s;
        let vy = uOrigin[1] * (1 - s) + uTarget[1] * s;
        let vz = uOrigin[2] * (1 - s) + uTarget[2] * s;
        const vLen = Math.hypot(vx, vy, vz) || 1;
        const elev = 1 + arcLift * Math.sin(Math.PI * s);
        vx = (vx / vLen) * elev;
        vy = (vy / vLen) * elev;
        vz = (vz / vLen) * elev;

        const [rx, ry, rz] = rotatePoint([vx, vy, vz], phi, theta);
        arcScreenPts.push({ x: cx + rx * R, y: cy - ry * R, z: rz, t: s });
      }

      const oRot = rotatePoint(uOrigin, phi, theta);
      const tRot = rotatePoint(uTarget, phi, theta);
      const oScreen = { x: cx + oRot[0] * R, y: cy - oRot[1] * R, z: oRot[2] };
      const tScreen = { x: cx + tRot[0] * R, y: cy - tRot[1] * R, z: tRot[2] };

      if (arcScreenPts.length > 1) {
        const grad = ctx.createLinearGradient(oScreen.x, oScreen.y, tScreen.x, tScreen.y);
        grad.addColorStop(0, '#C8A24D');
        grad.addColorStop(0.55, '#F5D78E');
        grad.addColorStop(1, '#C8A24D');

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = 'rgba(200, 162, 77, 0.75)';
        ctx.shadowBlur = 10;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;

        ctx.beginPath();
        let drawing = false;
        for (let i = 0; i < arcScreenPts.length; i++) {
          const pt = arcScreenPts[i];
          if (pt.z > -0.05) {
            if (!drawing) {
              ctx.moveTo(pt.x, pt.y);
              drawing = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            drawing = false;
          }
        }
        ctx.stroke();
        ctx.restore();

        const pulseProgress = (now % 2200) / 2200;
        const exactIdx = pulseProgress * STEPS;
        const i0 = Math.floor(exactIdx);
        const i1 = Math.min(STEPS, i0 + 1);
        const frac = exactIdx - i0;
        const p0 = arcScreenPts[i0];
        const p1 = arcScreenPts[i1];
        const px = p0.x + (p1.x - p0.x) * frac;
        const py = p0.y + (p1.y - p0.y) * frac;
        const pz = p0.z + (p1.z - p0.z) * frac;

        if (pz > 0) {
          ctx.save();
          const glow = ctx.createRadialGradient(px, py, 0, px, py, 10);
          glow.addColorStop(0, 'rgba(255, 245, 214, 1)');
          glow.addColorStop(0.4, 'rgba(245, 215, 142, 0.85)');
          glow.addColorStop(1, 'rgba(200, 162, 77, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(px, py, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 3. Origin Hub Anchor Dot
      if (oScreen.z > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(oScreen.x, oScreen.y, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(200, 162, 77, 0.25)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(oScreen.x, oScreen.y, 4.8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#C8A24D';
        ctx.stroke();
        ctx.restore();
      }

      // 4. Target Beacon
      if (tScreen.z > 0) {
        const pulsePhase = (now % 1800) / 1800;
        const ringRadius = 6 + pulsePhase * 12;
        const ringAlpha = (1 - pulsePhase) * 0.7;

        ctx.save();
        ctx.beginPath();
        ctx.arc(tScreen.x, tScreen.y, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 215, 142, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.shadowColor = 'rgba(200, 162, 77, 0.9)';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(tScreen.x, tScreen.y, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = pair.isInterHub ? '#FFFFFF' : '#F5D78E';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#C8A24D';
        ctx.stroke();
        ctx.restore();
      }

      // 5. Crisp Pill Labels
      const drawLabel = (text, x, y, isGoldPrimary) => {
        ctx.save();
        ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
        const metrics = ctx.measureText(text);
        const padX = 8;
        const boxW = metrics.width + padX * 2;
        const boxH = 22;
        let lx = x + 10;
        let ly = y - boxH / 2;

        if (lx + boxW > size - 8) lx = x - boxW - 10;
        if (ly < 8) ly = 8;
        if (ly + boxH > size - 8) ly = size - boxH - 8;

        ctx.fillStyle = isGoldPrimary ? '#0B1F3A' : 'rgba(8, 22, 43, 0.92)';
        ctx.strokeStyle = isGoldPrimary ? '#C8A24D' : 'rgba(200, 162, 77, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(lx, ly, boxW, boxH, 6);
        } else {
          ctx.rect(lx, ly, boxW, boxH);
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isGoldPrimary ? '#F5D78E' : '#FFFFFF';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        ctx.fillText(text, lx + padX, ly + boxH / 2 + 0.5);
        ctx.restore();
      };

      if (oScreen.z > 0) {
        drawLabel(
          pair.origin.short,
          oScreen.x,
          oScreen.y + (Math.abs(oScreen.y - tScreen.y) < 20 ? 14 : 0),
          activeMkt.isHubSelf
        );
      }

      if (tScreen.z > 0) {
        const targetLabel = pair.isInterHub ? pair.target.short : activeMkt.name;
        drawLabel(
          targetLabel,
          tScreen.x,
          tScreen.y - (Math.abs(oScreen.y - tScreen.y) < 20 ? 14 : 0),
          !activeMkt.isHubSelf
        );
      }
    };

    const startLoop = () => {
      if (rafId || document.hidden || !isVisibleRef.current) return;
      const loop = (now) => {
        if (document.hidden || !isVisibleRef.current) {
          rafId = 0;
          return;
        }
        drawOverlay(now);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    // Draw initial frame immediately and subscribe to visibility/intersection triggers
    drawOverlay(performance.now());
    startLoop();

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // Expose resume hook on element via custom event
    const resumeHandler = () => startLoop();
    webglCanvas.addEventListener('globe:resume', resumeHandler);

    return () => {
      stopLoop();
      document.removeEventListener('visibilitychange', handleVisibility);
      webglCanvas.removeEventListener('globe:resume', resumeHandler);
      window.removeEventListener('resize', syncSizes);
      globe.destroy();
    };
  }, [allMarkets, hubs]);

  // Resume RAF loop whenever parent notifies globe scrolled back into viewport
  useEffect(() => {
    if (isVisible && webglCanvasRef.current) {
      webglCanvasRef.current.dispatchEvent(new CustomEvent('globe:resume'));
    }
  }, [isVisible, activeMarketObj]);

  return (
    <>
      <canvas
        ref={webglCanvasRef}
        aria-label="3D Globe displaying Zivaro Global Research hubs in Dubai, UAE and India connected across 30+ GCC, Middle East, APAC, MEA, Europe, Noram, and Latam markets"
        className="w-full h-full pointer-events-none cursor-default block"
        style={{ width: '100%', height: '100%', maxWidth: '440px', maxHeight: '440px' }}
      />
      <canvas
        ref={overlayCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none cursor-default"
      />
    </>
  );
}
