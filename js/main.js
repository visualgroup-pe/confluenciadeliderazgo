/* ==========================================================================
   CONFLUENCIA DE LIDERAZGO · Interacciones
   Sin dependencias. Se carga con "defer".
   Índice:
     0. Configuración (número de WhatsApp y mensajes)
     1. Utilidades
     2. Header: fondo sólido, menú móvil y sección activa
     3. Carrusel de la comunidad
     4. Animaciones de aparición y contadores
     5. Mapa de presencia (chips ↔ puntos)
     6. Línea de tiempo
     7. Galería con lightbox
     8. Formularios → WhatsApp
     9. Enlaces de WhatsApp con mensaje predefinido
   ========================================================================== */

/* ---------- 0. CONFIGURACIÓN ---------- */
// Google Analytics 4: pega aquí el ID de medición (empieza con "G-").
// Vacío = no se carga nada y no se mide.
const GA4_ID = 'G-VST74V462E';

// Número de WhatsApp: código de país + número, solo dígitos, sin "+" ni espacios.
const WHATSAPP_NUMERO = '51960881653';

// Mensajes predefinidos de los botones de WhatsApp
const WHATSAPP_MENSAJES = {
  // BRIEF 7.5: mensaje del botón flotante
  flotante: '¡Hola! Vi la web de Confluencia de Liderazgo y me gustaría recibir más información.',
  contacto: '¡Hola! Me gustaría conversar con Confluencia de Liderazgo.',
  pedido: '¡Hola! Quiero hacer un pedido de productos DXN con delivery. Estoy en: ',
  catalogo: '¡Hola! Me gustaría recibir el catálogo y los precios de los productos DXN.',
  evento: '¡Hola! Tengo una consulta sobre la Confluencia de Liderazgo (26, 27 y 28 de marzo de 2027, Pichanaki).'
};

// Asesor Confluencia: chat guiado que saluda desde el botón de WhatsApp (BRIEF 7.5).
// Cada opción muestra una respuesta y ofrece seguir la conversación en WhatsApp
// con el mensaje "wa" ya escrito. Si "wa" es null, se invita a escribir.
const ASESOR = {
  burbuja: '¡Hola! ¿Compras tu entrada para la Confluencia o te afilias a DXN?',
  demoraBurbuja: 4000, // ms antes de mostrar el saludo (una vez por sesión)
  saludo: [
    '¡Hola! Soy el Asesor Confluencia.',
    'La primera edición es el 26, 27 y 28 de marzo de 2027 en Pichanaki. ¿Qué quieres hacer?'
  ],
  opciones: [
    {
      texto: 'Compra tu entrada ya',
      respuesta: '¡Excelente! La preventa está a S/ 50 (luego, S/ 70) y el pago se coordina por WhatsApp. ¿Qué entrada te interesa?',
      // Sub-opciones: tipos de entrada del afiche oficial
      sub: [
        { texto: 'General', respuesta: 'Entrada General: calificas con 100 PV mensual. Reserva tu lugar por WhatsApp.', wa: '¡Hola! Quiero comprar mi entrada GENERAL para la Confluencia de Liderazgo (26, 27 y 28 de marzo de 2027, Pichanaki).', cta: 'Comprar por WhatsApp' },
        { texto: 'Gala', respuesta: 'Entrada Gala: desarrollar 3 líneas Agentes Estrellas QSA o Nuevo Estrella Rubí. Reserva tu lugar por WhatsApp.', wa: '¡Hola! Quiero comprar mi entrada GALA para la Confluencia de Liderazgo (26, 27 y 28 de marzo de 2027, Pichanaki).', cta: 'Comprar por WhatsApp' },
        { texto: 'VIP', respuesta: 'Entrada VIP: desarrollar 6 líneas Agentes Estrellas QSA o Nueva Estrella Diamante. Reserva tu lugar por WhatsApp.', wa: '¡Hola! Quiero comprar mi entrada VIP para la Confluencia de Liderazgo (26, 27 y 28 de marzo de 2027, Pichanaki).', cta: 'Comprar por WhatsApp' },
        { texto: 'No sé cuál me corresponde', respuesta: 'Te ayudamos a ver qué entrada te corresponde según tu calificación.', wa: '¡Hola! Quiero comprar mi entrada para la Confluencia de Liderazgo (26, 27 y 28 de marzo de 2027, Pichanaki), pero no sé cuál me corresponde. ¿Me ayudas?', cta: 'Consultar por WhatsApp' }
      ]
    },
    {
      texto: 'Afíliate y sé distribuidor independiente de DXN',
      respuesta: '¡Gran decisión! Te acompañamos paso a paso en tu afiliación a DXN, con formación y mentoría desde el primer día.',
      // El mensaje va al WhatsApp de Yuriko: la afiliación se hace con ella
      wa: '¡Hola, Yuriko! Vi la web de Confluencia de Liderazgo y quiero afiliarme a DXN como distribuidor/a independiente. ¿Me ayudas con mi inscripción?',
      cta: 'Afiliarme por WhatsApp'
    },
    { texto: 'Tengo otra pregunta', respuesta: 'Claro, escríbela aquí abajo y te la hacemos llegar por WhatsApp.', wa: null }
  ],
  cta: 'Continuar en WhatsApp',
  despedida: '¡Listo! Abrimos WhatsApp con tu mensaje. Solo falta que lo envíes.',
  volver: 'Ver otras opciones'
};

(function () {
  'use strict';

  /* ---------- 1. UTILIDADES ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const waUrl = (texto) => `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;

  document.documentElement.classList.add('js');

  /* ---------- MEDICIÓN (Google Analytics 4) ----------
     Eventos que se envían (ver README, sección Medición):
       cta_click      → clic en cualquier botón de compra o WhatsApp (cta, ubicacion)
       form_start     → la persona empieza a llenar un formulario (formulario)
       generate_lead  → envío válido de un formulario; abre WhatsApp (formulario, entrada, ciudad)
       asesor_abrir / asesor_opcion → uso del chat del botón de WhatsApp
       video_play     → reproduce el video oficial */
  const track = (evento, params = {}) => {
    if (typeof window.gtag === 'function') window.gtag('event', evento, params);
  };
  if (GA4_ID) {
    const sc = document.createElement('script');
    sc.async = true;
    sc.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(sc);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID);
  }
  // Clics en botones de acción: se detectan por destino o clase, sin tocar cada botón
  document.addEventListener('click', (e) => {
    const el = e.target.closest('a, button');
    if (!el || el.matches('.wa-flotante')) return; // el botón flotante abre el chat: se mide como asesor_abrir
    const href = el.getAttribute('href') || '';
    const zona = el.closest('#header') ? 'menu'
      : el.closest('.hero') ? 'portada'
      : el.closest('.cta-movil') ? 'barra_movil'
      : el.closest('#asesor') ? 'asesor'
      : (el.closest('section[id]') || {}).id || 'pagina';
    const texto = (el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    if (href === '#invitacion') track('cta_click', { cta: 'compra_tu_entrada', ubicacion: zona, texto });
    else if (href.includes('wa.me/')) track('cta_click', { cta: 'whatsapp', ubicacion: zona, texto });
    else if (el.matches('.invitacion__cta')) track('cta_click', { cta: 'comprar_mi_entrada', ubicacion: 'formulario', texto });
    else if (href === '#evento') track('cta_click', { cta: 'ver_video_evento', ubicacion: zona, texto });
  }, { capture: true });
  // Inicio de formulario (una vez por formulario y visita)
  document.querySelectorAll('form[data-form]').forEach((f) => {
    f.addEventListener('focusin', () => track('form_start', { formulario: { invitacion: 'compra_entrada', unete: 'quiero_ser_parte' }[f.dataset.form] || f.dataset.form }), { once: true });
  });
  // Reproducción del video
  document.querySelectorAll('#evento video').forEach((v) => {
    v.addEventListener('play', () => track('video_play', { video: 'confluencia_2027_oficial' }), { once: true });
  });
  $$('[data-anio]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- 2. HEADER ---------- */
  const header = $('#header');
  const toggle = $('.nav-toggle');
  const nav = $('#menu-principal');

  // Fondo sólido al hacer scroll
  const actualizarHeader = () => header.classList.toggle('is-solid', window.scrollY > 40);
  actualizarHeader();
  window.addEventListener('scroll', actualizarHeader, { passive: true });

  // Menú hamburguesa
  const cerrarMenu = (devolverFoco = false) => {
    header.classList.remove('menu-abierto');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('.visually-hidden').textContent = 'Abrir menú';
    document.body.style.overflow = '';
    if (devolverFoco) toggle.focus();
  };
  toggle.addEventListener('click', () => {
    const abierto = toggle.getAttribute('aria-expanded') === 'true';
    if (abierto) return cerrarMenu();
    header.classList.add('menu-abierto');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.querySelector('.visually-hidden').textContent = 'Cerrar menú';
    document.body.style.overflow = 'hidden';
    const primerLink = nav.querySelector('a');
    if (primerLink) primerLink.focus();
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) cerrarMenu(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('menu-abierto')) cerrarMenu(true);
  });
  window.matchMedia('(min-width: 1200px)').addEventListener('change', (mq) => { if (mq.matches) cerrarMenu(); });

  // Resaltado de la sección activa en el menú
  const links = $$('.nav__link');
  const secciones = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const visibles = new Map();
    const obsSecciones = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => visibles.set(en.target.id, en.intersectionRatio));
      // La sección con más superficie visible gana
      let activa = null; let max = 0;
      visibles.forEach((ratio, id) => { if (ratio > max) { max = ratio; activa = id; } });
      links.forEach((a) => {
        const es = a.getAttribute('href') === `#${activa}`;
        a.classList.toggle('is-active', es);
        if (es) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-35% 0px -50% 0px', threshold: [0, 0.01, 0.25, 0.5, 0.75, 1] });
    secciones.forEach((s) => obsSecciones.observe(s));
  }

  /* ---------- 3. CARRUSEL DE CIUDADES ---------- */
  (function carrusel() {
    const hero = $('#carrusel');
    if (!hero) return;
    const slides = $$('.slide', hero);
    const contSlides = $('#carrusel-slides');
    const controles = $('.hero__controles', hero);
    const dotsWrap = $('.hero__dots', hero);
    const btnPrev = $('.hero__btn--prev', hero);
    const btnNext = $('.hero__btn--next', hero);
    const btnPausa = $('.hero__btn--pausa', hero);
    const barra = $('.hero__progreso-barra', hero);
    const anuncio = $('#carrusel-anuncio');
    if (slides.length < 2) return;

    let actual = slides.findIndex((s) => s.classList.contains('is-active'));
    if (actual < 0) actual = 0;
    let pausadoPorUsuario = false;   // botón pausa
    const motivosPausa = new Set();  // hover, foco, pestaña oculta
    const autoplayActivo = () => !reduceMotion.matches;

    controles.hidden = false;

    // Carga diferida: la 1.ª foto carga con prioridad; el resto después
    const cargarSlide = (slide) => {
      const img = slide && slide.querySelector('img[data-src]');
      if (!img) return;
      img.srcset = img.dataset.srcset;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      img.removeAttribute('data-srcset');
    };
    const cargarResto = () => slides.forEach(cargarSlide);
    if (document.readyState === 'complete') setTimeout(cargarResto, 300);
    else window.addEventListener('load', () => setTimeout(cargarResto, 300));

    // Indicadores (dots) generados desde data-ciudad
    const dots = slides.map((slide, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.setAttribute('aria-label', `Ver ${(slide.dataset.titulo || slide.dataset.ciudad)}`);
      b.innerHTML = `<span class="dot__label" aria-hidden="true">${(slide.dataset.titulo || slide.dataset.ciudad)}</span>`;
      b.addEventListener('click', () => { irA(i, true); });
      dotsWrap.appendChild(b);
      return b;
    });

    // Con muchas fotos: puntos compactos y, en móvil, contador "3 / 19"
    const contador = document.createElement('span');
    contador.className = 'hero__contador';
    contador.setAttribute('aria-hidden', 'true');
    dotsWrap.appendChild(contador);
    if (slides.length > 8) hero.classList.add('hero--muchas');

    // Las slides inactivas quedan ocultas para lectores de pantalla
    const marcar = () => {
      slides.forEach((s, i) => {
        const activa = i === actual;
        s.setAttribute('aria-hidden', activa ? 'false' : 'true');
        dots[i].setAttribute('aria-current', activa ? 'true' : 'false');
      });
      contador.textContent = `${actual + 1} / ${slides.length}`;
    };

    // Barra de progreso: al terminar su animación pasa a la siguiente slide
    const reiniciarProgreso = () => {
      barra.classList.remove('is-running');
      void barra.offsetWidth; // fuerza reflow para reiniciar la animación
      if (autoplayActivo() && !pausadoPorUsuario) barra.classList.add('is-running');
    };
    barra.addEventListener('animationend', () => { if (!estaPausado()) irA(actual + 1, false); });

    function irA(indice, manual) {
      const nuevo = (indice + slides.length) % slides.length;
      if (nuevo === actual) { reiniciarProgreso(); return; }
      const anterior = slides[actual];
      cargarSlide(slides[nuevo]);
      anterior.classList.remove('is-active');
      anterior.classList.add('is-leaving');
      setTimeout(() => anterior.classList.remove('is-leaving'), 1300);
      slides[nuevo].classList.add('is-active');
      actual = nuevo;
      marcar();
      reiniciarProgreso();
      // Anuncio para lectores de pantalla solo cuando el cambio lo hace la persona
      if (manual) anuncio.textContent = `${(slides[nuevo].dataset.titulo || slides[nuevo].dataset.ciudad)}, ${nuevo + 1} de ${slides.length}`;
      cargarSlide(slides[(nuevo + 1) % slides.length]);
    }

    // Pausa / reanudación
    const estaPausado = () => pausadoPorUsuario || motivosPausa.size > 0 || !autoplayActivo();
    const aplicarPausa = () => {
      const pausado = estaPausado();
      hero.classList.toggle('is-paused', pausado);
      // Con autoplay en marcha el contenedor no anuncia cambios (patrón WAI-ARIA)
      contSlides.setAttribute('aria-live', pausado ? 'polite' : 'off');
    };
    const pausar = (motivo) => { motivosPausa.add(motivo); aplicarPausa(); };
    const reanudar = (motivo) => { motivosPausa.delete(motivo); aplicarPausa(); };

    hero.addEventListener('mouseenter', () => pausar('hover'));
    hero.addEventListener('mouseleave', () => reanudar('hover'));
    hero.addEventListener('focusin', () => pausar('foco'));
    hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget)) reanudar('foco'); });
    document.addEventListener('visibilitychange', () => { document.hidden ? pausar('oculta') : reanudar('oculta'); });

    btnPausa.addEventListener('click', () => {
      pausadoPorUsuario = !pausadoPorUsuario;
      btnPausa.setAttribute('aria-pressed', String(pausadoPorUsuario));
      btnPausa.setAttribute('aria-label', pausadoPorUsuario ? 'Reanudar carrusel' : 'Pausar carrusel');
      if (!pausadoPorUsuario) reiniciarProgreso();
      aplicarPausa();
    });

    btnPrev.addEventListener('click', () => irA(actual - 1, true));
    btnNext.addEventListener('click', () => irA(actual + 1, true));

    // Teclado: ← → cuando el foco está dentro del carrusel
    hero.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); irA(actual - 1, true); }
      if (e.key === 'ArrowRight') { e.preventDefault(); irA(actual + 1, true); }
    });

    // Deslizamiento táctil
    let x0 = null; let y0 = null;
    hero.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; pausar('touch'); }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) irA(actual + (dx < 0 ? 1 : -1), true);
      x0 = null;
      reanudar('touch');
    }, { passive: true });

    // Movimiento reducido: sin autoplay ni zoom
    const configurarMovimiento = () => {
      btnPausa.hidden = !autoplayActivo();
      reiniciarProgreso();
      aplicarPausa();
    };
    reduceMotion.addEventListener('change', configurarMovimiento);

    marcar();
    configurarMovimiento();
  })();

  /* ---------- 4. APARICIÓN Y CONTADORES ---------- */
  const animarContador = (el) => {
    const final = parseInt(el.dataset.contador, 10);
    if (reduceMotion.matches || !final) { el.textContent = final.toLocaleString('es-PE'); return; }
    const duracion = 1600;
    const inicio = performance.now();
    const paso = (t) => {
      const p = Math.min((t - inicio) / duracion, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(final * eased).toLocaleString('es-PE');
      if (p < 1) requestAnimationFrame(paso);
    };
    el.textContent = '0';
    requestAnimationFrame(paso);
  };

  if ('IntersectionObserver' in window) {
    const obsReveal = new IntersectionObserver((entradas, obs) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-visible');
        $$('[data-contador]', en.target).forEach(animarContador);
        obs.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    $$('[data-reveal]').forEach((el) => obsReveal.observe(el));
  } else {
    $$('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- 5. MAPA: CHIPS ↔ PUNTOS ---------- */
  const chips = $$('.chip[data-punto]');
  const puntos = $$('.punto[data-punto]');
  const resaltar = (id) => {
    chips.forEach((c) => c.classList.toggle('is-activo', c.dataset.punto === id));
    puntos.forEach((p) => p.classList.toggle('is-activo', p.dataset.punto === id));
  };
  chips.forEach((chip) => {
    chip.setAttribute('aria-pressed', 'false');
    chip.addEventListener('mouseenter', () => resaltar(chip.dataset.punto));
    chip.addEventListener('focus', () => resaltar(chip.dataset.punto));
    chip.addEventListener('mouseleave', () => { if (chip.getAttribute('aria-pressed') !== 'true') resaltar(null); });
    chip.addEventListener('blur', () => { if (chip.getAttribute('aria-pressed') !== 'true') resaltar(null); });
    chip.addEventListener('click', () => {
      const activo = chip.getAttribute('aria-pressed') === 'true';
      chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
      chip.setAttribute('aria-pressed', String(!activo));
      resaltar(activo ? null : chip.dataset.punto);
    });
  });

  /* ---------- 6. LÍNEA DE TIEMPO (se llena al hacer scroll) ---------- */
  const timeline = $('.timeline');
  if (timeline) {
    let pendiente = false;
    const actualizarTimeline = () => {
      pendiente = false;
      const r = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const progreso = Math.min(Math.max((vh * 0.65 - r.top) / r.height, 0), 1);
      timeline.style.setProperty('--progreso', progreso.toFixed(3));
    };
    window.addEventListener('scroll', () => {
      if (!pendiente) { pendiente = true; requestAnimationFrame(actualizarTimeline); }
    }, { passive: true });
    actualizarTimeline();
  }

  /* ---------- 7. GALERÍA CON LIGHTBOX ---------- */
  const lightbox = $('#lightbox');
  const itemsGaleria = $$('.galeria__item');
  if (lightbox && itemsGaleria.length && typeof lightbox.showModal === 'function') {
    const lbImg = $('.lightbox__img', lightbox);
    const lbCap = $('.lightbox__caption', lightbox);
    let iLb = 0; let origen = null;
    const mostrar = (i) => {
      iLb = (i + itemsGaleria.length) % itemsGaleria.length;
      const it = itemsGaleria[iLb];
      lbImg.src = it.dataset.full;
      lbImg.alt = it.querySelector('img').alt;
      lbCap.textContent = `${it.dataset.caption} · ${iLb + 1} de ${itemsGaleria.length}`;
    };
    itemsGaleria.forEach((it, i) => it.addEventListener('click', () => {
      origen = it; mostrar(i); lightbox.showModal();
    }));
    $('.lightbox__cerrar', lightbox).addEventListener('click', () => lightbox.close());
    $('.lightbox__prev', lightbox).addEventListener('click', () => mostrar(iLb - 1));
    $('.lightbox__next', lightbox).addEventListener('click', () => mostrar(iLb + 1));
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') mostrar(iLb - 1);
      if (e.key === 'ArrowRight') mostrar(iLb + 1);
    });
    // Cerrar al hacer clic en el fondo
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('close', () => { if (origen) origen.focus(); });
  }

  /* ---------- 8. FORMULARIOS → WHATSAPP ---------- */
  const mostrarError = (campo, idError, mensaje) => {
    const err = document.getElementById(idError);
    if (err) err.textContent = mensaje || '';
    if (campo) {
      if (mensaje) campo.setAttribute('aria-invalid', 'true');
      else campo.removeAttribute('aria-invalid');
    }
    return !mensaje;
  };
  const limpiarTel = (v) => v.replace(/\D/g, '').replace(/^51(?=9\d{8}$)/, '');

  // Los botones de "caminos" preseleccionan el interés en el formulario
  $$('[data-interes]').forEach((a) => a.addEventListener('click', () => {
    const radio = document.querySelector(`#formulario-unete input[name="interes"][value="${a.dataset.interes}"]`);
    if (radio) radio.checked = true;
    setTimeout(() => { const n = $('#u-nombre'); if (n) n.focus({ preventScroll: true }); }, 500);
  }));

  // Ciudad "Otra" → muestra campo de texto
  const selCiudad = $('#u-ciudad');
  const campoOtra = $('.campo--otra');
  if (selCiudad && campoOtra) {
    selCiudad.addEventListener('change', () => {
      campoOtra.hidden = selCiudad.value !== 'Otra';
      $('#u-ciudad-otra').required = !campoOtra.hidden;
    });
  }

  const abrirWhatsApp = (form, texto) => {
    const url = waUrl(texto);
    // Sin "noopener" en window.open (haría que devuelva null); se corta la referencia a mano
    const ventana = window.open(url, '_blank');
    if (ventana) ventana.opener = null;
    const estado = $('.form__estado', form);
    if (estado) {
      estado.innerHTML = ventana
        ? '¡Listo! Se abrió WhatsApp con tu mensaje. Solo falta que lo envíes.'
        : `Si WhatsApp no se abrió, <a href="${url}" target="_blank" rel="noopener">toca aquí para enviarlo</a>.`;
    }
  };

  // Formulario de compra de entrada (portada)
  const fInv = $('#formulario-invitacion');
  if (fInv) {
    fInv.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = fInv.elements;
      let ok = mostrarError(f.nombre, 'inv-nombre-error', f.nombre.value.trim().length < 3 ? 'Escribe tu nombre (mínimo 3 letras).' : '');
      const tel = limpiarTel(f.whatsapp.value);
      ok = mostrarError(f.whatsapp, 'inv-whatsapp-error', !/^9\d{8}$/.test(tel) ? 'Ingresa un celular válido de 9 dígitos que empiece con 9.' : '') && ok;
      ok = mostrarError(f.ciudad, 'inv-ciudad-error', !f.ciudad.value ? 'Elige tu ciudad.' : '') && ok;
      ok = mostrarError(f.entrada, 'inv-entrada-error', !f.entrada.value ? 'Elige tu entrada.' : '') && ok;
      ok = mostrarError(f.privacidad, 'inv-privacidad-error', !f.privacidad.checked ? 'Debes aceptar el aviso de privacidad.' : '') && ok;
      if (!ok) { fInv.querySelector('[aria-invalid="true"]').focus(); return; }
      track('generate_lead', { formulario: 'compra_entrada', entrada: f.entrada.value, ciudad: f.ciudad.value });
      abrirWhatsApp(fInv, [
        '¡Hola! Quiero comprar mi entrada para la Confluencia de Liderazgo (26, 27 y 28 de marzo de 2027, Pichanaki).',
        '',
        `• Nombre: ${f.nombre.value.trim()}`,
        `• WhatsApp: +51 ${tel}`,
        `• Ciudad: ${f.ciudad.value}`,
        `• Entrada: ${f.entrada.value}`
      ].join('\n'));
    });
  }

  // Formulario "Quiero ser parte"
  const fUnete = $('#formulario-unete');
  if (fUnete) {
    const validarUnete = () => {
      const f = fUnete.elements;
      let ok = true;
      const nombre = f.nombre.value.trim();
      ok = mostrarError(f.nombre, 'u-nombre-error', nombre.length < 3 ? 'Escribe tu nombre (mínimo 3 letras).' : '') && ok;
      const tel = limpiarTel(f.whatsapp.value);
      ok = mostrarError(f.whatsapp, 'u-whatsapp-error', !/^9\d{8}$/.test(tel) ? 'Ingresa un celular válido de 9 dígitos que empiece con 9.' : '') && ok;
      ok = mostrarError(f.ciudad, 'u-ciudad-error', !f.ciudad.value ? 'Elige tu ciudad.' : '') && ok;
      if (f.ciudad.value === 'Otra') {
        ok = mostrarError(f.ciudadOtra, 'u-ciudad-otra-error', f.ciudadOtra.value.trim().length < 2 ? 'Escribe el nombre de tu ciudad.' : '') && ok;
      } else mostrarError(f.ciudadOtra, 'u-ciudad-otra-error', '');
      const interes = fUnete.querySelector('input[name="interes"]:checked');
      ok = mostrarError(null, 'u-interes-error', !interes ? 'Elige una opción.' : '') && ok;
      ok = mostrarError(f.privacidad, 'u-privacidad-error', !f.privacidad.checked ? 'Debes aceptar el aviso de privacidad.' : '') && ok;
      return ok;
    };
    fUnete.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validarUnete()) {
        const primero = fUnete.querySelector('[aria-invalid="true"]') || fUnete.querySelector('input[name="interes"]');
        if (primero) primero.focus();
        return;
      }
      const f = fUnete.elements;
      const ciudad = f.ciudad.value === 'Otra' ? f.ciudadOtra.value.trim() : f.ciudad.value;
      const interes = fUnete.querySelector('input[name="interes"]:checked').value === 'cliente' ? 'ser cliente' : 'emprender';
      const lineas = [
        '¡Hola! Quiero ser parte de Confluencia de Liderazgo.',
        '',
        `• Nombre: ${f.nombre.value.trim()}`,
        `• WhatsApp: +51 ${limpiarTel(f.whatsapp.value)}`,
        `• Ciudad: ${ciudad}`,
        `• Me interesa: ${interes}`
      ];
      if (f.origen.value) lineas.push(`• Los conocí por: ${f.origen.value}`);
      track('generate_lead', { formulario: 'quiero_ser_parte', ciudad });
      abrirWhatsApp(fUnete, lineas.join('\n'));
    });
  }

  // Formulario de contacto general
  const fContacto = $('#formulario-contacto');
  if (fContacto) {
    fContacto.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = fContacto.elements;
      let ok = mostrarError(f.nombre, 'c-nombre-error', f.nombre.value.trim().length < 3 ? 'Escribe tu nombre (mínimo 3 letras).' : '');
      ok = mostrarError(f.mensaje, 'c-mensaje-error', f.mensaje.value.trim().length < 10 ? 'Cuéntanos un poco más (mínimo 10 caracteres).' : '') && ok;
      ok = mostrarError(f.privacidad, 'c-privacidad-error', !f.privacidad.checked ? 'Debes aceptar el aviso de privacidad.' : '') && ok;
      if (!ok) { fContacto.querySelector('[aria-invalid="true"]').focus(); return; }
      track('generate_lead', { formulario: 'contacto' });
      abrirWhatsApp(fContacto, `¡Hola! Soy ${f.nombre.value.trim()}.\n\n${f.mensaje.value.trim()}`);
    });
  }

  // Quitar el error en cuanto la persona corrige el campo
  $$('.form').forEach((form) => form.addEventListener('input', (e) => {
    const campo = e.target;
    if (campo.getAttribute('aria-invalid') === 'true') {
      const idErr = (campo.getAttribute('aria-describedby') || '').split(' ').find((id) => id.endsWith('-error'));
      mostrarError(campo, idErr, '');
    }
    if (campo.name === 'interes') mostrarError(null, 'u-interes-error', '');
  }));


  /* ---------- 10. ASESOR CONFLUENCIA (chat guiado) ---------- */
  (function asesor() {
    const raiz = $('#asesor');
    if (!raiz) return;
    const boton = $('.wa-flotante', raiz);
    const panel = $('#asesor-panel');
    const saludo = $('.asesor__saludo', raiz);
    const badge = $('.wa-flotante__badge', raiz);
    const log = $('.asesor__mensajes', panel);
    const opciones = $('.asesor__opciones', panel);
    const form = $('.asesor__form', panel);
    const input = $('#asesor-input');
    let iniciado = false;
    let ocupado = false;

    // El enlace pasa a comportarse como botón que abre el chat
    boton.setAttribute('role', 'button');
    boton.setAttribute('aria-controls', 'asesor-panel');
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-label', 'Abrir chat con el Asesor Confluencia');
    $('.asesor__saludo-msg', raiz).textContent = ASESOR.burbuja;

    const esperar = (ms) => new Promise((r) => setTimeout(r, reduceMotion.matches ? 0 : ms));
    const bajar = () => requestAnimationFrame(() => { log.scrollTop = log.scrollHeight; });

    const burbuja = (texto, quien = 'bot') => {
      const el = document.createElement('div');
      el.className = `msg msg--${quien}`;
      el.textContent = texto;
      log.appendChild(el);
      bajar();
      return el;
    };
    // Mensaje del bot con indicador "escribiendo…"
    const botDice = async (texto) => {
      const typing = document.createElement('div');
      typing.className = 'msg msg--bot msg--escribiendo';
      typing.setAttribute('aria-hidden', 'true');
      typing.innerHTML = '<span></span><span></span><span></span>';
      log.appendChild(typing); bajar();
      await esperar(Math.min(500 + texto.length * 12, 1400));
      typing.remove();
      return burbuja(texto, 'bot');
    };
    const ctaWhatsApp = (burbujaBot, mensaje, etiqueta = ASESOR.cta) => {
      const a = document.createElement('a');
      a.className = 'btn btn--whatsapp msg__cta';
      a.href = waUrl(mensaje);
      a.target = '_blank';
      a.rel = 'noopener';
      a.innerHTML = `<svg aria-hidden="true"><use href="#i-whatsapp"/></svg>${etiqueta}`;
      burbujaBot.appendChild(a);
      bajar();
    };
    const mostrarOpciones = (lista) => {
      opciones.innerHTML = '';
      lista.forEach((op) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'asesor__opcion';
        b.textContent = op.texto;
        b.addEventListener('click', () => elegir(op));
        opciones.appendChild(b);
      });
      bajar(); // las opciones cambian el alto de la conversación
    };

    async function elegir(op) {
      if (ocupado) return;
      if (!op.volver) track('asesor_opcion', { opcion: op.texto });
      ocupado = true;
      opciones.innerHTML = '';
      burbuja(op.texto, 'user');
      if (op.volver) { await botDice(ASESOR.saludo[ASESOR.saludo.length - 1]); mostrarOpciones(ASESOR.opciones); ocupado = false; return; }
      const b = await botDice(op.respuesta);
      if (op.sub) { mostrarOpciones([...op.sub, { texto: ASESOR.volver, volver: true }]); ocupado = false; return; }
      if (op.wa) ctaWhatsApp(b, op.wa, op.cta); else input.focus();
      mostrarOpciones([{ texto: ASESOR.volver, volver: true }]);
      ocupado = false;
    }

    async function iniciar() {
      iniciado = true;
      ocupado = true;
      for (const t of ASESOR.saludo) await botDice(t);
      mostrarOpciones(ASESOR.opciones);
      ocupado = false;
      const primera = $('.asesor__opcion', opciones);
      if (primera && panel.contains(document.activeElement)) primera.focus();
    }

    const ocultarSaludo = () => {
      saludo.hidden = true;
      badge.hidden = true;
      try { sessionStorage.setItem('asesor-saludo', '1'); } catch (e) { /* sin almacenamiento */ }
    };

    const abrir = () => {
      track('asesor_abrir');
      ocultarSaludo();
      panel.hidden = false;
      raiz.classList.add('is-abierto');
      boton.setAttribute('aria-expanded', 'true');
      boton.setAttribute('aria-label', 'Cerrar chat con el Asesor Confluencia');
      $('.asesor__cerrar', panel).focus();
      if (!iniciado) iniciar();
    };
    const cerrar = (devolverFoco = true) => {
      panel.hidden = true;
      raiz.classList.remove('is-abierto');
      boton.setAttribute('aria-expanded', 'false');
      boton.setAttribute('aria-label', 'Abrir chat con el Asesor Confluencia');
      if (devolverFoco) boton.focus();
    };

    boton.addEventListener('click', (e) => {
      e.preventDefault();
      panel.hidden ? abrir() : cerrar();
    });
    boton.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); boton.click(); } });
    $('.asesor__cerrar', panel).addEventListener('click', () => cerrar());
    $('.asesor__saludo-abrir', raiz).addEventListener('click', abrir);
    $('.asesor__saludo-cerrar', raiz).addEventListener('click', ocultarSaludo);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) cerrar(); });
    // Clic fuera del chat lo cierra (composedPath sirve aunque el botón pulsado ya no exista)
    document.addEventListener('click', (e) => { if (!panel.hidden && !e.composedPath().includes(raiz)) cerrar(false); });

    // Mensaje libre → WhatsApp
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const texto = input.value.trim();
      if (!texto) { input.focus(); return; }
      input.value = '';
      burbuja(texto, 'user');
      const url = waUrl(`¡Hola! ${texto}`);
      const ventana = window.open(url, '_blank');
      if (ventana) ventana.opener = null;
      const b = await botDice(ASESOR.despedida);
      if (!ventana) ctaWhatsApp(b, `¡Hola! ${texto}`);
    });

    // Saludo automático, una sola vez por sesión
    let yaSaludo = false;
    try { yaSaludo = sessionStorage.getItem('asesor-saludo') === '1'; } catch (e) { /* sin almacenamiento */ }
    if (!yaSaludo) {
      setTimeout(() => {
        if (!panel.hidden) return;
        saludo.hidden = false;
        badge.hidden = false;
      }, ASESOR.demoraBurbuja);
    }
  })();

  /* ---------- 11. VIDEOS RECIENTES DE TIKTOK ----------
     El reproductor oficial de TikTok muestra siempre los últimos videos del perfil.
     Se carga cuando la sección está por aparecer, para no frenar la portada. */
  const tiktok = $('#tiktok-recientes');
  if (tiktok) {
    const cargarTikTok = () => {
      if (document.querySelector('script[src*="tiktok.com/embed.js"]')) return;
      const sc = document.createElement('script');
      sc.src = 'https://www.tiktok.com/embed.js';
      sc.async = true;
      document.body.appendChild(sc);
    };
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((en) => {
        if (en.some((e) => e.isIntersecting)) { cargarTikTok(); obs.disconnect(); }
      }, { rootMargin: '600px 0px' });
      obs.observe(tiktok);
    } else cargarTikTok();
  }

  /* ---------- 12. CTA DE COMPRA ----------
     - Botones "Compra tu entrada": en escritorio la tarjeta está a la vista, así que
       sube a la portada y pone el cursor en el primer campo.
     - Móvil/tablet: barra fija que aparece al pasar la portada y se oculta cuando
       el formulario está en pantalla. */
  const cardInv = $('#invitacion');
  const nombreInv = $('#inv-nombre');
  $$('a[href="#invitacion"]').forEach((a) => a.addEventListener('click', (e) => {
    if (!cardInv || !nombreInv) return;
    if (getComputedStyle(cardInv).position === 'absolute') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      setTimeout(() => nombreInv.focus({ preventScroll: true }), reduceMotion.matches ? 0 : 450);
    } else {
      setTimeout(() => nombreInv.focus({ preventScroll: true }), 600);
    }
  }));
  const barra = $('#cta-movil');
  const heroEl = $('#carrusel');
  if (barra && heroEl && cardInv && 'IntersectionObserver' in window) {
    let heroVisible = true; let cardVisible = false;
    const actualizar = () => {
      const mostrar = !heroVisible && !cardVisible;
      barra.classList.toggle('is-visible', mostrar);
      barra.setAttribute('aria-hidden', String(!mostrar));
      $('a', barra).tabIndex = mostrar ? 0 : -1;
      document.body.classList.toggle('cta-movil-on', mostrar);
    };
    new IntersectionObserver((en) => { heroVisible = en[0].isIntersecting; actualizar(); }, { threshold: 0.15 }).observe(heroEl);
    new IntersectionObserver((en) => { cardVisible = en[0].isIntersecting; actualizar(); }).observe(cardInv);
  }

  /* ---------- 13. CUENTA REGRESIVA AL EVENTO (26 de marzo de 2027, hora de Perú) ---------- */
  const cuenta = $('#cuenta-regresiva');
  if (cuenta) {
    const inicio = new Date('2027-03-26T09:00:00-05:00');
    const dias = Math.ceil((inicio - new Date()) / 86400000);
    if (dias > 0) {
      $('[data-cuenta]', cuenta).textContent = dias;
      cuenta.hidden = false;
    }
  }

  /* ---------- 9. ENLACES DE WHATSAPP CON MENSAJE PREDEFINIDO ---------- */
  $$('[data-wa-mensaje]').forEach((a) => {
    const msg = WHATSAPP_MENSAJES[a.dataset.waMensaje];
    a.href = msg ? waUrl(msg) : `https://wa.me/${WHATSAPP_NUMERO}`;
  });
})();
