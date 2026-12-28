(function () {

    /* ============== 3 WEBS REALES E INTERACTIVAS POR RUBRO ============== */
    let restCartCount = 1;
    let restCartTotal = 115;
    let clinicaSelectedSlot = 'Hoy 4:30 pm';

    function renderRestauranteDemo() {
      return `
        <div class="demo-rest">
          <div class="dr-nav">
            <div class="dr-logo">Brasa<span>&amp;</span>Selva</div>
            <div class="dr-links">
              <span>Carta</span><span>Combos</span><span>Reservas</span><span>Ubicación</span>
            </div>
            <span class="dr-btn-wa">Pedir ahora</span>
          </div>

          <div class="dr-hero">
            <div>
              <div class="dr-badge">DISEÑO DE EJEMPLO · TARAPOTO &amp; MORALES</div>
              <h2>Parrillas al carbón y pollos a la brasa directo a tu mesa.</h2>
              <p>Carta digital con fotos reales, delivery y pedidos por WhatsApp atendidos 24/7.</p>
              <div class="st34">
                <span class="st35 dr-btn-wa">Ver carta completa →</span>
                <span class="st36">Reservar mesa</span>
              </div>
            </div>
            <div class="dr-hero-photo">
              <img src="assets/imagenes/paginas-web/1555939594-58d7cb561ad1-700.jpg" alt="Parrilla al carbón" />
              <div class="dr-photo-tag">🔥 Abierto hoy hasta 11:30 pm</div>
            </div>
          </div>

          <div class="dr-menu-sec">
            <div class="dr-sec-head">
              <h3>Los más pedidos hoy</h3>
              <span class="st37">Toca + para probar pedido</span>
            </div>
            <div class="dr-dishes">
              <div class="dr-dish">
                <div class="dr-dish-img"><img src="assets/imagenes/paginas-web/1544025162-d76694265947-450.jpg" alt="Parrilla Familiar" /></div>
                <div class="dr-dish-body">
                  <strong>Parrilla Familiar</strong>
                  <span>Bife, chuleta, chorizo y papas</span>
                  <div class="dr-dish-foot">
                    <span class="dr-price">S/ 115</span>
                    <button class="dr-add" data-onclick="a16">+ Pedir</button>
                  </div>
                </div>
              </div>
              <div class="dr-dish">
                <div class="dr-dish-img"><img src="assets/imagenes/paginas-web/1598103442097-8b74394b95c6-450.jpg" alt="Pollo a la brasa" /></div>
                <div class="dr-dish-body">
                  <strong>Combo Brasa Entero</strong>
                  <span>Pollo + papas + ensalada + chicha</span>
                  <div class="dr-dish-foot">
                    <span class="dr-price">S/ 68</span>
                    <button class="dr-add" data-onclick="a17">+ Pedir</button>
                  </div>
                </div>
              </div>
              <div class="dr-dish">
                <div class="dr-dish-img"><img src="assets/imagenes/paginas-web/1529193591184-b1d58069ecdd-450.jpg" alt="Costillas BBQ" /></div>
                <div class="dr-dish-body">
                  <strong>Costillas a la Brasa</strong>
                  <span>Salsa artesanal + plátanos</span>
                  <div class="dr-dish-foot">
                    <span class="dr-price">S/ 46</span>
                    <button class="dr-add" data-onclick="a18">+ Pedir</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="dr-cart-bar">
              <span id="drCartText">🛒 ${restCartCount} plato(s) en tu pedido · Total S/ ${restCartTotal}</span>
              <span class="st38">Enviar a WhatsApp →</span>
            </div>
          </div>
        </div>
      `;
    }

    function addRestItem(price) {
      restCartCount++;
      restCartTotal += price;
      const el = document.getElementById('drCartText');
      if (el) el.textContent = `🛒 ${restCartCount} plato(s) en tu pedido · Total S/ ${restCartTotal}`;
    }

    function renderClinicaDemo() {
      return `
        <div class="demo-clinica">
          <div class="dc-nav">
            <div class="dc-logo"><span class="dc-mark">+</span> Vida Sana</div>
            <div class="dc-links">
              <span>Servicios</span><span>Especialistas</span><span>Sedes</span>
            </div>
            <span class="dc-btn-main">Agendar cita</span>
          </div>

          <div class="dc-hero">
            <div>
              <div class="dc-pill">✓ DISEÑO DE EJEMPLO · MEDICINA GENERAL</div>
              <h2>Agenda tu consulta médica en segundos.</h2>
              <p>Servicios, horarios y citas por WhatsApp, todo en un solo lugar.</p>
              <div class="dc-slot-box">
                <div class="st39">Elige un horario disponible (ejemplo):</div>
                <div class="dc-slots">
                  <button class="dc-slot ${clinicaSelectedSlot === 'Hoy 3:00 pm' ? 'active' : ''}" data-onclick="a19">Hoy 3:00 pm</button>
                  <button class="dc-slot ${clinicaSelectedSlot === 'Hoy 4:30 pm' ? 'active' : ''}" data-onclick="a20">Hoy 4:30 pm</button>
                  <button class="dc-slot ${clinicaSelectedSlot === 'Mañana 10:00 am' ? 'active' : ''}" data-onclick="a21">Mañana 10:00 am</button>
                </div>
                <div class="st40">
                  <span class="st41" id="dcChosenTxt">Seleccionado: ${clinicaSelectedSlot}</span>
                  <span class="st42 dc-btn-main">Confirmar por WhatsApp →</span>
                </div>
              </div>
            </div>

            <div class="dc-photo">
              <img src="assets/imagenes/paginas-web/1631217868264-e5b90bb7e133-700.jpg" alt="Atención médica" />
              <div class="dc-doc-float">
                <div><strong>Tu especialista</strong><br/><span>Medicina general</span></div>
                
              </div>
            </div>
          </div>

          <div class="dc-services">
            <div class="st43">
              <strong class="st44">Servicios del consultorio</strong>
              <span class="st45">Atención Kivo IA 24/7</span>
            </div>
            <div class="dc-srv-grid">
              <div class="dc-srv-card">
                <strong>Consulta general</strong>
                <span>Evaluación y orientación</span>
                <b>Agendar</b>
              </div>
              <div class="dc-srv-card">
                <strong>Controles</strong>
                <span>Seguimiento de tu salud</span>
                <b>Agendar</b>
              </div>
              <div class="dc-srv-card">
                <strong>Análisis</strong>
                <span>Indicaciones y entrega</span>
                <b>Consultar</b>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function pickClinicaSlot(slot) {
      clinicaSelectedSlot = slot;
      document.getElementById('siteViewport').innerHTML = renderClinicaDemo();
    }

    function renderEmpresaDemo() {
      return `
        <div class="demo-empresa">
          <div class="de-nav">
            <div class="de-logo"><span class="de-sq"></span> ANDES INGENIERÍA</div>
            <div class="de-links">
              <span>Servicios</span><span>Proyectos</span><span>Certificaciones</span>
            </div>
            <span class="de-btn">Cotizar obra</span>
          </div>

          <div class="de-hero">
            <div class="de-tag">DISEÑO DE EJEMPLO · INGENIERÍA Y OBRAS</div>
            <h2>Ingeniería de precisión para proyectos de empresa.</h2>
            <p>Ejecución llave en mano, supervisión técnica especializada y cumplimiento estricto de cronogramas en la región San Martín.</p>
            <div class="st34">
              <span class="st35 de-btn">Solicitar propuesta →</span>
              <span class="st46">Descargar dossier PDF</span>
            </div>
          </div>

          <div class="de-stats">
            <div class="de-stat"><strong>Servicios</strong><span>Por especialidad</span></div>
            <div class="de-stat"><strong>Proyectos</strong><span>Con fotos y detalle</span></div>
            <div class="de-stat"><strong>Contacto</strong><span>Pide tu propuesta</span></div>
          </div>

          <div class="de-projects">
            <div class="st43">
              <strong class="st47">Portafolio de obras recientes</strong>
              <span class="st48">● Atención por WhatsApp</span>
            </div>
            <div class="de-proj-grid">
              <div class="de-proj-card">
                <div class="de-proj-img"><img src="assets/imagenes/paginas-web/1486406146926-c627a92ad1ab-500.jpg" alt="Edificio corporativo" /></div>
                <div class="de-proj-body">
                  <strong>Centro Empresarial Selva</strong>
                  <span>Estructura y acabados</span>
                </div>
              </div>
              <div class="de-proj-card">
                <div class="de-proj-img"><img src="assets/imagenes/paginas-web/1504307651254-35680f356dfd-500.jpg" alt="Planta industrial" /></div>
                <div class="de-proj-body">
                  <strong>Planta Logística Norte</strong>
                  <span>Nave industrial y oficinas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    const INDUSTRY_META = {
      restaurante: { urlPc: 'https://tunegocio.com', urlMob: 'tunegocio.com', render: renderRestauranteDemo },
      clinica: { urlPc: 'https://tuconsultorio.pe', urlMob: 'tuconsultorio.pe', render: renderClinicaDemo },
      empresa: { urlPc: 'https://tuempresa.com.pe', urlMob: 'tuempresa.com.pe', render: renderEmpresaDemo }
    };

    function setMockIndustry(key, btn) {
      if (btn) {
        btn.parentElement.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      }
      const m = INDUSTRY_META[key];
      document.getElementById('mockUrlPc').textContent = m.urlPc;
      document.getElementById('mockUrlMob').textContent = m.urlMob;
      const vp = document.getElementById('siteViewport');
      vp.innerHTML = m.render();
      vp.scrollTop = 0;
    }

    function setDevice(mode) {
      const frame = document.getElementById('deviceFrame');
      const bPc = document.getElementById('btnDevDesktop');
      const bMob = document.getElementById('btnDevMobile');
      if (mode === 'mobile') {
        frame.classList.add('mobile-mode');
        bMob.classList.add('active');
        bPc.classList.remove('active');
      } else {
        frame.classList.remove('mobile-mode');
        bPc.classList.add('active');
        bMob.classList.remove('active');
      }
    }

    /* ============== PLANES -> COTIZADOR ============== */
    function selectPlanForQuote(planName) {
      const sel = document.getElementById('wqPlan');
      for (let i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === planName) { sel.selectedIndex = i; break; }
      }
      document.getElementById('cotizar').scrollIntoView({ behavior: 'smooth' });
    }

    function toggleMaintQuote() {
      document.getElementById('wqMaint').checked = true;
      document.getElementById('cotizar').scrollIntoView({ behavior: 'smooth' });
    }

    function submitWebQuote(e) {
      e.preventDefault();
      const name = document.getElementById('wqName').value;
      const phone = document.getElementById('wqPhone').value;
      const biz = document.getElementById('wqBiz').value;
      const plan = document.getElementById('wqPlan').value;
      const maint = document.getElementById('wqMaint').checked ? 'Sí (S/ 39/mes)' : 'No por ahora';
      const kivo = document.getElementById('wqKivo').checked ? 'Sí, me interesa conectar Kivo/Logrin' : 'Solo página web por ahora';
      const notes = document.getElementById('wqNotes').value || 'Sin comentarios adicionales';
      const msg = `Hola FlexGo Group, quiero cotizar mi Página Web:\n• Nombre: ${name}\n• WhatsApp: ${phone}\n• Negocio: ${biz}\n• Plan elegido: ${plan}\n• Mantenimiento S/ 39/mes: ${maint}\n• Integración IA/Sistema: ${kivo}\n• Detalle: ${notes}`;
      window.open(`https://wa.me/51917952528?text=${encodeURIComponent(msg)}`, '_blank');
    }

    /* ============== FAQ COMPLETO ============== */
    const WEB_FAQS = [
      ['¿Qué diferencia hay entre una Landing y una Web Pro o Ultra?', 'La Landing Todo Incluido (S/ 600) es una sola página enfocada en presentar tu negocio y convertir visitas rápido hacia WhatsApp o formulario. La Web Pro (S/ 1.100) incluye varias páginas y catálogo o galería; y la Web Ultra (desde S/ 1.800) es un proyecto a medida conectado con Kivo Agentes y Logrin Negocio.'],
      ['¿El precio incluye el dominio y el hosting?', 'Sí. Nuestros planes Todo Incluido contemplan la configuración del dominio (.com o .pe), alojamiento (hosting) y certificado SSL de seguridad durante el primer año. Desde el segundo año, renovar dominio y alojamiento cuesta S/ 250 al año.'],
      ['¿Qué necesito enviarles para empezar?', 'Tu logo, los datos de contacto, fotos de tus productos o local y los textos base de tu negocio. Si aún no tienes textos listos, te ayudamos a redactarlos con enfoque comercial.'],
      ['¿En cuánto tiempo está lista mi web?', 'La Landing Todo Incluido se entrega en 7 días hábiles desde que recibimos tu material. En los planes Web Pro y Web Ultra definimos el cronograma exacto al cotizar según la cantidad de páginas e integraciones.'],
      ['¿Puedo pedir cambios después de publicarla?', 'Sí. Con el plan de mantenimiento opcional de S/ 39 al mes tienes 2 cambios pequeños mensuales, tu web siempre segura (HTTPS) y la gestión a tiempo de la renovación de tu dominio. Sin mantenimiento, cada cambio puntual se cotiza aparte.'],
      ['¿Puedo agregar Kivo Agentes o Logrin a mi web después?', 'Totalmente. Puedes empezar solo con tu página web hoy y sumar Kivo cuando quieras: sin integración (para responder preguntas frecuentes en tu web) o con integración completa a WhatsApp y Logrin Negocio.'],
      ['¿Mi web servirá para anuncios en Facebook, Instagram o TikTok?', 'Sí. Todas nuestras webs se optimizan para cargar rápido desde el celular, recibir tráfico de campañas pagadas y dirigir al visitante a escribirte o agendar con mínima fricción.'],
      ['¿Cómo puedo pagar mi página web?', 'En soles mediante Yape o Plin, o en dólares con PayPal. Se empieza con el 50 % de adelanto y el resto se paga al aprobar el diseño. Te enviamos los datos oficiales por WhatsApp al confirmar tu plan.']
    ];

    document.getElementById('faqList').innerHTML = WEB_FAQS.map((item, i) => `
      <div class="faq-item ${i === 0 ? 'open' : ''}">
        <button class="faq-q" data-onclick="a22">
          <span>${item[0]}</span>
          <span class="faq-plus">+</span>
        </button>
        <div class="faq-a">${item[1]}</div>
      </div>
    `).join('');

    
    function openModal(id) { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }
    function closeMobile() { document.getElementById('mobileDrawer').classList.remove('open'); }

    setMockIndustry('restaurante');
  
/* botones (sin código dentro del HTML) */
const ACCIONES = {
  a0: function (event) { document.getElementById('servicesDropdown').classList.toggle('open') },
  a1: function (event) { openModal('loginModal') },
  a2: function (event) { document.getElementById('mobileDrawer').classList.toggle('open') },
  a3: function (event) { closeMobile() },
  a4: function (event) { setDevice('desktop') },
  a5: function (event) { setDevice('mobile') },
  a6: function (event) { setMockIndustry('restaurante', this) },
  a7: function (event) { setMockIndustry('clinica', this) },
  a8: function (event) { setMockIndustry('empresa', this) },
  a9: function (event) { selectPlanForQuote('Landing Todo Incluido (S/ 600)') },
  a10: function (event) { selectPlanForQuote('Web Pro Todo Incluido (S/ 1.100)') },
  a11: function (event) { selectPlanForQuote('Web Ultra Empresarial (desde S/ 1.800)') },
  a12: function (event) { toggleMaintQuote() },
  a13: function (event) { submitWebQuote(event) },
  a14: function (event) { if(event.target.id==='loginModal') closeModal('loginModal') },
  a15: function (event) { closeModal('loginModal') },
  a16: function (event) { addRestItem(115) },
  a17: function (event) { addRestItem(68) },
  a18: function (event) { addRestItem(46) },
  a19: function (event) { pickClinicaSlot('Hoy 3:00 pm') },
  a20: function (event) { pickClinicaSlot('Hoy 4:30 pm') },
  a21: function (event) { pickClinicaSlot('Mañana 10:00 am') },
  a22: function (event) { this.parentElement.classList.toggle('open') },
};
['click', 'submit'].forEach(function (ev) {
  document.addEventListener(ev, function (e) {
    for (let el = e.target; el && el.getAttribute; el = el.parentElement) {
      const k = el.getAttribute('data-on' + ev);
      if (k) ACCIONES[k].call(el, e);
    }
  });
});
})();
