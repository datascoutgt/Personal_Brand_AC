/* =====================================================================
   Fondo de fotos en movimiento para la portada (hero). JS puro, sin librerías.

   Se activa en cualquier elemento con el atributo data-fondo-fotos:

     <div class="panel" data-fondo-fotos
          data-carpetas="portada"      carpetas dentro de assets/fotos/, en orden de preferencia
          data-duracion="5500"         milisegundos que se ve cada foto
          data-transicion="1300"       milisegundos de la disolvencia entre fotos
          data-max="12">               cuántas fotos buscar como máximo

   Las fotos se llaman foto-1.jpg, foto-2.jpg, ... (también .jpeg, .webp, .png)
   y se leen en orden hasta el primer número que falte.

   Para usar una lista fija en vez de carpeta, ponga las rutas separadas por coma:
     data-fotos="../assets/fotos/portada/charla.jpg, ../assets/fotos/portada/taller.jpg"

   Si el elemento tiene un hijo con la clase ff-respaldo (por ejemplo un fondo
   ilustrado), se ve mientras no haya fotos y se desvanece cuando llegan.
   ===================================================================== */
(function () {
  var EXT = ['jpg', 'jpeg', 'webp', 'png'];
  // carpeta de fotos relativa a este script (assets/js/ -> assets/fotos/), sirve desde cualquier página
  var RAIZ = new URL('../fotos/', (document.currentScript && document.currentScript.src) || location.href).href;
  var MOVS = ['', 'm-b', 'm-c', 'm-d']; // cuatro direcciones de paneo que se alternan

  // prueba todas las extensiones a la vez; ok(src) con la primera que cargue, no() si ninguna
  function probar(base, ok, no) {
    var pend = EXT.length, hecho = false;
    EXT.forEach(function (e) {
      var img = new Image();
      img.onload = function () { if (!hecho) { hecho = true; ok(img.src); } };
      img.onerror = function () { if (--pend === 0 && !hecho) no(); };
      img.src = base + '.' + e;
    });
  }

  function iniciar(hero) {
    var duracion = Math.max(2500, +hero.dataset.duracion || 5500);
    var transicion = Math.min(duracion - 500, Math.max(300, +hero.dataset.transicion || 1300));
    var max = +hero.dataset.max || 12;
    hero.style.setProperty('--ff-trans', transicion + 'ms');
    hero.style.setProperty('--ff-mov', (duracion + transicion + 300) + 'ms');

    // capas: fotos y velo, justo encima del fondo de respaldo y debajo del texto
    var capa = document.createElement('div'); capa.className = 'ff-capa'; capa.setAttribute('aria-hidden', 'true');
    var velo = document.createElement('div'); velo.className = 'ff-velo'; velo.setAttribute('aria-hidden', 'true');
    var resp = hero.querySelector('.ff-respaldo');
    var ref = resp ? resp.nextSibling : hero.firstChild;
    hero.insertBefore(capa, ref); hero.insertBefore(velo, ref);

    // controles
    var ctrl = document.createElement('div'); ctrl.className = 'ff-ctrl'; ctrl.hidden = true;
    var puntos = document.createElement('div'); puntos.style.display = 'flex';
    var pausa = document.createElement('button'); pausa.type = 'button'; pausa.className = 'ff-pausa';
    pausa.setAttribute('aria-pressed', 'false'); pausa.setAttribute('aria-label', 'Pausar fotos');
    pausa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3.6"/><path class="r" d="M7 5l12 7-12 7z" fill="currentColor"/></svg>';
    ctrl.appendChild(puntos); ctrl.appendChild(pausa); hero.appendChild(ctrl);
    hero.style.setProperty('--ff-dur', duracion + 'ms');

    var fotos = [], botones = [], actual = -1, timer = null;
    var pausadoUsuario = false, oculto = false, inicio = 0, restante = duracion;

    function detenido() { return pausadoUsuario || oculto; }
    function programar(ms) {
      clearTimeout(timer);
      inicio = Date.now(); restante = ms;
      if (!detenido() && fotos.length > 1) timer = setTimeout(function () { ir((actual + 1) % fotos.length); }, ms);
    }
    function congelar() { clearTimeout(timer); restante = Math.max(0, restante - (Date.now() - inicio)); }
    function actualizarPausa() { hero.classList.toggle('ff-pausado', detenido()); }

    function ir(n) {
      var prev = fotos[actual], sig = fotos[n];
      if (prev && prev !== sig) {
        prev.classList.remove('activa'); prev.classList.add('sale');
        setTimeout(function () { if (!prev.classList.contains('activa')) prev.classList.remove('sale'); }, transicion + 100);
      }
      actual = n;
      // reinicia el movimiento desde scale(1) mientras la foto aún es invisible
      sig.classList.remove('activa', 'sale'); void sig.offsetWidth; sig.classList.add('activa');
      botones.forEach(function (b, k) {
        b.setAttribute('aria-current', k === n ? 'true' : 'false');
        var barra = b.firstChild; barra.style.animation = 'none'; void barra.offsetWidth; barra.style.animation = '';
      });
      programar(duracion);
    }

    pausa.addEventListener('click', function () {
      pausadoUsuario = !pausadoUsuario;
      pausa.setAttribute('aria-pressed', String(pausadoUsuario));
      pausa.setAttribute('aria-label', pausadoUsuario ? 'Reanudar fotos' : 'Pausar fotos');
      if (pausadoUsuario) congelar(); else if (!oculto) programar(restante);
      actualizarPausa();
    });
    // si la pestaña no se ve, no avanza (y retoma donde quedó)
    document.addEventListener('visibilitychange', function () {
      var antes = detenido(); oculto = document.hidden;
      if (!antes && detenido()) congelar(); else if (antes && !detenido()) programar(restante);
      actualizarPausa();
    });

    function agregar(src) {
      var d = document.createElement('div');
      d.className = 'ff-foto ' + MOVS[fotos.length % MOVS.length];
      d.style.backgroundImage = 'url("' + src + '")';
      capa.appendChild(d); fotos.push(d);
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ff-punto';
      b.setAttribute('aria-label', 'Ver foto ' + fotos.length); b.setAttribute('aria-current', 'false');
      b.innerHTML = '<i></i>';
      var k = fotos.length - 1;
      b.addEventListener('click', function () { if (k !== actual) ir(k); });
      puntos.appendChild(b); botones.push(b);
      if (fotos.length === 1) { hero.classList.add('ff-con-fotos'); ir(0); }
      else { ctrl.hidden = false; if (fotos.length === 2 && !timer) { var ya = Date.now() - inicio; programar(Math.max(300, duracion - ya)); inicio -= ya; } }
    }

    // lista fija
    var lista = (hero.dataset.fotos || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (lista.length) {
      (function sig(i) {
        if (i >= lista.length) return;
        var img = new Image();
        img.onload = function () { agregar(img.src); sig(i + 1); };
        img.onerror = function () { sig(i + 1); };
        img.src = lista[i];
      })(0);
      return;
    }

    // carpetas numeradas: usa la primera carpeta que tenga foto-1
    var carpetas = (hero.dataset.carpetas || 'portada').split(/\s+/).filter(Boolean);
    (function carpeta(c) {
      if (c >= carpetas.length) return;
      (function sig(n) {
        if (n > max) return;
        probar(RAIZ + carpetas[c] + '/foto-' + n, function (src) { agregar(src); sig(n + 1); }, function () { if (n === 1) carpeta(c + 1); });
      })(1);
    })(0);
  }

  document.querySelectorAll('[data-fondo-fotos]').forEach(iniciar);
})();
