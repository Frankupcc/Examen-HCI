/**
 * CONECTA SALUD — Arquitectura de Información Interactiva
 * Replica exactamente las 3 pantallas dibujadas a mano, su desplazamiento
 * horizontal progresivo, el menú hamburguesa lateral y flujos de confirmación.
 */

(function () {
  "use strict";

  /* ========================================================================
     1. DEFINICIÓN DE PESTAÑAS E ÍCONOS DEL MUNDO REAL (SEGÚN BOCETOS 1, 2 Y 3)
     ======================================================================== */
  const NAV_ITEMS = [
    {
      id: "organizar",
      label: "Organizar",
      iconPosition: "left",
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <rect x="3" y="4" width="18" height="18" rx="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
              <rect x="7" y="14" width="3" height="3"></rect>
            </svg>`
    },
    {
      id: "notificaciones",
      label: "Notificaciones",
      iconPosition: "right",
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>`
    },
    {
      id: "recordatorios",
      label: "Recordatorios",
      iconPosition: "right",
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
              <circle cx="12" cy="12" r="9"></circle>
              <line x1="12" y1="7.5" x2="12" y2="13"></line>
              <circle cx="12" cy="16.5" r="0.8" fill="currentColor"></circle>
            </svg>`
    },
    {
      id: "buscar",
      label: "Buscar",
      iconPosition: "left",
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="20" y1="20" x2="16.2" y2="16.2"></line>
            </svg>`
    },
    {
      id: "sedes",
      label: "Nuestras Sedes",
      iconPosition: "right",
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <rect x="4" y="3" width="16" height="18" rx="2"></rect>
              <path d="M9 21v-5h6v5"></path>
              <path d="M12 7v4M10 9h4"></path>
            </svg>`
    },
    {
      id: "formulario",
      label: "Único formulario",
      iconPosition: "right",
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <rect x="4" y="3" width="16" height="18" rx="2"></rect>
              <line x1="8" y1="8" x2="16" y2="8"></line>
              <line x1="8" y1="12" x2="16" y2="12"></line>
              <line x1="8" y1="16" x2="12" y2="16"></line>
            </svg>`
    },
    {
      id: "tareas",
      label: "Tareas pendientes y confirmadas",
      iconPosition: "right",
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M9 11l3 3L22 4"></path>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
            </svg>`
    }
  ];

  /* Ventanas exactas de 3 elementos según tus 3 imágenes:
     Posición 0 -> Boceto 1: [Organizar, Notificaciones, Recordatorios] + flecha >
     Posición 1 -> Boceto 2: [Recordatorios, Buscar, Nuestras Sedes] + flecha >
     Posición 2 -> Boceto 3: [Nuestras Sedes, Único formulario, Tareas pendientes y confirmadas] (sin flecha >)
  */
  const NAV_WINDOWS = [
    [0, 1, 2],
    [2, 3, 4],
    [4, 5, 6]
  ];

  /* ========================================================================
     2. ESTADO DE LA APLICACIÓN Y DATOS REALISTAS
     ======================================================================== */
  const state = {
    activeView: "organizar", // Inicia exactamente en la pantalla 1 (Organizar seleccionado)
    navWindowIndex: 0,       // Inicia en el grupo 0 (Boceto 1)
    sidebarExpanded: true,   // Inicia expandido como en el Boceto 1
    scheduleData: null,      // Horario adjuntado por el usuario
    searchQuery: "",
    notifications: [
      {
        id: 1,
        title: "Ventana horaria libre detectada",
        detail: "Tienes disponibilidad mañana entre 13:00 y 14:30 para realizar tu toma de muestra.",
        time: "Hace 15 min",
        read: false
      },
      {
        id: 2,
        title: "Resultados de laboratorio listos",
        detail: "Tu hemograma completo procesado en Sede A ya está disponible para revisión médica.",
        time: "Hoy, 08:40",
        read: false
      },
      {
        id: 3,
        title: "Confirmación de cobertura activa",
        detail: "Tu plan de salud cubre al 100% consultas preventivas este trimestre.",
        time: "Ayer",
        read: true
      }
    ],
    reminders: [
      {
        id: 101,
        title: "Ayuno de 8 horas previo a perfil lipídico",
        when: "Mañana · 07:30 AM",
        active: true
      },
      {
        id: 102,
        title: "Toma de Vitamina D3 (2000 UI) después del almuerzo",
        when: "Todos los días · 14:00 PM",
        active: true
      },
      {
        id: 103,
        title: "Control preventivo odontológico semestral",
        when: "Viernes · 17:15 PM",
        active: false
      }
    ],
    suggestions: [
      {
        id: "sug-1",
        title: "Chequeo Médico Preventivo Integral",
        category: "Medicina General · 45 min",
        desc: "Evaluación clínica completa, control de signos vitales y derivación especializada."
      },
      {
        id: "sug-2",
        title: "Panel de Laboratorio Clínico en Ayunas",
        category: "Diagnóstico · Entrega en 6h",
        desc: "Glucosa, perfil lipídico, hemograma y función renal en cualquiera de nuestras sedes."
      },
      {
        id: "sug-3",
        title: "Evaluación Cardiológica + Electrocardiograma",
        category: "Cardiología · Especialista",
        desc: "Despistaje cardiovascular con lectura inmediata de electrocardiograma en reposo."
      },
      {
        id: "sug-4",
        title: "Consulta Nutricional y Plan Metabólico",
        category: "Nutrición Clínica · Presencial o Virtual",
        desc: "Diseño de alimentación personalizada adaptada a tu horario laboral o personal."
      }
    ],
    sedes: [
      {
        id: "A",
        code: "Sede A",
        name: "Centro Médico Miraflores",
        address: "Av. José Larco 1150, Miraflores",
        hours: "Lun a Sáb: 07:00 – 21:00",
        specialties: "Medicina General, Laboratorio Clínico, Cardiología, Imágenes",
        ratingLabel: "Calificación",
        rating: 4.9,
        reviews: [
          { user: "Mariana Paredes", text: "Atención puntual y médicos muy empáticos en Miraflores." },
          { user: "Jorge Luis Campos", text: "Instalaciones impecables y resultados digitales el mismo día." }
        ]
      },
      {
        id: "B",
        code: "Sede B",
        name: "Policlínico San Isidro",
        address: "Av. Javier Prado Oeste 840, San Isidro",
        hours: "Lun a Sáb: 07:30 – 20:30",
        specialties: "Pediatría, Ginecología, Dermatología, Nutrición",
        ratingLabel: "Clasificación",
        rating: 4.8,
        reviews: [
          { user: "Sofía Valdivia", text: "Excelente coordinación en recepción, cero tiempo de espera." },
          { user: "Andrés Huamán", text: "Muy buena atención en cardiología y toma de muestras." }
        ]
      },
      {
        id: "C",
        code: "Sede C",
        name: "Clínica Ambulatoria San Borja",
        address: "Av. Aviación 2910, San Borja",
        hours: "Lun a Dom: 08:00 – 20:00",
        specialties: "Odontología, Traumatología, Fisioterapia, Medicina Interna",
        ratingLabel: "Clasificación",
        rating: 4.7,
        reviews: [
          { user: "Camila Rojas", text: "Fácil acceso y personal de enfermería sumamente amable." },
          { user: "Diego Salazar", text: "Me ayudaron a ajustar mi cita según mi horario de trabajo." }
        ]
      }
    ],
    tasks: [
      {
        id: "T-301",
        title: "Consulta de Medicina General — Sede A",
        date: "Jueves 10 Dic · 13:30 PM",
        status: "pending"
      },
      {
        id: "T-302",
        title: "Toma de Muestra Laboratorio — Sede B",
        date: "Sábado 12 Dic · 08:15 AM",
        status: "pending"
      },
      {
        id: "T-298",
        title: "Evaluación Nutricional — Sede C",
        date: "Lunes 07 Dic · 18:00 PM",
        status: "confirmed"
      }
    ]
  };

  /* ========================================================================
     3. REFERENCIAS AL DOM
     ======================================================================== */
  const leftSidebar = document.getElementById("leftSidebar");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const brandHomeBtn = document.getElementById("brandHomeBtn");
  const navPrevBtn = document.getElementById("navPrevBtn");
  const navNextBtn = document.getElementById("navNextBtn");
  const topbarTabsTrack = document.getElementById("topbarTabsTrack");
  const mainContent = document.getElementById("mainContent");

  const appModal = document.getElementById("appModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalFooter = document.getElementById("modalFooter");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const toastBanner = document.getElementById("toastBanner");

  /* ========================================================================
     4. UTILIDADES DE INTERFAZ (TOAST Y MODAL DE CONFIRMACIÓN)
     ======================================================================== */
  let toastTimeout = null;
  function showToast(message) {
    toastBanner.textContent = message;
    toastBanner.classList.add("is-visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBanner.classList.remove("is-visible");
    }, 3200);
  }

  function openModal({ title, bodyHTML, actions = [] }) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHTML;
    modalFooter.innerHTML = "";

    actions.forEach((act) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = act.primary ? "btn-primary" : "btn-secondary";
      btn.textContent = act.label;
      btn.addEventListener("click", () => {
        if (act.onClick) act.onClick();
        if (act.closeOnClick !== false) closeModal();
      });
      modalFooter.appendChild(btn);
    });

    appModal.classList.remove("is-hidden");
    modalCloseBtn.focus();
  }

  function closeModal() {
    appModal.classList.add("is-hidden");
  }

  modalCloseBtn.addEventListener("click", closeModal);
  appModal.addEventListener("click", (e) => {
    if (e.target === appModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !appModal.classList.contains("is-hidden")) {
      closeModal();
    }
  });

  /* ========================================================================
     5. RENDERIZADO DE BARRA SUPERIOR Y CONTROL DE FLECHAS (< / >)
     ======================================================================== */
  function renderTopbar() {
    // Estado activo del botón institucional "Conecta Salud"
    brandHomeBtn.classList.toggle("is-active", state.activeView === "home");

    // Control de visibilidad de flechas izquierda y derecha
    // En posición 0 (Boceto 1): solo flecha derecha
    // En posición 1 (Boceto 2): flecha izquierda y flecha derecha
    // En posición 2 (Boceto 3): solo flecha izquierda (sin flecha derecha porque llegó al final)
    navPrevBtn.classList.toggle("is-hidden", state.navWindowIndex === 0);
    navNextBtn.classList.toggle("is-hidden", state.navWindowIndex === NAV_WINDOWS.length - 1);

    const visibleIndices = NAV_WINDOWS[state.navWindowIndex];
    topbarTabsTrack.innerHTML = "";

    visibleIndices.forEach((idx) => {
      const item = NAV_ITEMS[idx];
      const isActive = state.activeView === item.id;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `topbar-tab ${isActive ? "is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(isActive));
      btn.title = item.label;

      if (item.iconPosition === "left") {
        btn.innerHTML = `${item.icon}<span class="tab-label">${item.label}</span>`;
      } else {
        btn.innerHTML = `<span class="tab-label">${item.label}</span>${item.icon}`;
      }

      btn.addEventListener("click", () => {
        state.activeView = item.id;
        renderAll();
      });

      topbarTabsTrack.appendChild(btn);
    });
  }

  navNextBtn.addEventListener("click", () => {
    if (state.navWindowIndex < NAV_WINDOWS.length - 1) {
      state.navWindowIndex += 1;
      // Selecciona automáticamente la opción central/principal de esa pantalla si se desea fluidez
      if (state.navWindowIndex === 1) state.activeView = "buscar";
      if (state.navWindowIndex === 2) state.activeView = "sedes";
      renderAll();
    }
  });

  navPrevBtn.addEventListener("click", () => {
    if (state.navWindowIndex > 0) {
      state.navWindowIndex -= 1;
      if (state.navWindowIndex === 0) state.activeView = "organizar";
      if (state.navWindowIndex === 1) state.activeView = "buscar";
      renderAll();
    }
  });

  brandHomeBtn.addEventListener("click", () => {
    state.activeView = "home";
    renderAll();
  });

  /* ========================================================================
     6. MENÚ HAMBURGUESA LATERAL (COLAPSAR / EXPANDIR + 5 OPCIONES)
     ======================================================================== */
  hamburgerBtn.addEventListener("click", () => {
    state.sidebarExpanded = !state.sidebarExpanded;
    leftSidebar.classList.toggle("is-expanded", state.sidebarExpanded);
    hamburgerBtn.setAttribute("aria-expanded", String(state.sidebarExpanded));
  });

  document.querySelectorAll("[data-sidebar-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-sidebar-modal");
      const contentMap = {
        perfil: {
          title: "Mi Perfil Clínico",
          bodyHTML: `
            <p><strong>Paciente:</strong> Valeria Mendoza Ríos</p>
            <p><strong>Documento:</strong> 72849103 · <strong>Grupo Sanguíneo:</strong> O+</p>
            <p><strong>Alergias registradas:</strong> Ninguna conocida</p>
            <p><strong>Contacto de emergencia:</strong> +51 987 654 321</p>
          `
        },
        historial: {
          title: "Historial de Atenciones Médicas",
          bodyHTML: `
            <ul>
              <li><strong>18 Nov 2026:</strong> Consulta Medicina Interna — Dr. Ricardo Salazar (Alta médica)</li>
              <li><strong>02 Oct 2026:</strong> Perfil Bioquímico Completo — Resultados dentro de rango normal</li>
              <li><strong>14 Ago 2026:</strong> Evaluación Oftalmológica Preventiva</li>
            </ul>
          `
        },
        recetas: {
          title: "Recetas Electrónicas Vigentes",
          bodyHTML: `
            <p><strong>Receta #RX-4410:</strong> Colecalciferol (Vitamina D3) 2000 UI — 1 cápsula diaria por 60 días.</p>
            <p><em>Válida en farmacias afiliadas presentando tu código de paciente.</em></p>
          `
        },
        seguros: {
          title: "Cobertura y Planes de Salud",
          bodyHTML: `
            <p><strong>Plan Activo:</strong> Red Salud Integral Plus</p>
            <p><strong>Consultas ambulatorias:</strong> Copago S/ 20.00</p>
            <p><strong>Chequeo preventivo anual:</strong> Cubierto al 100%</p>
          `
        },
        ajustes: {
          title: "Preferencias de Cuenta",
          bodyHTML: `
            <p><strong>Canal preferido:</strong> Notificaciones en plataforma y correo electrónico</p>
            <p><strong>Idioma:</strong> Español (Perú)</p>
          `
        }
      };

      const info = contentMap[key];
      if (info) {
        openModal({
          title: info.title,
          bodyHTML: info.bodyHTML,
          actions: [{ label: "Entendido", primary: true }]
        });
      }
    });
  });

  /* ========================================================================
     7. VISTAS PRINCIPALES
     ======================================================================== */

  // VISTA INSTITUCIONAL: "Conecta Salud" (Sin ninguna info ni función de los 3 bocetos)
  function renderConectaSaludHome() {
    mainContent.innerHTML = `
      <section class="panel-wrapper" aria-label="Información institucional de Conecta Salud">
        <article class="institutional-hero">
          <h1>Bienvenido a Conecta Salud</h1>
          <p>
            Somos una red integral de atención médica enfocada en la medicina preventiva, el diagnóstico oportuno
            y el acompañamiento clínico humanizado para ti y tu familia.
          </p>
        </article>

        <div class="card-grid-2">
          <article class="info-card">
            <div>
              <span class="badge-status badge-confirmed">Misión Institucional</span>
              <h3>Salud accesible y centrada en las personas</h3>
              <p>
                Integramos equipos médicos multidisciplinarios con estándares internacionales de seguridad del paciente
                y confidencialidad de historia clínica.
              </p>
            </div>
          </article>

          <article class="info-card">
            <div>
              <span class="badge-status badge-confirmed">Especialidades Médicas</span>
              <h3>Cobertura clínica completa</h3>
              <p>
                Medicina Interna, Pediatría, Cardiología, Ginecología, Dermatología, Nutrición Clínica,
                Odontología y Laboratorio de Análisis Clínicos.
              </p>
            </div>
          </article>

          <article class="info-card">
            <div>
              <span class="badge-status badge-confirmed">Calidad y Certificación</span>
              <h3>Protocolos médicos auditados</h3>
              <p>
                Equipamiento diagnóstico calibrado periódicamente y trazabilidad completa en cada procedimiento
                ambulatorio y estudio preventivo.
              </p>
            </div>
          </article>

          <article class="info-card">
            <div>
              <span class="badge-status badge-confirmed">Prevención y Bienestar</span>
              <h3>Programas de salud preventiva</h3>
              <p>
                Chequeos anuales por grupo etario, campañas de inmunización y educación continua en hábitos
                cardiosaludables.
              </p>
            </div>
          </article>
        </div>

        <aside class="emergency-strip" aria-label="Orientación médica de urgencia">
          <div>
            <strong>Línea de Orientación Médica 24/7:</strong> (01) 610-4400 · Atención inmediata ante urgencias clínicas.
          </div>
          <button type="button" class="btn-secondary" id="btnGuiaPreventiva">
            Ver guía de chequeo anual
          </button>
        </aside>
      </section>
    `;

    document.getElementById("btnGuiaPreventiva").addEventListener("click", () => {
      openModal({
        title: "Guía Estándar de Chequeo Preventivo Anual",
        bodyHTML: `
          <p>Nuestros protocolos preventivos recomendados incluyen:</p>
          <ul>
            <li>Evaluación clínica general y control de presión arterial.</li>
            <li>Hemograma completo, glucosa basal y perfil lipídico.</li>
            <li>Evaluación visual, odontológica y nutricional según edad.</li>
          </ul>
        `,
        actions: [{ label: "Cerrar", primary: true }]
      });
    });
  }

  // PANTALLA 1: "Organizar" (Boceto 1)
  function renderOrganizarView() {
    if (state.scheduleData) {
      mainContent.innerHTML = `
        <section class="organizar-container" aria-label="Horario vinculado">
          <div class="schedule-confirmed-card">
            <span class="badge-status badge-confirmed">Horario Vinculado y Analizado</span>
            <h2 style="margin: 10px 0 6px;">Archivo: ${state.scheduleData.fileName}</h2>
            <p style="margin: 0; color: var(--black-muted);">
              Hemos identificado tus bloques libres para enviarte notificaciones y organizar tus gestiones médicas sin interrumpir tu jornada:
            </p>

            <div class="schedule-slots-grid">
              <div class="slot-pill">
                <strong>Lunes a Viernes</strong><br />
                13:00 – 14:30 (Almuerzo)<br />
                18:30 – 20:30 (Salida)
              </div>
              <div class="slot-pill">
                <strong>Sábados</strong><br />
                08:00 – 12:30 (Libre)
              </div>
              <div class="slot-pill">
                <strong>Regla activa</strong><br />
                Sin alertas en horario laboral
              </div>
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px;">
              <button type="button" class="btn-primary" id="btnConfirmarOrganizacion">
                Confirmar reglas de notificación
              </button>
              <button type="button" class="btn-secondary" id="btnCambiarHorario">
                Adjuntar otro horario
              </button>
            </div>
          </div>
        </section>
      `;

      document.getElementById("btnConfirmarOrganizacion").addEventListener("click", () => {
        openModal({
          title: "Organización Confirmada",
          bodyHTML: `
            <p>Tus preferencias horarias quedaron guardadas.</p>
            <p><strong>Conecta Salud</strong> te notificará únicamente dentro de tus franjas libres detectadas.</p>
          `,
          actions: [{ label: "Aceptar", primary: true }]
        });
      });

      document.getElementById("btnCambiarHorario").addEventListener("click", () => {
        state.scheduleData = null;
        renderOrganizarView();
      });
      return;
    }

    mainContent.innerHTML = `
      <section class="organizar-container" aria-label="Adjuntar horario personal o laboral">
        <div
          id="scheduleDropzone"
          class="schedule-dropzone"
          role="button"
          tabindex="0"
          aria-label="Adjunte su horario personal o laboral para saber cuándo notificarle y organizar sus gestiones"
        >
          <div class="upload-arrow-badge" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 19V5"></path>
              <polyline points="5 12 12 5 19 12"></polyline>
            </svg>
          </div>

          <p class="dropzone-main-text">
            Adjunte su horario personal o laboral para saber cuándo notificarle y organizar sus gestiones
          </p>

          <p class="dropzone-sub-text">
            Formatos compatibles: PDF, Excel (.xlsx), CSV, Calendario (.ics) o imagen
          </p>

          <input
            type="file"
            id="scheduleFileInput"
            class="is-hidden"
            accept=".pdf,.xlsx,.xls,.csv,.ics,.png,.jpg,.jpeg"
          />

          <div class="dropzone-actions">
            <button type="button" class="btn-primary" id="btnSeleccionarArchivo">
              Seleccionar archivo de horario
            </button>
            <button type="button" class="btn-secondary" id="btnSimularHorario">
              Usar horario laboral ejemplo
            </button>
          </div>
        </div>
      </section>
    `;

    const dropzone = document.getElementById("scheduleDropzone");
    const fileInput = document.getElementById("scheduleFileInput");
    const btnSelect = document.getElementById("btnSeleccionarArchivo");
    const btnSimulate = document.getElementById("btnSimularHorario");

    function handleAttachSchedule(fileName) {
      openModal({
        title: "Confirmar vinculación de horario",
        bodyHTML: `
          <p>Se ha detectado el archivo: <strong>${fileName}</strong>.</p>
          <p>¿Deseas que analicemos tus horas disponibles para programar notificaciones y gestiones médicas?</p>
        `,
        actions: [
          { label: "Cancelar", primary: false },
          {
            label: "Confirmar y analizar",
            primary: true,
            onClick: () => {
              state.scheduleData = { fileName };
              renderOrganizarView();
              showToast("Horario adjuntado y organizado correctamente.");
            }
          }
        ]
      });
    }

    btnSelect.addEventListener("click", (e) => {
      e.stopPropagation();
      fileInput.click();
    });

    btnSimulate.addEventListener("click", (e) => {
      e.stopPropagation();
      handleAttachSchedule("Horario_Laboral_2026.pdf");
    });

    dropzone.addEventListener("click", () => fileInput.click());
    dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });

    fileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleAttachSchedule(file.name);
    });

    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("is-dragover");
    });

    dropzone.addEventListener("dragleave", () => {
      dropzone.classList.remove("is-dragover");
    });

    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("is-dragover");
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleAttachSchedule(file.name);
    });
  }

  // VISTA: "Notificaciones"
  function renderNotificacionesView() {
    const itemsHTML = state.notifications
      .map(
        (n) => `
        <article class="info-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="badge-status ${n.read ? "badge-confirmed" : "badge-pending"}">
              ${n.read ? "Leída" : "Nueva notificación"}
            </span>
            <small style="font-weight:700;">${n.time}</small>
          </div>
          <div>
            <h3 style="margin:6px 0 4px;">${n.title}</h3>
            <p style="margin:0; color:var(--black-muted);">${n.detail}</p>
          </div>
          ${
            !n.read
              ? `<button type="button" class="btn-secondary" data-read-notif="${n.id}">Marcar como leída</button>`
              : ""
          }
        </article>
      `
      )
      .join("");

    mainContent.innerHTML = `
      <section class="panel-wrapper" aria-label="Centro de notificaciones">
        <div class="panel-header-bar">
          <h2>Notificaciones Inteligentes</h2>
          <button type="button" class="btn-primary" id="btnMarcarTodasLeidas">
            Confirmar lectura de todas
          </button>
        </div>
        <div class="card-grid-2">${itemsHTML}</div>
      </section>
    `;

    document.querySelectorAll("[data-read-notif]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-read-notif"));
        const target = state.notifications.find((item) => item.id === id);
        if (target) target.read = true;
        renderNotificacionesView();
        showToast("Notificación marcada como leída.");
      });
    });

    document.getElementById("btnMarcarTodasLeidas").addEventListener("click", () => {
      state.notifications.forEach((n) => (n.read = true));
      renderNotificacionesView();
      showToast("Todas las notificaciones fueron confirmadas.");
    });
  }

  // VISTA: "Recordatorios"
  function renderRecordatoriosView() {
    const cardsHTML = state.reminders
      .map(
        (r) => `
        <article class="info-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="badge-status ${r.active ? "badge-confirmed" : "badge-pending"}">
              ${r.active ? "Activo" : "Pausado"}
            </span>
            <strong>${r.when}</strong>
          </div>
          <h3 style="margin:6px 0;">${r.title}</h3>
          <button type="button" class="btn-secondary" data-toggle-rem="${r.id}">
            ${r.active ? "Pausar recordatorio" : "Activar recordatorio"}
          </button>
        </article>
      `
      )
      .join("");

    mainContent.innerHTML = `
      <section class="panel-wrapper" aria-label="Recordatorios médicos">
        <div class="panel-header-bar">
          <h2>Recordatorios Programados</h2>
          <button type="button" class="btn-primary" id="btnNuevoRecordatorio">
            + Nuevo recordatorio
          </button>
        </div>
        <div class="card-grid-2">${cardsHTML}</div>
      </section>
    `;

    document.querySelectorAll("[data-toggle-rem]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-toggle-rem"));
        const rem = state.reminders.find((item) => item.id === id);
        if (rem) rem.active = !rem.active;
        renderRecordatoriosView();
        showToast("Estado del recordatorio actualizado.");
      });
    });

    document.getElementById("btnNuevoRecordatorio").addEventListener("click", () => {
      openModal({
        title: "Crear Recordatorio de Salud",
        bodyHTML: `
          <div class="form-field" style="margin-bottom:12px;">
            <label for="remTitleInput">Descripción del recordatorio</label>
            <input id="remTitleInput" type="text" placeholder="Ej. Toma de presión arterial matutina" />
          </div>
          <div class="form-field">
            <label for="remWhenInput">Horario</label>
            <input id="remWhenInput" type="text" placeholder="Ej. Todos los días · 08:00 AM" />
          </div>
        `,
        actions: [
          { label: "Cancelar", primary: false },
          {
            label: "Guardar recordatorio",
            primary: true,
            onClick: () => {
              const titleVal = document.getElementById("remTitleInput").value.trim();
              const whenVal = document.getElementById("remWhenInput").value.trim();
              if (titleVal) {
                state.reminders.unshift({
                  id: Date.now(),
                  title: titleVal,
                  when: whenVal || "Hoy · 19:00 PM",
                  active: true
                });
                renderRecordatoriosView();
                showToast("Recordatorio creado y confirmado.");
              }
            }
          }
        ]
      });
    });
  }

  // PANTALLA 2: "Buscar" (Boceto 2 - Barra píldora + Sugerencias)
  function renderBuscarView() {
    const query = state.searchQuery.toLowerCase();
    const filtered = state.suggestions.filter(
      (s) =>
        s.title.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query) ||
        s.desc.toLowerCase().includes(query)
    );

    const listHTML = filtered.length
      ? filtered
          .map(
            (item) => `
            <article class="suggestion-row">
              <div class="suggestion-info">
                <h3>${item.title}</h3>
                <p><strong>${item.category}</strong> — ${item.desc}</p>
              </div>
              <button type="button" class="btn-primary" data-select-sug="${item.id}">
                Seleccionar
              </button>
            </article>
          `
          )
          .join("")
      : `<div class="info-card"><p style="margin:0;">No se encontraron opciones con "${state.searchQuery}". Prueba con "Chequeo", "Laboratorio" o "Cardiología".</p></div>`;

    mainContent.innerHTML = `
      <section class="buscar-container" aria-label="Búsqueda de opciones de salud">
        <div class="search-pill-box">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="20" y1="20" x2="16.2" y2="16.2"></line>
          </svg>
          <input
            id="searchOptionsInput"
            class="search-pill-input"
            type="search"
            value="${state.searchQuery}"
            placeholder="Busque entre nuestras opciones"
            aria-label="Busque entre nuestras opciones"
          />
        </div>

        <div class="suggestions-section">
          <h2 class="suggestions-heading">Sugerencias</h2>
          <div id="suggestionsList" class="suggestions-list">
            ${listHTML}
          </div>
        </div>
      </section>
    `;

    const input = document.getElementById("searchOptionsInput");
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);

    input.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderBuscarView();
    });

    document.querySelectorAll("[data-select-sug]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-select-sug");
        const selected = state.suggestions.find((s) => s.id === id);
        if (!selected) return;

        openModal({
          title: "Confirmar selección de servicio",
          bodyHTML: `
            <p><strong>Servicio seleccionado:</strong> ${selected.title}</p>
            <p><strong>Detalle:</strong> ${selected.category}</p>
            <p>${selected.desc}</p>
          `,
          actions: [
            { label: "Cerrar", primary: false },
            {
              label: "Confirmar y pasar al formulario",
              primary: true,
              onClick: () => {
                state.navWindowIndex = 2;
                state.activeView = "formulario";
                renderAll();
                showToast(`Opción "${selected.title}" cargada.`);
              }
            }
          ]
        });
      });
    });
  }

  // PANTALLA 3: "Nuestras Sedes" (Boceto 3 - Columna Izquierda Sedes A, B, C | Columna Derecha Usuarios)
  function renderSedesView() {
    const leftHTML = state.sedes
      .map(
        (sede) => `
        <div class="sede-block">
          <h2 class="sede-title">${sede.code}</h2>
          <article class="sede-card">
            <div class="sede-card-header">
              <h4>${sede.name}</h4>
            </div>
            <p><strong>Ubicación:</strong> ${sede.address}</p>
            <p><strong>Horario:</strong> ${sede.hours}</p>
            <p><strong>Especialidades:</strong> ${sede.specialties}</p>

            <div class="sede-actions-inline">
              <button type="button" class="btn-mini" data-book-sede="${sede.id}">
                Agendar en ${sede.code}
              </button>
              <button type="button" class="btn-mini" data-review-sede="${sede.id}">
                + Dejar reseña
              </button>
            </div>

            <button
              type="button"
              class="sede-rating-badge"
              data-review-sede="${sede.id}"
              title="Ver o agregar ${sede.ratingLabel.toLowerCase()}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <span>${sede.ratingLabel}: ${sede.rating.toFixed(1)}</span>
            </button>
          </article>
        </div>
      `
      )
      .join("");

    const rightHTML = state.sedes
      .map(
        (sede) => `
        <div class="user-group-block">
          <h3 class="user-group-label">${sede.code}:</h3>
          ${sede.reviews
            .map(
              (rev) => `
              <div class="user-review-row">
                <div class="user-review-avatar" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <circle cx="12" cy="8" r="3.5"></circle>
                    <path d="M5 19.5c1.5-3.2 4-4.8 7-4.8s5.5 1.6 7 4.8" stroke-linecap="round"></path>
                  </svg>
                </div>
                <div class="user-review-pill">
                  <strong>${rev.user}</strong>
                  <span>"${rev.text}"</span>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `
      )
      .join("");

    mainContent.innerHTML = `
      <section class="sedes-split-layout" aria-label="Nuestras Sedes y reseñas de usuarios">
        <div class="sedes-left-col">
          ${leftHTML}
        </div>
        <aside class="sedes-right-col" aria-label="Reseñas de usuarios por sede">
          <h2 class="usuarios-heading">Usuarios:</h2>
          ${rightHTML}
        </aside>
      </section>
    `;

    // Acción: Agendar en una sede específica
    document.querySelectorAll("[data-book-sede]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sedeId = btn.getAttribute("data-book-sede");
        const sede = state.sedes.find((s) => s.id === sedeId);
        if (!sede) return;

        openModal({
          title: `Confirmar atención en ${sede.code}`,
          bodyHTML: `
            <p><strong>Establecimiento:</strong> ${sede.name}</p>
            <p><strong>Dirección:</strong> ${sede.address}</p>
            <p>¿Deseas continuar al <strong>Único formulario</strong> con esta sede preseleccionada?</p>
          `,
          actions: [
            { label: "Cancelar", primary: false },
            {
              label: "Ir al Único formulario",
              primary: true,
              onClick: () => {
                state.activeView = "formulario";
                renderAll();
              }
            }
          ]
        });
      });
    });

    // Acción: Calificar / Agregar reseña en una sede
    document.querySelectorAll("[data-review-sede]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sedeId = btn.getAttribute("data-review-sede");
        const sede = state.sedes.find((s) => s.id === sedeId);
        if (!sede) return;

        openModal({
          title: `Calificar ${sede.code} (${sede.name})`,
          bodyHTML: `
            <div class="form-field" style="margin-bottom:12px;">
              <label for="revUserName">Tu nombre</label>
              <input id="revUserName" type="text" value="Valeria Mendoza" />
            </div>
            <div class="form-field">
              <label for="revUserText">Tu reseña sobre la atención</label>
              <textarea id="revUserText" rows="3" placeholder="Escribe tu experiencia en esta sede..."></textarea>
            </div>
          `,
          actions: [
            { label: "Cancelar", primary: false },
            {
              label: "Publicar reseña",
              primary: true,
              onClick: () => {
                const user = document.getElementById("revUserName").value.trim() || "Paciente Verificado";
                const text = document.getElementById("revUserText").value.trim();
                if (text) {
                  sede.reviews.unshift({ user, text });
                  if (sede.reviews.length > 2) sede.reviews.pop();
                  renderSedesView();
                  showToast(`Reseña publicada en ${sede.code}.`);
                }
              }
            }
          ]
        });
      });
    });
  }

  // VISTA: "Único formulario" (Boceto 3)
  function renderFormularioView() {
    mainContent.innerHTML = `
      <section class="panel-wrapper" aria-label="Único formulario de gestión médica">
        <div class="panel-header-bar">
          <h2>Único formulario de solicitud y admisión</h2>
          <span class="badge-status badge-confirmed">Registro Centralizado</span>
        </div>

        <form id="unicoFormularioForm" class="form-card">
          <div class="form-grid">
            <div class="form-field">
              <label for="fNombre">Nombre completo del paciente</label>
              <input id="fNombre" type="text" value="Valeria Mendoza Ríos" required />
            </div>

            <div class="form-field">
              <label for="fSede">Sede de atención preferida</label>
              <select id="fSede" required>
                <option value="Sede A — Centro Médico Miraflores">Sede A — Centro Médico Miraflores</option>
                <option value="Sede B — Policlínico San Isidro">Sede B — Policlínico San Isidro</option>
                <option value="Sede C — Clínica Ambulatoria San Borja">Sede C — Clínica Ambulatoria San Borja</option>
              </select>
            </div>

            <div class="form-field">
              <label for="fServicio">Especialidad o gestión requerida</label>
              <select id="fServicio" required>
                <option value="Consulta de Medicina General">Consulta de Medicina General</option>
                <option value="Análisis de Laboratorio Clínico">Análisis de Laboratorio Clínico</option>
                <option value="Evaluación Cardiológica">Evaluación Cardiológica</option>
                <option value="Consulta Nutricional">Consulta Nutricional</option>
              </select>
            </div>

            <div class="form-field">
              <label for="fFecha">Fecha y franja horaria sugerida</label>
              <input id="fFecha" type="text" value="Viernes 11 Dic · 13:30 PM" required />
            </div>
          </div>

          <div class="form-field">
            <label for="fNotas">Motivo de consulta o indicaciones adicionales</label>
            <textarea id="fNotas" rows="3" placeholder="Describe brevemente tus síntomas o requerimiento..."></textarea>
          </div>

          <div style="display:flex; justify-content:flex-end; gap:10px;">
            <button type="submit" class="btn-primary">
              Enviar y confirmar solicitud
            </button>
          </div>
        </form>
      </section>
    `;

    document.getElementById("unicoFormularioForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const sede = document.getElementById("fSede").value;
      const servicio = document.getElementById("fServicio").value;
      const fecha = document.getElementById("fFecha").value;
      const ticketCode = `CS-${Math.floor(1000 + Math.random() * 9000)}`;

      state.tasks.unshift({
        id: ticketCode,
        title: `${servicio} — ${sede.split("—")[0].trim()}`,
        date: fecha,
        status: "pending"
      });

      openModal({
        title: "Solicitud Registrada con Éxito",
        bodyHTML: `
          <p><strong>Código de confirmación:</strong> #${ticketCode}</p>
          <p><strong>Gestión:</strong> ${servicio}</p>
          <p><strong>Lugar y hora:</strong> ${sede} (${fecha})</p>
          <p>Tu gestión ya figura en <strong>Tareas pendientes y confirmadas</strong>.</p>
        `,
        actions: [
          { label: "Seguir aquí", primary: false },
          {
            label: "Ver en Tareas pendientes y confirmadas",
            primary: true,
            onClick: () => {
              state.activeView = "tareas";
              renderAll();
            }
          }
        ]
      });
    });
  }

  // VISTA: "Tareas pendientes y confirmadas" (Boceto 3)
  function renderTareasView() {
    const pendingTasks = state.tasks.filter((t) => t.status === "pending");
    const confirmedTasks = state.tasks.filter((t) => t.status === "confirmed");

    mainContent.innerHTML = `
      <section class="panel-wrapper" aria-label="Tareas pendientes y confirmadas">
        <div class="panel-header-bar">
          <h2>Tareas pendientes y confirmadas</h2>
          <span class="badge-status badge-pending">${pendingTasks.length} pendientes · ${confirmedTasks.length} confirmadas</span>
        </div>

        <div class="card-grid-2">
          <div class="form-card">
            <h3 style="margin:0;">Tareas Pendientes</h3>
            ${
              pendingTasks.length
                ? pendingTasks
                    .map(
                      (t) => `
                    <article class="info-card">
                      <span class="badge-status badge-pending">Pendiente de confirmación · #${t.id}</span>
                      <strong>${t.title}</strong>
                      <small>${t.date}</small>
                      <button type="button" class="btn-primary" data-confirm-task="${t.id}">
                        Confirmar asistencia
                      </button>
                    </article>
                  `
                    )
                    .join("")
                : `<p style="color:var(--black-muted);">No tienes tareas pendientes por confirmar.</p>`
            }
          </div>

          <div class="form-card">
            <h3 style="margin:0;">Tareas Confirmadas</h3>
            ${
              confirmedTasks.length
                ? confirmedTasks
                    .map(
                      (t) => `
                    <article class="info-card">
                      <span class="badge-status badge-confirmed">Confirmada · #${t.id}</span>
                      <strong>${t.title}</strong>
                      <small>${t.date}</small>
                    </article>
                  `
                    )
                    .join("")
                : `<p style="color:var(--black-muted);">Aún no hay tareas confirmadas.</p>`
            }
          </div>
        </div>
      </section>
    `;

    document.querySelectorAll("[data-confirm-task]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-confirm-task");
        const task = state.tasks.find((item) => item.id === id);
        if (!task) return;

        openModal({
          title: "Confirmar Tarea Médica",
          bodyHTML: `
            <p>¿Confirmas tu asistencia a la siguiente gestión?</p>
            <p><strong>${task.title}</strong><br />${task.date}</p>
          `,
          actions: [
            { label: "Volver", primary: false },
            {
              label: "Sí, confirmar ahora",
              primary: true,
              onClick: () => {
                task.status = "confirmed";
                renderTareasView();
                showToast(`Tarea #${task.id} confirmada.`);
              }
            }
          ]
        });
      });
    });
  }

  /* ========================================================================
     8. ORQUESTADOR GENERAL DE RENDERIZADO
     ======================================================================== */
  function renderMainView() {
    switch (state.activeView) {
      case "home":
        renderConectaSaludHome();
        break;
      case "organizar":
        renderOrganizarView();
        break;
      case "notificaciones":
        renderNotificacionesView();
        break;
      case "recordatorios":
        renderRecordatoriosView();
        break;
      case "buscar":
        renderBuscarView();
        break;
      case "sedes":
        renderSedesView();
        break;
      case "formulario":
        renderFormularioView();
        break;
      case "tareas":
        renderTareasView();
        break;
      default:
        renderOrganizarView();
    }
  }

  function renderAll() {
    renderTopbar();
    renderMainView();
  }

  // Inicialización inmediata (Pantalla 1: Organizar seleccionado)
  renderAll();
})();