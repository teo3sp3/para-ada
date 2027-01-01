// Minijuegos de la página: mini test, atrapa los corazones y rasca y gana.
window.Juegos = (() => {
  'use strict';

  /* ================= Mini test ================= */
  function quiz(caja, datos, fx, reducido) {
    if (!caja) return;
    const preguntas = (datos && datos.preguntas) || [];
    if (!preguntas.length) { caja.closest('.seccion').hidden = true; return; }
    let i = 0;

    function pintar() {
      const q = preguntas[i], n = preguntas.length;
      caja.innerHTML =
        '<div class="quiz-cabeza">' +
          '<span>Pregunta ' + (i + 1) + ' de ' + n + '</span>' +
          '<div class="quiz-barra"><i style="width:' + ((i / n) * 100) + '%"></i></div>' +
        '</div>' +
        '<h3 class="quiz-p"></h3>' +
        '<div class="quiz-opciones"></div>' +
        '<p class="quiz-respuesta" aria-live="polite"></p>' +
        '<button class="boton quiz-sig" type="button" hidden>' + (i === n - 1 ? 'Ver resultado 🎉' : 'Siguiente →') + '</button>';

      caja.querySelector('.quiz-p').textContent = q.p;
      const cont = caja.querySelector('.quiz-opciones');
      const resp = caja.querySelector('.quiz-respuesta');
      const sig = caja.querySelector('.quiz-sig');

      q.opciones.forEach((txt) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'quiz-opcion';
        b.textContent = txt;
        b.addEventListener('click', () => {
          Array.prototype.forEach.call(cont.children, (o) => {
            o.disabled = true;
            o.classList.add(o === b ? 'elegida' : 'apagada');
          });
          resp.textContent = q.r || '¡Correcto!';
          sig.hidden = false;
          if (!reducido) {
            const r = b.getBoundingClientRect();
            fx.trozo(r.left + r.width / 2, r.top + r.height / 2, .35);
          }
        });
        cont.appendChild(b);
      });

      sig.addEventListener('click', () => {
        i++;
        if (i < n) pintar(); else resultado();
      });
    }

    function resultado() {
      const n = preguntas.length;
      caja.innerHTML =
        '<div class="quiz-final">' +
          '<span class="quiz-nota">' + n + ' / ' + n + '</span>' +
          '<p></p>' +
          '<button class="boton" type="button">Repetir 🔁</button>' +
        '</div>';
      caja.querySelector('.quiz-final p').textContent = datos.final || '';
      caja.querySelector('.quiz-final .boton').addEventListener('click', () => { i = 0; pintar(); });
      if (!reducido) {
        const r = caja.getBoundingClientRect();
        fx.trozo(r.left + r.width / 2, r.top + r.height / 2, .7);
      }
    }

    pintar();
  }

  /* ================= Atrapa los corazones ================= */
  function atrapa(fx, reducido) {
    const cv = document.getElementById('atrapa-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const overlay = document.getElementById('atrapa-overlay');
    const ovTitulo = document.getElementById('atrapa-overlay-titulo');
    const ovTexto = document.getElementById('atrapa-overlay-texto');
    const btn = document.getElementById('atrapa-btn');
    const elTiempo = document.getElementById('atrapa-tiempo');
    const elPuntos = document.getElementById('atrapa-puntos');
    const elRecord = document.getElementById('atrapa-record');

    const EMOJIS = ['💖', '💗', '💓', '💕', '❤️', '💘'];
    const COLORES = ['#ff7aa8', '#ffd68a', '#ffb3c9', '#fff4e8'];
    const FUENTE_EMOJI = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",serif';
    const DURACION = 20;

    let w = 0, h = 0, dpr = 1;
    let corriendo = false, raf = 0, ultimo = 0, inicio = 0, fin = 0, prox = 0, puntos = 0;
    let corazones = [], chispas = [], flotantes = [];
    let record = 0;
    try { record = parseInt(localStorage.getItem('ada-record') || '0', 10) || 0; } catch (e) {}
    elRecord.textContent = record;

    function medir() {
      const r = cv.getBoundingClientRect();
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function crear() {
      const tam = 26 + Math.random() * 12;
      corazones.push({
        x0: tam + Math.random() * Math.max(1, w - tam * 2),
        x: 0, y: h + 44,
        v: 62 + Math.random() * 44,
        amp: 8 + Math.random() * 26,
        vel: 1.2 + Math.random() * 1.3,
        fase: Math.random() * 6.28,
        tam,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
      });
    }

    function bucle(now) {
      if (!corriendo) return;
      const dt = Math.min((now - ultimo) / 1000, .05);
      ultimo = now;
      const restante = Math.max(0, fin - now);
      elTiempo.textContent = Math.ceil(restante / 1000);

      if (now >= prox) { crear(); prox = now + 480 + Math.random() * 150; }

      const t = (now - inicio) / 1000;
      for (let i = corazones.length - 1; i >= 0; i--) {
        const c = corazones[i];
        c.y -= c.v * dt;
        c.x = c.x0 + Math.sin(t * c.vel + c.fase) * c.amp;
        if (c.y < -44) corazones.splice(i, 1);
      }
      for (let i = chispas.length - 1; i >= 0; i--) {
        const p = chispas[i];
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 520 * dt; p.vida -= dt;
        if (p.vida <= 0) chispas.splice(i, 1);
      }
      for (let i = flotantes.length - 1; i >= 0; i--) {
        const f = flotantes[i];
        f.y -= 48 * dt; f.vida -= dt;
        if (f.vida <= 0) flotantes.splice(i, 1);
      }

      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const c of corazones) {
        ctx.font = c.tam + 'px ' + FUENTE_EMOJI;
        ctx.fillText(c.emoji, c.x, c.y);
      }
      for (const p of chispas) {
        ctx.globalAlpha = Math.max(0, p.vida / p.max);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.3);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.font = '700 18px Quicksand, sans-serif';
      ctx.fillStyle = '#ffd68a';
      for (const f of flotantes) {
        ctx.globalAlpha = Math.min(1, f.vida * 2);
        ctx.fillText('+1', f.x, f.y);
      }
      ctx.globalAlpha = 1;

      if (restante <= 0) { terminar(); return; }
      raf = requestAnimationFrame(bucle);
    }

    function tocar(e) {
      if (!corriendo) return;
      e.preventDefault();
      const r = cv.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      for (let i = corazones.length - 1; i >= 0; i--) {
        const c = corazones[i];
        if (Math.hypot(c.x - px, c.y - py) < c.tam * .62 + 10) {
          corazones.splice(i, 1);
          puntos++;
          elPuntos.textContent = puntos;
          for (let k = 0; k < 8; k++) {
            const a = Math.random() * 6.28, v = 60 + Math.random() * 150;
            chispas.push({
              x: c.x, y: c.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
              r: 2 + Math.random() * 2.6, vida: .45 + Math.random() * .3, max: .75,
              color: COLORES[k % COLORES.length]
            });
          }
          flotantes.push({ x: c.x, y: c.y - 12, vida: .8 });
          return;
        }
      }
    }

    function empezar() {
      medir();
      corazones = []; chispas = []; flotantes = [];
      puntos = 0;
      elPuntos.textContent = '0';
      elTiempo.textContent = DURACION;
      overlay.classList.add('oculto');
      const ahora = performance.now();
      inicio = ahora; ultimo = ahora; fin = ahora + DURACION * 1000; prox = ahora + 260;
      corriendo = true;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(bucle);
    }

    function terminar() {
      corriendo = false;
      cancelAnimationFrame(raf);
      elTiempo.textContent = '0';
      if (puntos > record) {
        record = puntos;
        elRecord.textContent = record;
        try { localStorage.setItem('ada-record', String(record)); } catch (e) {}
      }
      let titulo, texto;
      const cuantos = puntos === 1 ? '1 corazón' : puntos + ' corazones';
      if (puntos >= 18) {
        titulo = '¡' + cuantos + '! 🏆';
        texto = '¡Increíble! Tienes práctica atrapando corazones… sobre todo el mío.';
      } else if (puntos >= 9) {
        titulo = '¡' + cuantos + '! 💖';
        texto = '¡Muy bien! Casi todos los corazones son tuyos. Bueno, todos lo son igualmente 😌';
      } else {
        titulo = '¡' + cuantos + '! 💕';
        texto = 'Algunos se han escapado… pero el mío es tuyo igual, no te preocupes.';
      }
      ovTitulo.textContent = titulo;
      ovTexto.textContent = texto;
      btn.textContent = 'Jugar otra vez';
      overlay.classList.remove('oculto');
      if (!reducido && puntos > 0) {
        const r = cv.getBoundingClientRect();
        fx.trozo(r.left + r.width / 2, r.top + r.height / 2, .9);
      }
    }

    cv.addEventListener('pointerdown', tocar, { passive: false });
    btn.addEventListener('click', empezar);
    window.addEventListener('resize', () => { if (!corriendo) medir(); });
    medir();
  }

  /* ================= Rasca y gana ================= */
  function rasca(zona, datos, fx, reducido) {
    const cv = document.getElementById('rasca-canvas');
    if (!zona || !cv) return;
    const ctx = cv.getContext('2d');
    const premio = document.getElementById('rasca-premio');
    const aviso = document.getElementById('rasca-aviso');
    const btn = document.getElementById('rasca-btn');

    let w = 0, h = 0, dpr = 1, revelado = false, dibujando = false, ult = null, ultimoControl = 0;

    premio.textContent = '';
    const em = document.createElement('span'); em.className = 'r-emoji'; em.textContent = datos.emoji || '🎁';
    const ti = document.createElement('h3'); ti.textContent = datos.titulo || '';
    const tx = document.createElement('p'); tx.textContent = datos.texto || '';
    premio.append(em, ti, tx);

    function capa() {
      const r = zona.getBoundingClientRect();
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#d9d3df');
      g.addColorStop(.5, '#f0ebf3');
      g.addColorStop(1, '#c4bccd');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 170; i++) {
        ctx.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.4)' : 'rgba(90,70,100,.13)';
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.6 + .3, 0, 6.3);
        ctx.fill();
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(116,66,92,.8)';
      ctx.font = '700 25px Quicksand, sans-serif';
      ctx.fillText('RASCA AQUÍ', w / 2, h / 2 - 10);
      ctx.fillStyle = 'rgba(116,66,92,.6)';
      ctx.font = '600 12px Quicksand, sans-serif';
      ctx.fillText('✨ hay algo escondido ✨', w / 2, h / 2 + 20);
    }

    function raspar(x, y) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 36;
      if (ult) {
        ctx.beginPath();
        ctx.moveTo(ult.x, ult.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, 6.3);
      ctx.fill();
      ult = { x, y };
    }

    function porcentaje() {
      const img = ctx.getImageData(0, 0, cv.width, cv.height).data;
      const paso = 14;
      let total = 0, fuera = 0;
      for (let y = 0; y < cv.height; y += paso) {
        for (let x = 0; x < cv.width; x += paso) {
          total++;
          if (img[(y * cv.width + x) * 4 + 3] < 40) fuera++;
        }
      }
      return fuera / total;
    }

    function revelar() {
      if (revelado) return;
      revelado = true;
      dibujando = false;
      cv.style.opacity = '0';
      cv.style.pointerEvents = 'none';
      aviso.textContent = '🎉 ¡Premio desbloqueado!';
      btn.hidden = false;
      if (!reducido) {
        const r = zona.getBoundingClientRect();
        fx.trozo(r.left + r.width / 2, r.top + r.height / 2, .9);
      }
    }

    cv.addEventListener('pointerdown', (e) => {
      if (revelado) return;
      e.preventDefault();
      dibujando = true;
      ult = null;
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
      const r = cv.getBoundingClientRect();
      raspar(e.clientX - r.left, e.clientY - r.top);
    });
    cv.addEventListener('pointermove', (e) => {
      if (!dibujando || revelado) return;
      const r = cv.getBoundingClientRect();
      raspar(e.clientX - r.left, e.clientY - r.top);
      const ahora = performance.now();
      if (ahora - ultimoControl > 140) {
        ultimoControl = ahora;
        if (porcentaje() > .5) revelar();
      }
    });
    function soltar() {
      if (!dibujando) return;
      dibujando = false;
      ult = null;
      if (!revelado && porcentaje() > .5) revelar();
    }
    cv.addEventListener('pointerup', soltar);
    cv.addEventListener('pointercancel', soltar);

    btn.addEventListener('click', () => {
      revelado = false;
      dibujando = false;
      ult = null;
      cv.style.opacity = '1';
      cv.style.pointerEvents = 'auto';
      aviso.textContent = '👆 Rasca aquí';
      btn.hidden = true;
      capa();
    });

    let temp = 0;
    window.addEventListener('resize', () => {
      clearTimeout(temp);
      temp = setTimeout(() => { if (!revelado) capa(); }, 200);
    });

    capa();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { if (!revelado) capa(); });
    }
  }

  return { quiz, atrapa, rasca };
})();
