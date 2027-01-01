(function () {
  'use strict';

  var D = (typeof DATOS !== 'undefined' && DATOS) ? DATOS : {};
  var $ = function (s, e) { return (e || document).querySelector(s); };
  var $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var reducido = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var azar = function (a, b) { return a + Math.random() * (b - a); };
  var leer = function (k, def) {
    try { var v = localStorage.getItem(k); return v === null ? def : JSON.parse(v); } catch (e) { return def; }
  };
  var guardar = function (k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  };

  /* ================= Cielo de fondo ================= */
  (function () {
    var cv = $('#cielo');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, estrellas = [], temp = 0;

    function medir() {
      W = window.innerWidth; H = window.innerHeight;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.width = W + 'px';
      cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      estrellas = [];
      var n = Math.round(Math.min(110, (W * H) / 5200));
      for (var i = 0; i < n; i++) {
        estrellas.push({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.2 + .35,
          a: Math.random() * .55 + .25,
          c: Math.random() < .25 ? '#ffd9e6' : (Math.random() < .3 ? '#ffe9bd' : '#ffffff')
        });
      }
      pintar();
    }

    function pintar() {
      var g = ctx.createLinearGradient(0, 0, W * .4, H);
      g.addColorStop(0, '#210b1d');
      g.addColorStop(.55, '#160812');
      g.addColorStop(1, '#11060e');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      var r = ctx.createRadialGradient(W * .88, H * .04, 0, W * .88, H * .04, Math.max(W, H) * .55);
      r.addColorStop(0, 'rgba(201,167,255,.20)');
      r.addColorStop(1, 'rgba(201,167,255,0)');
      ctx.fillStyle = r;
      ctx.fillRect(0, 0, W, H);

      r = ctx.createRadialGradient(W * .06, H * .42, 0, W * .06, H * .42, Math.max(W, H) * .55);
      r.addColorStop(0, 'rgba(255,122,168,.17)');
      r.addColorStop(1, 'rgba(255,122,168,0)');
      ctx.fillStyle = r;
      ctx.fillRect(0, 0, W, H);

      r = ctx.createRadialGradient(W * .5, H * 1.02, 0, W * .5, H * 1.02, Math.max(W, H) * .6);
      r.addColorStop(0, 'rgba(255,170,130,.12)');
      r.addColorStop(1, 'rgba(255,170,130,0)');
      ctx.fillStyle = r;
      ctx.fillRect(0, 0, W, H);

      for (var i = 0; i < estrellas.length; i++) {
        var e = estrellas[i];
        ctx.globalAlpha = e.a;
        ctx.fillStyle = e.c;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, 6.3);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    window.addEventListener('resize', function () {
      clearTimeout(temp);
      temp = setTimeout(medir, 150);
    });
    medir();
  })();

  /* ================= Confeti ================= */
  var Fx = (function () {
    var cv = $('#fx');
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, partes = [], raf = 0, ultimo = 0;
    var COLORES = ['#ff7aa8', '#ffd68a', '#c9a7ff', '#fff4e8', '#ff5c8d', '#8be9c8'];
    var EMOJIS = ['💖', '✨', '💗', '🎉', '⭐'];
    var FUENTE = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",serif';

    function medir() {
      W = window.innerWidth; H = window.innerHeight;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.width = W + 'px';
      cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function trozo(x, y, fuerza) {
      if (reducido) return;
      fuerza = fuerza || 1;
      var n = Math.round(16 + 10 * fuerza);
      for (var i = 0; i < n; i++) {
        var a = Math.random() * 6.283, v = (110 + Math.random() * 360) * fuerza;
        partes.push({
          x: x, y: y,
          vx: Math.cos(a) * v, vy: Math.sin(a) * v - 150 * fuerza,
          rot: Math.random() * 6, vr: azar(-9, 9), tam: azar(5, 11),
          color: COLORES[Math.floor(Math.random() * COLORES.length)],
          emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
          forma: Math.random() < .2 ? 'emoji' : 'rect',
          ttl: azar(1.1, 2), edad: 0, deriva: azar(-50, 50)
        });
      }
      arrancar();
    }

    function lluvia() {
      if (reducido) return;
      for (var i = 0; i < 80; i++) {
        partes.push({
          x: Math.random() * W, y: -30 - Math.random() * H * .5,
          vx: azar(-90, 90), vy: azar(120, 300),
          rot: Math.random() * 6, vr: azar(-7, 7), tam: azar(6, 12),
          color: COLORES[Math.floor(Math.random() * COLORES.length)],
          emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
          forma: Math.random() < .22 ? 'emoji' : 'rect',
          ttl: azar(3, 4.6), edad: 0, deriva: azar(-35, 35)
        });
      }
      arrancar();
    }

    function arrancar() {
      if (!raf) {
        ultimo = performance.now();
        raf = requestAnimationFrame(paso);
      }
    }

    function paso(t) {
      var dt = Math.min((t - ultimo) / 1000, .05);
      ultimo = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = partes.length - 1; i >= 0; i--) {
        var p = partes[i];
        p.edad += dt;
        if (p.edad >= p.ttl || p.y > H + 40) { partes.splice(i, 1); continue; }
        p.vy += 760 * dt;
        p.vx += p.deriva * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, Math.min(1, (1 - p.edad / p.ttl) * 2));
        if (p.forma === 'emoji') {
          ctx.font = (p.tam * 2.4) + 'px ' + FUENTE;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.emoji, 0, 0);
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.tam / 2, -p.tam * .32, p.tam, p.tam * .64);
        }
        ctx.restore();
      }
      if (partes.length) {
        raf = requestAnimationFrame(paso);
      } else {
        raf = 0;
        ctx.clearRect(0, 0, W, H);
      }
    }

    window.addEventListener('resize', medir);
    medir();
    return { trozo: trozo, lluvia: lluvia };
  })();

  /* ================= Textos de la portada ================= */
  var nombre = D.nombre || 'Adá';
  document.title = 'Feliz cumpleaños, ' + nombre;
  $('#hero-nombre').textContent = nombre;
  $('#sobre-nombre').textContent = nombre;
  $('#hero-frase').textContent = D.frasePortada || '';

  /* ================= Corazones que suben ================= */
  (function () {
    if (reducido) return;
    var cont = $('#corazones');
    var emojis = ['💗', '✨', '💫', '💖', '✦'];
    for (var i = 0; i < 9; i++) {
      var s = document.createElement('span');
      s.className = 'corazon-flotante';
      s.textContent = emojis[i % emojis.length];
      s.style.left = azar(2, 85) + '%';
      s.style.fontSize = azar(12, 22) + 'px';
      s.style.animationDuration = azar(16, 30) + 's';
      s.style.animationDelay = (-azar(0, 28)) + 's';
      s.style.setProperty('--desvio', azar(-40, 40) + 'px');
      s.style.setProperty('--giro', azar(-40, 40) + 'deg');
      cont.appendChild(s);
    }
  })();

  /* ================= Música (opcional) ================= */
  var audio = D.musica ? new Audio(D.musica) : null;
  var btnMusica = $('#btn-musica');
  function musicaSonando(si) {
    btnMusica.classList.toggle('sonando', si);
    btnMusica.setAttribute('aria-pressed', si ? 'true' : 'false');
  }
  if (audio) {
    audio.loop = true;
    audio.preload = 'auto';
    audio.addEventListener('error', function () { btnMusica.hidden = true; });
    btnMusica.addEventListener('click', function () {
      if (audio.paused) audio.play().then(function () { musicaSonando(true); }).catch(function () {});
      else { audio.pause(); musicaSonando(false); }
    });
  }

  /* ================= Portada: abrir el sobre ================= */
  (function () {
    var gate = $('#gate'), sobre = $('#sobre');
    var form = $('#gate-clave'), campo = $('#gate-clave-campo'), aviso = $('#gate-aviso'), pregunta = $('#gate-pregunta');
    var abierto = false;
    var claveHash = (D.claveHash || '').toString().trim().toLowerCase();

    function normaliza(t) {
      return (t || '').toString().trim().toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    // SHA-256 en JavaScript puro: la respuesta no se guarda en claro en ningún sitio.
    function sha256(texto) {
      function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
      var bytes = [], i, c;
      for (i = 0; i < texto.length; i++) {
        c = texto.charCodeAt(i);
        if (c < 0x80) bytes.push(c);
        else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 63));
        else if (c < 0xd800 || c >= 0xe000) bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
        else { i++; c = 0x10000 + (((c & 0x3ff) << 10) | (texto.charCodeAt(i) & 0x3ff)); bytes.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
      }
      var bits = bytes.length * 8;
      bytes.push(0x80);
      while (bytes.length % 64 !== 56) bytes.push(0);
      bytes.push(0, 0, 0, Math.floor(bits / 0x100000000));
      bytes.push((bits >>> 24) & 255, (bits >>> 16) & 255, (bits >>> 8) & 255, bits & 255);
      var K = [
        0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
        0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
        0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
        0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
        0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
        0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
        0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
        0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
      ];
      var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
      var w = new Array(64), j, off;
      for (off = 0; off < bytes.length; off += 64) {
        for (j = 0; j < 16; j++) {
          w[j] = ((bytes[off + j * 4] << 24) | (bytes[off + j * 4 + 1] << 16) | (bytes[off + j * 4 + 2] << 8) | bytes[off + j * 4 + 3]) >>> 0;
        }
        for (j = 16; j < 64; j++) {
          var s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
          var s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
          w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
        }
        var a = H[0], b = H[1], c2 = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
        for (j = 0; j < 64; j++) {
          var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
          var ch = (e & f) ^ (~e & g);
          var t1 = (h + S1 + ch + K[j] + w[j]) >>> 0;
          var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
          var maj = (a & b) ^ (a & c2) ^ (b & c2);
          var t2 = (S0 + maj) >>> 0;
          h = g; g = f; f = e; e = (d + t1) >>> 0; d = c2; c2 = b; b = a; a = (t1 + t2) >>> 0;
        }
        H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c2) >>> 0; H[3] = (H[3] + d) >>> 0;
        H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
      }
      return H.map(function (x) { return ('00000000' + x.toString(16)).slice(-8); }).join('');
    }

    function abrir() {
      if (abierto) return;
      abierto = true;
      guardar('claveAbierta', true);
      sobre.classList.add('abierto');
      document.body.classList.remove('bloqueado');
      var espera = reducido ? 0 : 620;
      if (!reducido) {
        Fx.lluvia();
        var r = sobre.getBoundingClientRect();
        setTimeout(function () { Fx.trozo(r.left + r.width / 2, r.top + 40, .9); }, 250);
      }
      setTimeout(function () { gate.classList.add('fuera'); }, espera);
      setTimeout(function () { gate.hidden = true; }, espera + 800);
      if (audio) {
        btnMusica.hidden = false;
        audio.play().then(function () { musicaSonando(true); }).catch(function () {});
      }
    }

    if (leer('claveAbierta', false)) {
      gate.hidden = true;
      document.body.classList.remove('bloqueado');
      return;
    }

    if (!claveHash) {
      if (form) form.hidden = true;
      if (aviso) aviso.hidden = true;
      sobre.addEventListener('click', abrir);
      return;
    }

    if (pregunta && D.clavePregunta) pregunta.textContent = D.clavePregunta;

    sobre.addEventListener('click', function () { campo.focus(); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sha256(normaliza(campo.value)) === claveHash) { abrir(); return; }
      campo.classList.remove('error');
      void campo.offsetWidth;
      campo.classList.add('error');
      campo.select();
      if (aviso) { aviso.textContent = 'Esa no es la respuesta'; aviso.classList.add('mal'); }
    });
  })();

  /* ================= Globos ================= */
  (function () {
    if (reducido) return;
    var cont = $('#globos');
    if (!cont) return;
    var colores = ['#ff7aa8', '#ffd68a', '#c9a7ff', '#8be9c8', '#ff9d8a'];
    var sitios = [
      { left: '5%', top: '9%' }, { right: '5%', top: '15%' },
      { left: '3%', top: '36%' }, { right: '4%', top: '31%' },
      { left: '19%', top: '3%' }, { right: '20%', top: '80%' }
    ];
    sitios.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'globo';
      b.tabIndex = -1;
      b.setAttribute('aria-label', 'Globo');
      b.style.setProperty('--c', colores[i % colores.length]);
      b.style.setProperty('--dur', azar(4.5, 7).toFixed(1) + 's');
      Object.keys(s).forEach(function (k) { b.style[k] = s[k]; });
      b.style.animationDelay = (-azar(0, 4)).toFixed(1) + 's';
      b.addEventListener('click', function () {
        if (b.classList.contains('pop')) return;
        var r = b.getBoundingClientRect();
        b.classList.add('pop');
        Fx.trozo(r.left + r.width / 2, r.top + r.height / 2, .35);
        setTimeout(function () { b.remove(); }, 500);
      });
      cont.appendChild(b);
    });
  })();

  /* ================= Marquesina ================= */
  (function () {
    var track = $('#marquesina-track');
    var items = (D.marquesina && D.marquesina.length) ? D.marquesina : ['Feliz cumpleaños', 'Te amo'];
    for (var g = 0; g < 2; g++) {
      var grupo = document.createElement('div');
      grupo.className = 'marquesina-grupo';
      grupo.setAttribute('aria-hidden', 'true');
      items.forEach(function (t) {
        var s = document.createElement('span');
        s.textContent = t + ' ✦';
        grupo.appendChild(s);
      });
      track.appendChild(grupo);
    }
  })();

  /* ================= Tarta ================= */
  (function () {
    var velas = $('#velas'), btn = $('#btn-soplar'), msg = $('#tarta-mensaje'), tarta = $('#tarta-dibujo');
    var n = Math.max(1, Math.min(9, D.velas || 5));
    for (var i = 0; i < n; i++) {
      var v = document.createElement('span');
      v.className = 'vela';
      var l = document.createElement('i'); l.className = 'llama';
      var h = document.createElement('i'); h.className = 'humo';
      v.append(l, h);
      velas.appendChild(v);
    }
    var soplando = false, encendidas = true;
    btn.addEventListener('click', function () {
      var vs = $$('.vela', velas);
      if (encendidas) {
        if (soplando) return;
        soplando = true;
        encendidas = false;
        btn.textContent = 'Soplando… 🌬️';
        vs.forEach(function (v, i) {
          setTimeout(function () {
            v.classList.add('apagada');
            if (i === vs.length - 1) {
              setTimeout(function () {
                soplando = false;
                msg.textContent = D.deseo || '¡Deseo pedido! ✨';
                msg.hidden = false;
                btn.textContent = 'Encender otra vez 🔥';
                if (!reducido) {
                  var r = tarta.getBoundingClientRect();
                  Fx.trozo(r.left + r.width / 2, r.top + 30, 1);
                }
              }, 350);
            }
          }, 120 + i * 150);
        });
      } else {
        vs.forEach(function (v) { v.classList.remove('apagada'); });
        encendidas = true;
        msg.hidden = true;
        btn.textContent = 'Soplar las velas 🌬️';
      }
    });
  })();

  /* ================= Carta ================= */
  (function () {
    var portada = $('#carta-portada'), papel = $('#carta-papel');
    var texto = $('#carta-texto'), firma = $('#carta-firma'), ps = $('#carta-ps');
    var c = D.carta || {};
    texto.textContent = '';
    if (c.saludo) {
      var p0 = document.createElement('p');
      p0.className = 'carta-saludo';
      p0.textContent = c.saludo;
      texto.appendChild(p0);
    }
    (c.parrafos || []).forEach(function (t) {
      var p = document.createElement('p');
      p.textContent = t;
      texto.appendChild(p);
    });
    firma.textContent = '';
    if (c.despedida) {
      var s = document.createElement('span');
      s.className = 'despedida';
      s.textContent = c.despedida;
      firma.appendChild(s);
    }
    if (c.firma) {
      var sn = document.createElement('span');
      sn.className = 'nombre';
      sn.textContent = c.firma;
      firma.appendChild(sn);
    }
    ps.textContent = c.ps || '';
    ps.hidden = !c.ps;
    portada.addEventListener('click', function () {
      portada.hidden = true;
      papel.hidden = false;
      if (!reducido) {
        var r = papel.getBoundingClientRect();
        Fx.trozo(r.left + r.width / 2, r.top + 30, .5);
      }
    });
  })();

  /* ================= Cosas que amo de ti ================= */
  (function () {
    var pista = $('#razones-carrusel'), puntos = $('#razones-puntos');
    var razones = D.razones || [];
    if (!razones.length) { $('#razones').hidden = true; return; }
    var pad2 = function (n) { return String(n).padStart(2, '0'); };
    razones.forEach(function (t, i) {
      var card = document.createElement('article');
      card.className = 'razon';
      var num = document.createElement('span');
      num.className = 'razon-num';
      num.textContent = pad2(i + 1);
      var p = document.createElement('p');
      p.textContent = t;
      var cor = document.createElement('span');
      cor.className = 'razon-corazon';
      cor.setAttribute('aria-hidden', 'true');
      cor.textContent = '💗';
      card.append(num, p, cor);
      pista.appendChild(card);

      var d = document.createElement('button');
      d.type = 'button';
      d.className = 'punto';
      d.setAttribute('aria-label', 'Ir a la razón ' + (i + 1));
      d.addEventListener('click', function () {
        card.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      });
      puntos.appendChild(d);
    });

    var dots = $$('.punto', puntos);
    var raf = 0;
    function activar() {
      raf = 0;
      var pr = pista.getBoundingClientRect();
      var centro = pr.left + pr.width / 2;
      var mejor = 0, dist = Infinity;
      $$('.razon', pista).forEach(function (c, i) {
        var cr = c.getBoundingClientRect();
        var d = Math.abs(cr.left + cr.width / 2 - centro);
        if (d < dist) { dist = d; mejor = i; }
      });
      dots.forEach(function (d, i) { d.classList.toggle('activo', i === mejor); });
    }
    pista.addEventListener('scroll', function () {
      if (!raf) raf = requestAnimationFrame(activar);
    }, { passive: true });
    window.addEventListener('resize', activar);
    activar();
    requestAnimationFrame(activar);
  })();

  /* ================= Playlist ================= */
  (function () {
    var pl = D.playlist || {};
    var canciones = pl.canciones || [];
    if (!canciones.length) return;
    var sec = $('#playlist'), cont = $('#playlist-lista'), btn = $('#playlist-btn');
    sec.hidden = false;
    $('#playlist-nota').textContent = pl.nota || '';
    if (pl.url) { btn.href = pl.url; btn.hidden = false; }
    canciones.forEach(function (c, i) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'tema';
      a.href = 'https://open.spotify.com/search/' + encodeURIComponent(c.artista + ' ' + c.titulo);
      a.target = '_blank';
      a.rel = 'noopener';
      var n = document.createElement('span');
      n.className = 'tema-num';
      n.textContent = String(i + 1).padStart(2, '0');
      var txt = document.createElement('span');
      txt.className = 'tema-txt';
      var t = document.createElement('b');
      t.textContent = c.titulo;
      var ar = document.createElement('span');
      ar.textContent = c.artista;
      txt.append(t, ar);
      var ic = document.createElement('span');
      ic.className = 'tema-play';
      ic.setAttribute('aria-hidden', 'true');
      ic.textContent = '♫';
      a.append(n, txt, ic);
      li.appendChild(a);
      cont.appendChild(li);
    });
  })();

  /* ================= Abre cuando… (sobres + modal) ================= */
  var Modal = (function () {
    var modal = $('#modal');
    var emoji = $('#modal-emoji'), titulo = $('#modal-titulo'), texto = $('#modal-texto');
    var abierto = false, temp = 0;

    function abrir(d) {
      emoji.textContent = d.emoji || '💌';
      titulo.textContent = 'Ábrelo cuando ' + (d.titulo || '');
      texto.textContent = d.texto || '';
      modal.hidden = false;
      document.body.classList.add('bloqueado');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { modal.classList.add('visible'); });
      });
      abierto = true;
    }

    function cerrar() {
      if (!abierto) return;
      abierto = false;
      modal.classList.remove('visible');
      document.body.classList.remove('bloqueado');
      clearTimeout(temp);
      temp = setTimeout(function () { modal.hidden = true; }, reducido ? 0 : 400);
    }

    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-cerrar]')) cerrar();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') cerrar();
    });
    return { abrir: abrir, cerrar: cerrar };
  })();

  (function () {
    var grid = $('#sobres-grid');
    var lista = D.abreCuando || [];
    if (!lista.length) { $('#abre').hidden = true; return; }
    lista.forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sobre-mini';
      var em = document.createElement('span');
      em.className = 'sobre-mini-emoji';
      em.setAttribute('aria-hidden', 'true');
      em.textContent = d.emoji || '💌';
      var ab = document.createElement('span');
      ab.className = 'sobre-mini-abre';
      ab.textContent = 'Ábrelo cuando';
      var ti = document.createElement('span');
      ti.className = 'sobre-mini-titulo';
      ti.textContent = d.titulo || '';
      b.append(em, ab, ti);
      b.addEventListener('click', function () { Modal.abrir(d); });
      grid.appendChild(b);
    });
  })();

  /* ================= Galería de fotos ================= */
  (function () {
    var fotos = D.fotos || [];
    if (!fotos.length) return;
    var sec = $('#galeria'), cont = $('#polaroids');
    var lb = $('#lightbox'), lbImg = $('#lightbox-img'), lbPie = $('#lightbox-pie');
    sec.hidden = false;
    fotos.forEach(function (f) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'polaroid';
      var marco = document.createElement('span');
      marco.className = 'polaroid-foto';
      var img = document.createElement('img');
      img.alt = f.pie || 'Nuestra foto';
      img.loading = 'lazy';
      img.src = f.src;
      img.addEventListener('error', function () {
        marco.textContent = '';
        var fal = document.createElement('span');
        fal.className = 'polaroid-falta';
        fal.append('📸');
        var sm = document.createElement('small');
        sm.textContent = 'Foto pendiente';
        fal.appendChild(sm);
        marco.appendChild(fal);
      });
      marco.appendChild(img);
      var pie = document.createElement('span');
      pie.className = 'polaroid-pie';
      pie.textContent = f.pie || '';
      b.append(marco, pie);
      b.addEventListener('click', function () {
        lbImg.src = f.src;
        lbImg.alt = f.pie || '';
        lbPie.textContent = f.pie || '';
        lb.hidden = false;
        document.body.classList.add('bloqueado');
      });
      cont.appendChild(b);
    });
    function cerrar() {
      lb.hidden = true;
      document.body.classList.remove('bloqueado');
    }
    lb.addEventListener('click', cerrar);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lb.hidden) cerrar();
    });
  })();

  /* ================= Botón prohibido ================= */
  (function () {
    var b = D.boton || {};
    var respuestas = b.respuestas || [];
    var btn = $('#boton-prohibido'), resp = $('#boton-respuesta');
    if (!btn || !resp || !respuestas.length) return;
    var i = -1;
    btn.addEventListener('click', function () {
      i = (i + 1) % respuestas.length;
      resp.textContent = respuestas[i];
      resp.classList.remove('salta');
      void resp.offsetWidth;
      resp.classList.add('salta');
      if (!reducido) {
        var r = btn.getBoundingClientRect();
        Fx.trozo(r.left + r.width / 2, r.top + r.height / 2, .3);
      }
    });
  })();

  /* ================= Cosas tuyas ================= */
  (function () {
    var g = D.gustos || {};
    var grupos = g.grupos || [];
    if (!grupos.length) { $('#gustos').hidden = true; return; }
    var cont = $('#gustos-lista');
    grupos.forEach(function (grupo) {
      var card = document.createElement('div');
      card.className = 'gusto-grupo';
      var h = document.createElement('h3');
      h.textContent = (grupo.emoji ? grupo.emoji + ' ' : '') + (grupo.titulo || '');
      card.appendChild(h);
      var ul = document.createElement('ul');
      ul.className = 'chips';
      (grupo.items || []).forEach(function (t) {
        var li = document.createElement('li');
        li.className = 'chip';
        li.textContent = t;
        ul.appendChild(li);
      });
      card.appendChild(ul);
      cont.appendChild(card);
    });
  })();

  /* ================= Dulce o picante ================= */
  (function () {
    var e = D.eleccion || {};
    var ops = e.opciones || [];
    if (!ops.length) { $('#eleccion').hidden = true; return; }
    var caja = $('#elegir-caja');
    var botones = document.createElement('div');
    botones.className = 'elegir-botones';
    var resp = document.createElement('p');
    resp.className = 'elegir-respuesta';
    resp.setAttribute('aria-live', 'polite');
    var idx = ops.map(function () { return -1; });
    var btns = [];
    ops.forEach(function (op, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'elegir-op';
      var em = document.createElement('span');
      em.className = 'elegir-emoji';
      em.setAttribute('aria-hidden', 'true');
      em.textContent = op.emoji || '✦';
      var no = document.createElement('span');
      no.className = 'elegir-nombre';
      no.textContent = op.nombre || '';
      b.append(em, no);
      b.addEventListener('click', function () {
        var lista = op.respuestas || [];
        if (!lista.length) return;
        idx[i] = (idx[i] + 1) % lista.length;
        btns.forEach(function (o, k) { o.classList.toggle('activa', k === i); });
        resp.textContent = lista[idx[i]];
        resp.classList.remove('salta');
        void resp.offsetWidth;
        resp.classList.add('salta');
        if (!reducido) {
          var r = b.getBoundingClientRect();
          Fx.trozo(r.left + r.width / 2, r.top + r.height / 2, .3);
        }
      });
      btns.push(b);
      botones.appendChild(b);
    });
    caja.append(botones, resp);
  })();

  /* ================= Final ================= */
  (function () {
    var f = D.final || {};
    $('#final-titulo').textContent = f.titulo || 'Te amo mucho';
    $('#final-texto').textContent = f.texto || '';
    $('#final-firma').textContent = f.firma || '';
  })();

  /* ================= Minijuegos ================= */
  if (window.Juegos) {
    Juegos.quiz($('#quiz-caja'), D.quiz || {}, Fx, reducido);
    Juegos.atrapa(Fx, reducido);
    Juegos.rasca($('#rasca-zona'), D.rasca || {}, Fx, reducido);
  }

  /* ================= Barra de progreso ================= */
  (function () {
    var barra = $('#progreso');
    var raf = 0;
    function pintar() {
      raf = 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      barra.style.width = (p * 100) + '%';
    }
    window.addEventListener('scroll', function () {
      if (!raf) raf = requestAnimationFrame(pintar);
    }, { passive: true });
    window.addEventListener('resize', pintar);
    pintar();
  })();

  /* ================= Aparición al hacer scroll ================= */
  (function () {
    var els = $$('.revelar');
    if (reducido || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -36px 0px' });
    els.forEach(function (e) { io.observe(e); });
  })();

  /* ================= PWA (instalar en el móvil y ver sin internet) ================= */
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

})();
