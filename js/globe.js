// ==========================================
// BELLAJ GLOBAL AGENCY - HERO GLOBE
// The logo's gold-on-blue globe, alive: routes fly from Nairobi
// to the places listed in BELLAJ.countries. Pauses when off screen.
// ==========================================
{
  const canvas = document.getElementById("globe");
  const ready = canvas && window.d3 && window.topojson && window.LAND110 && window.BELLAJ;

  if (ready) {
    const ctx = canvas.getContext("2d");
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const NBO = [36.82, -1.29];
    const land = topojson.feature(LAND110, LAND110.objects.land);
    const graticule = d3.geoGraticule10();
    const routes = BELLAJ.countries.map((c, i) => ({
      name: c.city,
      to: c.coords,
      interp: d3.geoInterpolate(NBO, c.coords),
      lift: 0.1 + 0.16 * (d3.geoDistance(NBO, c.coords) / Math.PI),
      offset: i / BELLAJ.countries.length,
    }));

    const projection = d3.geoOrthographic().clipAngle(90).precision(0.4);
    const path = d3.geoPath(projection, ctx);
    let W = 0, H = 0, R = 0, cx = 0, cy = 0, dpr = 1;
    let lon = -58;
    const tilt = -16;
    let last = performance.now();
    let running = false;
    let rafId = 0;

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.round(box.width * dpr);
      H = Math.round(box.height * dpr);
      canvas.width = W;
      canvas.height = H;
      R = Math.min(W, H) / 2 / 1.2;
      cx = W / 2;
      cy = H / 2;
      projection.translate([cx, cy]).scale(R);
      if (!running) draw(performance.now());
    };

    // Project a point with optional height above the surface.
    // Returns [x, y, visible].
    const lifted = (p, k) => {
      const r = d3.geoRotation(projection.rotate())(p);
      const lam = (r[0] * Math.PI) / 180;
      const phi = (r[1] * Math.PI) / 180;
      const x = Math.cos(phi) * Math.sin(lam);
      const y = Math.sin(phi);
      const z = Math.cos(phi) * Math.cos(lam);
      const vis = z > 0 || Math.hypot(x, y) * k > 1.01;
      return [cx + R * k * x, cy - R * k * y, vis];
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, W, H);
      projection.rotate([lon, tilt]);

      // atmosphere glow
      const glow = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.18);
      glow.addColorStop(0, "rgba(120,170,255,0.45)");
      glow.addColorStop(1, "rgba(120,170,255,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // ocean sphere
      const sea = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.05, cx, cy, R);
      sea.addColorStop(0, "#3a78ff");
      sea.addColorStop(0.45, "#1645c9");
      sea.addColorStop(1, "#06196a");
      ctx.fillStyle = sea;
      ctx.beginPath();
      path({ type: "Sphere" });
      ctx.fill();

      // grid lines
      ctx.beginPath();
      path(graticule);
      ctx.strokeStyle = "rgba(190,215,255,0.16)";
      ctx.lineWidth = 0.8 * dpr;
      ctx.stroke();

      // gold land
      const gold = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      gold.addColorStop(0, "#ffe08a");
      gold.addColorStop(0.5, "#eab02c");
      gold.addColorStop(1, "#b97c0c");
      ctx.beginPath();
      path(land);
      ctx.fillStyle = gold;
      ctx.fill();
      ctx.strokeStyle = "rgba(255,240,190,0.55)";
      ctx.lineWidth = 0.6 * dpr;
      ctx.stroke();

      // shading on the night side
      const shade = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.2, cx, cy, R * 1.02);
      shade.addColorStop(0, "rgba(255,255,255,0.10)");
      shade.addColorStop(0.6, "rgba(0,0,0,0)");
      shade.addColorStop(1, "rgba(3,12,60,0.5)");
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // flare, like the light on the logo
      const fx = cx - R * 0.28, fy = cy - R * 0.42;
      const flare = ctx.createRadialGradient(fx, fy, 0, fx, fy, R * 0.32);
      flare.addColorStop(0, "rgba(255,255,255,0.75)");
      flare.addColorStop(0.15, "rgba(200,225,255,0.35)");
      flare.addColorStop(1, "rgba(200,225,255,0)");
      ctx.fillStyle = flare;
      ctx.beginPath();
      ctx.arc(fx, fy, R * 0.32, 0, Math.PI * 2);
      ctx.fill();

      // flight routes
      const t = now / 1000;
      routes.forEach((r) => {
        const steps = 64;
        let prev = null;
        ctx.lineCap = "round";
        for (let i = 0; i <= steps; i++) {
          const f = i / steps;
          const k = 1 + r.lift * Math.sin(Math.PI * f);
          const pt = lifted(r.interp(f), k);
          if (prev && prev[2] && pt[2]) {
            ctx.beginPath();
            ctx.moveTo(prev[0], prev[1]);
            ctx.lineTo(pt[0], pt[1]);
            ctx.strokeStyle = `rgba(255,236,170,${0.25 + 0.45 * f})`;
            ctx.lineWidth = 1.6 * dpr;
            ctx.stroke();
          }
          prev = pt;
        }

        // travelling light
        const f = (t * 0.16 + r.offset) % 1;
        const k = 1 + r.lift * Math.sin(Math.PI * f);
        const p = lifted(r.interp(f), k);
        if (p[2]) {
          const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 9 * dpr);
          g.addColorStop(0, "rgba(255,255,255,1)");
          g.addColorStop(0.35, "rgba(255,214,110,0.9)");
          g.addColorStop(1, "rgba(255,214,110,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p[0], p[1], 9 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }

        // destination marker + name
        const d = lifted(r.to, 1);
        const facing = d3.geoDistance(r.to, [-lon, -tilt]) < Math.PI / 2 - 0.12;
        if (facing) {
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(d[0], d[1], 3.2 * dpr, 0, Math.PI * 2);
          ctx.fill();
          if (r.name) label(r.name, d[0], d[1], "#ffffff", LABEL_POS[r.name]);
        }
      });

      // Nairobi, with a pulse
      const n = lifted(NBO, 1);
      if (d3.geoDistance(NBO, [-lon, -tilt]) < Math.PI / 2 - 0.05) {
        const pulse = (t % 2) / 2;
        ctx.strokeStyle = `rgba(62,224,143,${1 - pulse})`;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.arc(n[0], n[1], (4 + pulse * 16) * dpr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#3ee08f";
        ctx.beginPath();
        ctx.arc(n[0], n[1], 4.5 * dpr, 0, Math.PI * 2);
        ctx.fill();
        label("Nairobi", n[0], n[1], "#c9ffe2", "right-down");
      }
    };

    // Where each name sits next to its dot, so close cities never overlap
    const LABEL_POS = { London: "left", Toronto: "left", Washington: "left-down", Berlin: "right", Dubai: "right", Sydney: "right" };
    const label = (text, x, y, color, pos = "right") => {
      ctx.font = `700 ${Math.round(12.5 * dpr)}px Manrope, system-ui, sans-serif`;
      const w = ctx.measureText(text).width;
      const h = 20 * dpr;
      const px = pos.startsWith("left") ? x - 8 * dpr - (w + 14 * dpr) : x + 8 * dpr;
      const py = pos.endsWith("down") ? y + 4 * dpr : y - 24 * dpr;
      ctx.fillStyle = "rgba(5,20,90,0.72)";
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(px, py, w + 14 * dpr, h, 10 * dpr);
      else ctx.rect(px, py, w + 14 * dpr, h);
      ctx.fill();
      ctx.fillStyle = color;
      ctx.textBaseline = "middle";
      ctx.fillText(text, px + 7 * dpr, py + h / 2 + 0.5 * dpr);
    };

    const frame = (now) => {
      const dt = Math.min(now - last, 64);
      last = now;
      lon += dt * 0.0065; // about one turn a minute, west to east like the Earth
      draw(now);
      rafId = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? start() : stop()));
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

    // Wait for the font so labels use it
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => draw(performance.now()));
  }
}
