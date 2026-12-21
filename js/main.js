/* =========================================================
   Fluência sem Fronteiras — lógica del sitio
   Índice:
   1. Configuración
   2. Datos (destinos, historias, incluido, depoimentos)
   3. Ilustraciones SVG
   4. Render de la página principal
   5. Formulario y WhatsApp
   6. Menú y navegación (rutas por hash)
   ========================================================= */
(() => {
  'use strict';

  /* 1. CONFIGURACIÓN ------------------------------------- */
  // TROQUE pelo número real com DDI + DDD (somente dígitos)
  const WHATSAPP = '5500000000000';
  const WHATSAPP_GREETING =
    'Olá! Quero saber mais sobre o intercâmbio da Fluência sem Fronteiras.';
  // Envío de la solicitud. Ver instrucciones en el README del formulario (abajo).
  // Mientras los valores empiecen con "SEU_" el formulario funciona en MODO DE PRUEBA
  // (no envía nada y lo avisa en pantalla).
  const NOTIFY = {
    email: {
      // Cuenta gratuita en https://www.emailjs.com — dos plantillas:
      serviceId: 'service_27624vw',
      templateId: 'template_wwky43l',
      publicKey: '_v_-RSqqyyYihmtAl',
      teamEmail: 'fluenciasemfronteiras.br@gmail.com',
    },
    // URL de un webhook (Make, Zapier, n8n, Twilio Function…) que envíe el
    // WhatsApp/SMS al número de la persona. Vacío = no se envía mensaje al teléfono.
    phoneWebhookUrl: '',
  };
  const EMAILJS_URL = 'https://api.emailjs.com/api/v1.0/email/send';

  // País del teléfono: Brasil primero (público del sitio) y luego los destinos
  const DIAL_CODES = [
    { flag: '🇧🇷', name: 'Brasil', code: '55', example: '11 91234-5678' },
    { flag: '🇸🇻', name: 'El Salvador', code: '503', example: '7012 3456' },
    { flag: '🇨🇷', name: 'Costa Rica', code: '506', example: '8312 3456' },
    {
      flag: '🇩🇴',
      name: 'República Dominicana',
      code: '1',
      example: '809 555 1234',
    },
    { flag: '🇬🇹', name: 'Guatemala', code: '502', example: '5123 4567' },
    { flag: '🇭🇳', name: 'Honduras', code: '504', example: '9123 4567' },
    { flag: '🇲🇽', name: 'México', code: '52', example: '55 1234 5678' },
  ];

  const COLOR_VARS = ['--blue', '--mint', '--beige', '--lav', '--rose'];
  const CAROUSEL_STEP = 360;
  const ASSETS_DIR = 'assets'; // fotos en assets/<slug-del-destino>/

  const $ = (selector) => document.querySelector(selector);

  /* 2. DATOS --------------------------------------------- */
  const DESTINATIONS = [
    {
      slug: 'el-salvador',
      name: 'El Salvador',
      tagline: 'Praias, vulcões e cultura.',
      spots: [
        'El Tunco',
        'Lago Coatepeque',
        'San Salvador',
        'Universidades e campus',
      ],
      intro:
        'País pequeno com surf, lagos vulcânicos e uma capital vibrante. Ótimo para quem quer imersão em espanhol.',
      // Fotos reais (opcional). Arquivos dentro de assets/el-salvador/
      // Se omitir um campo ou o arquivo não existir, aparece a ilustração.
      photos: {
        cover: 'portada.jpg', // cartão do carrossel
        hero: 'hero.jpg', // topo da página do destino
        spots: [
          'el-tunco.jpg', // mesma ordem de "spots"
          'lago-coatepeque.jpg',
          'san-salvador.jpg',
          'universidades.jpg',
        ],
      },
    },
    {
      slug: 'brasil',
      name: 'Brasil',
      tagline: 'Praias, florestas e festa o ano todo.',
      spots: [
        'Rio de Janeiro',
        'Cataratas do Iguaçu',
        'Florianópolis',
        'Universidades e campus',
      ],
      intro:
        'Imersão em português em um país de praias, florestas, cidades vibrantes e uma enorme diversidade cultural, do Rio de Janeiro ao Sul.',
      photos: {
        cover: 'portada.jpg', // cartão do carrossel
        hero: 'hero.jpg', // topo da página do destino
        spots: [
          'el-tunco.jpg', // mesma ordem de "spots"
          'lago-coatepeque.jpg',
          'san-salvador.jpg',
          'universidades.jpg',
        ],
      },
    },
    {
      slug: 'costa-rica',
      name: 'Costa Rica',
      tagline: 'Natureza e aventura.',
      spots: [
        'Vulcão Arenal',
        'Parque Nacional Manuel Antonio',
        'San José',
        'Universidades e campus',
      ],
      intro:
        'Referência em natureza e ecoturismo, com rotina de estudos e muita vida ao ar livre.',
      photos: {
        cover: 'portada.jpg', // cartão do carrossel
        hero: 'hero.jpg', // topo da página do destino
        spots: [
          'el-tunco.jpg', // mesma ordem de "spots"
          'lago-coatepeque.jpg',
          'san-salvador.jpg',
          'universidades.jpg',
        ],
      },
    },
    {
      slug: 'republica-dominicana',
      name: 'República Dominicana',
      tagline: 'Praias e cultura caribenha.',
      spots: [
        'Punta Cana',
        'Santo Domingo',
        'Praias caribenhas',
        'Universidades e campus',
      ],
      intro: 'Caribe com história colonial, música e clima quente o ano todo.',
      photos: {
        cover: 'portada.jpg', // cartão do carrossel
        hero: 'hero.jpg', // topo da página do destino
        spots: [
          'el-tunco.jpg', // mesma ordem de "spots"
          'lago-coatepeque.jpg',
          'san-salvador.jpg',
          'universidades.jpg',
        ],
      },
    },
    {
      slug: 'guatemala',
      name: 'Guatemala',
      tagline: 'Vulcões, lagos e herança maia.',
      spots: [
        'Antigua Guatemala',
        'Lago de Atitlán',
        'Tikal',
        'Universidades e campus',
      ],
      intro:
        'País de vulcões, lagos e ruínas maias, conhecido pela tradição de estudo de espanhol e pelo contato com culturas indígenas vivas.',
      photos: {
        cover: 'portada.jpg', // cartão do carrossel
        hero: 'hero.jpg', // topo da página do destino
        spots: [
          'el-tunco.jpg', // mesma ordem de "spots"
          'lago-coatepeque.jpg',
          'san-salvador.jpg',
          'universidades.jpg',
        ],
      },
    },
    {
      slug: 'honduras',
      name: 'Honduras',
      tagline: 'Ruínas maias e Caribe.',
      spots: ['Copán', 'Roatán', 'Tegucigalpa', 'Universidades e campus'],
      intro:
        'Combina sítios arqueológicos maias, florestas e ilhas caribenhas, com uma vivência autêntica da cultura hondurenha.',
      photos: {
        cover: 'portada.jpg', // cartão do carrossel
        hero: 'hero.jpg', // topo da página do destino
        spots: [
          'el-tunco.jpg', // mesma ordem de "spots"
          'lago-coatepeque.jpg',
          'san-salvador.jpg',
          'universidades.jpg',
        ],
      },
    },
    {
      slug: 'mexico',
      name: 'México',
      tagline: 'Cultura, sabores e história.',
      spots: [
        'Cidade do México',
        'Cancún',
        'Chichén Itzá',
        'Universidades e campus',
      ],
      intro:
        'Gastronomia, arte, história e uma enorme diversidade de regiões, da capital às praias do Caribe mexicano.',
      photos: {
        cover: 'portada.jpg', // cartão do carrossel
        hero: 'hero.jpg', // topo da página do destino
        spots: [
          'el-tunco.jpg', // mesma ordem de "spots"
          'lago-coatepeque.jpg',
          'san-salvador.jpg',
          'universidades.jpg',
        ],
      },
    },
  ];

  // Universidades de ejemplo por destino (2 opciones; la persona elige una).
  // Son referencias reales, pero NO implican convenio: ajuste a la lista oficial.
  const UNIVERSITY_SPOT = 'Universidades e campus'; // spot que abre la lista
  const UNIVERSITIES = {
    'el-salvador': [
      { name: 'Universidad Francisco Gavidia', city: 'San Salvador' },
      { name: 'Universidad Tecnológica de El Salvador', city: 'San Salvador' },
    ],
    'costa-rica': [
      { name: 'Universidad de Costa Rica (UCR)', city: 'San José' },
      { name: 'Universidad Nacional (UNA)', city: 'Heredia' },
    ],
    'republica-dominicana': [
      {
        name: 'Pontificia Universidad Católica Madre y Maestra (PUCMM)',
        city: 'Santiago de los Caballeros',
      },
      {
        name: 'Instituto Tecnológico de Santo Domingo (INTEC)',
        city: 'Santo Domingo',
      },
    ],
    guatemala: [
      { name: 'Universidad Rafael Landívar', city: 'Cidade da Guatemala' },
      {
        name: 'Universidad del Valle de Guatemala (UVG)',
        city: 'Cidade da Guatemala',
      },
    ],
    honduras: [
      {
        name: 'Universidad Nacional Autónoma de Honduras (UNAH)',
        city: 'Tegucigalpa',
      },
      {
        name: 'Universidad Tecnológica Centroamericana (UNITEC)',
        city: 'Tegucigalpa',
      },
    ],
    mexico: [
      {
        name: 'Universidad Nacional Autónoma de México (UNAM)',
        city: 'Cidade do México',
      },
      { name: 'Tecnológico de Monterrey', city: 'Monterrey' },
    ],
    brasil: [
      { name: 'Universidade de São Paulo (USP)', city: 'São Paulo' },
      { name: 'Unicesumar', city: 'Maringa - Paraná' },
    ],
  };

  const INCLUDED = [
    ['🎓', 'Curso de idiomas'],
    ['⏱️', 'Aulas de 40 minutos'],
    ['📚', 'Opções de 20, 26 ou 32 aulas semanais'],
    ['📝', 'Teste de nivelamento'],
    ['📜', 'Certificado de conclusão'],
    ['📖', 'Material didático'],
    ['🏠', 'Acomodação'],
    ['🍽️', 'Refeições conforme o pacote'],
    ['🎭', 'Atividades culturais'],
    ['🗺️', 'Passeios turísticos'],
    ['💬', 'Suporte ao estudante'],
  ];

  // Depoimentos FICTÍCIOS, só para fins educacionais (nomes e relatos inventados).
  // Troque por relatos reais, com autorização, antes de usar o site comercialmente.
  const TESTIMONIALS = [
    {
      name: 'Camila R.',
      route: 'Brasil → El Salvador',
      lang: 'pt',
      text: 'Eu tinha medo de não conseguir me comunicar, mas em poucas semanas já conversava em espanhol com os colegas. As aulas são práticas e a equipe me ajudou em cada etapa, da inscrição à chegada.',
    },
    {
      name: 'Valeria G.',
      route: 'El Salvador → Brasil',
      lang: 'es',
      text: 'Llegué sin saber casi nada de portugués y, al mes, ya entendía las clases. La gente me recibió con muchísima calidez y la experiencia me abrió la mente a otra forma de ver el mundo.',
    },
    {
      name: 'Lucas M.',
      route: 'Brasil → Costa Rica',
      lang: 'pt',
      text: 'Conhecer a Costa Rica foi muito além das aulas. Nos fins de semana viajávamos com a turma para praias e parques, e voltei com amigos de vários países e muito mais confiança.',
    },
    {
      name: 'Diego H.',
      route: 'México → Costa Rica',
      lang: 'es',
      text: 'Lo mejor fue convivir con estudiantes de distintos países. Practicábamos idiomas todos los días, hicimos excursiones y el acompañamiento del equipo me dio mucha tranquilidad.',
    },
    {
      name: 'Mariana T.',
      route: 'Brasil → Guatemala',
      lang: 'pt',
      text: 'A prova da bolsa me motivou a me preparar de verdade. Na Guatemala aprendi sobre a cultura maia, melhorei meu espanhol e descobri que consigo me virar sozinha em outro país.',
    },
  ];

  /* 3. ILUSTRACIONES SVG --------------------------------- */
  // [fondo arriba, fondo abajo, color de acento]
  const PALETTES = {
    'el-salvador': ['#FF9A62', '#6C4A8E', '#14284B'],
    'costa-rica': ['#7DB8E8', '#E8F3FA', '#2F6B4F'],
    'republica-dominicana': ['#58C6E0', '#E8F7FB', '#F5E7D3'],
    guatemala: ['#9ED0E6', '#F5E7D3', '#4f95c0'],
    honduras: ['#F6C47B', '#C7E2D0', '#2a5e44'],
    mexico: ['#EFA28F', '#F5E7D3', '#8b4a3a'],
    brasil: ['#7FD1A8', '#F7E7A8', '#2f7a4f'],
    hero: ['#B9D9E8', '#F5E7D3', '#14284B'],
  };

  // Elementos específicos de cada escena (c = color de acento)
  const SCENES = {
    'el-salvador': (c) =>
      `<path d="M0 250 80 190 150 250z" fill="#3b2a5c"/><rect y="270" width="300" height="130" fill="#F2B77E"/><path d="M0 270q75-18 150 0t150 0v14H0z" fill="#fff" opacity=".6"/><circle cx="210" cy="300" r="7" fill="${c}"/><path d="M205 308l5 40" stroke="${c}" stroke-width="4"/><path d="M190 318h40" stroke="#fff" stroke-width="5"/>`,
    'costa-rica': (c) =>
      `<path d="M-20 300 130 120 150 135 170 118 320 300z" fill="#4f8a68"/><path d="M118 133l12-13 20 15 20-17 12 14" fill="#9fc7b0"/><rect y="300" width="300" height="100" fill="${c}"/><circle cx="40" cy="320" r="38" fill="#3f7a5a"/><circle cx="260" cy="330" r="46" fill="#2a5e44"/>`,
    'republica-dominicana': (c) =>
      `<rect y="250" width="300" height="150" fill="#5ed0e0"/><path d="M0 300q75-25 150 0t150 0v100H0z" fill="${c}"/><path d="M80 330C85 270 90 230 70 190" stroke="#6b4a2e" stroke-width="8" fill="none"/><g fill="#2d8a57"><path d="M70 190q-50-10-60 20 40-20 60-20zM70 190q50-30 90 0-50-10-90 0zM70 190q-20-45-60-35 40 0 60 35zM70 190q20-45 70-40-45 5-70 40z"/></g>`,
    guatemala: (c) =>
      `<path d="M-20 290 90 150 200 290z" fill="#5b4a7a"/><path d="M110 290 210 170 320 290z" fill="#7a6a9a"/><rect y="285" width="300" height="115" fill="${c}"/><path d="M0 310q75-10 150 0t150 0M0 340q75-10 150 0t150 0" stroke="#fff" opacity=".5" fill="none" stroke-width="3"/>`,
    honduras: (c) =>
      `<rect y="300" width="300" height="100" fill="${c}"/><circle cx="30" cy="290" r="40" fill="#3f7a5a"/><circle cx="275" cy="285" r="46" fill="#3f7a5a"/><g fill="#d9c7a0" stroke="#a8956b" stroke-width="2"><rect x="50" y="276" width="200" height="24"/><rect x="70" y="252" width="160" height="24"/><rect x="90" y="228" width="120" height="24"/><rect x="110" y="204" width="80" height="24"/><rect x="130" y="180" width="40" height="24"/></g>`,
    mexico: (c) =>
      `<rect y="300" width="300" height="100" fill="#E8C9A0"/><path d="M40 300 120 210h60l80 90z" fill="${c}"/><path d="M120 210h60v-22h-60z" fill="#a45f4c"/><path d="M138 300v-90h24v90z" fill="#E8C9A0"/><g fill="#4b8a57"><rect x="262" y="250" width="12" height="60" rx="6"/><rect x="248" y="266" width="10" height="24" rx="5"/><rect x="278" y="258" width="10" height="26" rx="5"/></g>`,
    brasil: (c) =>
      `<rect y="300" width="300" height="100" fill="#58C6E0"/><path d="M0 322q75-12 150 0t150 0" stroke="#fff" opacity=".5" fill="none" stroke-width="3"/><path d="M-30 300 120 165h60l150 135z" fill="${c}"/><g fill="#fff"><rect x="143" y="145" width="14" height="20"/><rect x="146" y="105" width="8" height="42"/><rect x="122" y="112" width="56" height="7"/><circle cx="150" cy="99" r="6"/></g>`,
    hero: () =>
      `<circle cx="150" cy="190" r="110" fill="#fff" opacity=".55"/><circle cx="150" cy="190" r="86" fill="#C7E2D0"/><path d="M70 190q80-40 160 0M70 190q80 40 160 0M150 104v172" stroke="#14284B" stroke-width="3" fill="none" opacity=".5"/><path d="M60 250 170 150l90 20-60 28-18 50-26-38z" fill="#14284B"/><path d="M30 330q120-80 240-120" stroke="#EFCFCB" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round" fill="none"/>`,
  };

  let gradientCounter = 0; // garantiza ids de gradiente únicos

  function scene(key) {
    const palette = PALETTES[key] || PALETTES.hero;
    const [top, bottom, accent] = palette;
    const draw = SCENES[key] || SCENES.hero;
    const id = `grad-${gradientCounter++}`;
    return (
      `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">` +
      `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/>` +
      `</linearGradient></defs>` +
      `<rect width="300" height="400" fill="url(#${id})"/>` +
      `<circle cx="220" cy="110" r="34" fill="#fff" opacity=".7"/>` +
      draw(accent) +
      `</svg>`
    );
  }

  // Foto real si existe en los datos; si no, la ilustración SVG.
  // kind: 'cover' | 'hero' | 'spot' (index = posición del punto turístico)
  function media(destination, kind, index = 0) {
    const photos = destination.photos || {};
    const file = kind === 'spot' ? (photos.spots || [])[index] : photos[kind];
    if (!file) return scene(destination.slug);
    const loading = kind === 'hero' ? 'eager' : 'lazy';
    return `<img src="${ASSETS_DIR}/${destination.slug}/${file}" alt="" loading="${loading}" decoding="async" data-scene="${destination.slug}">`;
  }

  // Si la foto no carga (archivo ausente o con otro nombre), vuelve a la ilustración
  document.addEventListener(
    'error',
    (event) => {
      const img = event.target;
      if (img.tagName === 'IMG' && img.dataset.scene) {
        img.outerHTML = scene(img.dataset.scene);
      }
    },
    true
  );

  /* 4. RENDER DE LA PÁGINA PRINCIPAL --------------------- */
  function renderHome() {
    $('#heroart').innerHTML = scene('hero');

    $('#dest-count').textContent =
      `${DESTINATIONS.length} países para estudar, explorar e se transformar.`;

    $('#dtrack').innerHTML = DESTINATIONS.map(
      (d) => `
        <a class="dest" href="#${d.slug}" aria-label="${d.name}">
          <div class="im">${media(d, 'cover')}</div>
          <div class="tx">
            <h3>${d.name}</h3>
            <div>${d.tagline}</div>
            <span class="go">Descubra este destino</span>
          </div>
        </a>`
    ).join('');

    $('#inc').innerHTML = INCLUDED.map(
      ([emoji, text], i) =>
        `<div style="--c:var(${COLOR_VARS[i % COLOR_VARS.length]})"><b>${emoji}</b>${text}</div>`
    ).join('');

    $('#dep').innerHTML = TESTIMONIALS.map(
      (t) => `
        <figure class="card">
          <div class="av" aria-hidden="true">${t.name[0]}</div>
          <h3>${t.name}</h3>
          <p class="note route">${t.route}</p>
          <blockquote lang="${t.lang}">${t.text}</blockquote>
        </figure>`
    ).join('');

    $('#footer-dest').innerHTML = DESTINATIONS.map(
      (d) => `<a href="#${d.slug}">${d.name}</a>`
    ).join('');

    $('#prev').addEventListener('click', () =>
      $('#dtrack').scrollBy({ left: -CAROUSEL_STEP, behavior: 'smooth' })
    );
    $('#next').addEventListener('click', () =>
      $('#dtrack').scrollBy({ left: CAROUSEL_STEP, behavior: 'smooth' })
    );
  }

  /* 5. FORMULARIO Y ENVÍO -------------------------------- */
  const whatsappUrl = (message) =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

  const isPlaceholder = (value) => !value || /^SEU_/.test(value);
  const emailReady = () =>
    Object.values(NOTIFY.email).every((v) => !isPlaceholder(v));

  // Textos de los mensajes -------------------------------------------------
  const phoneText = (lead) =>
    `Olá, ${lead.nome}! Aqui é a Fluência sem Fronteiras. Recebemos sua ` +
    `solicitação de intercâmbio para ${lead.dest}. Ela está em processamento ` +
    `e alguém da nossa equipe entrará em contato em breve.`;

  const teamEmailText = (lead) =>
    `Nova solicitação de intercâmbio\n\n` +
    `Nome: ${lead.nome} ${lead.sobrenome}\n` +
    `E-mail: ${lead.email}\n` +
    `Telefone/WhatsApp: ${lead.telefone}\n` +
    `Destino: ${lead.dest}\n` +
    `Universidade: ${lead.universidade || 'a definir'}`;

  // Envíos -------------------------------------------------------------------
  // Variables que reciben las plantillas de EmailJS
  const emailParams = (lead) => ({
    name: `${lead.nome} ${lead.sobrenome}`,
    to_name: lead.nome,
    email: lead.email,
    phone: lead.telefone,
    destination: lead.dest,
    university: lead.universidade || 'a definir',
    reply_to: lead.email,
  });

  async function sendEmail(templateId, params) {
    const { serviceId, publicKey } = NOTIFY.email;
    const response = await fetch(EMAILJS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: params,
      }),
    });
    if (!response.ok) throw new Error(`E-mail: ${response.status}`);
  }

  async function sendPhoneMessage(lead) {
    if (!NOTIFY.phoneWebhookUrl) return;
    const response = await fetch(NOTIFY.phoneWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone: lead.telefoneE164,
        name: lead.nome,
        email: lead.email,
        destination: lead.dest,
        university: lead.universidade,
        message: phoneText(lead),
      }),
    });
    if (!response.ok) throw new Error(`Telefone: ${response.status}`);
  }

  // Devuelve true si la solicitud llegó al equipo. Confirmación al correo y al
  // teléfono de la persona son "mejor esfuerzo": si fallan, no se pierde el lead.
  async function submitLead(lead) {
    const [team, applicant, phone] = await Promise.allSettled([
      sendEmail(NOTIFY.email.teamTemplateId, {
        ...emailParams(lead),
        to_email: NOTIFY.email.teamEmail,
      }),
      sendEmail(NOTIFY.email.applicantTemplateId, {
        ...emailParams(lead),
        to_email: lead.email,
      }),
      sendPhoneMessage(lead),
    ]);
    [applicant, phone].forEach(
      (r) => r.status === 'rejected' && console.warn(r.reason)
    );
    if (team.status === 'rejected') throw team.reason;
  }

  // Formulario ----------------------------------------------------------------
  function fillSelect(select, values) {
    values.forEach((value) => select.add(new Option(value, value)));
  }

  function showStatus(nodes, isError = false) {
    const box = $('#form-status');
    box.replaceChildren(...nodes);
    box.classList.toggle('is-error', isError);
    box.classList.add('visible');
  }
  const paragraph = (text) => {
    const p = document.createElement('p');
    p.textContent = text;
    return p;
  };

  function setupForm() {
    const form = $('#lead-form');
    const { ddi, telefone, dest, universidade } = form.elements;
    const button = form.querySelector('button[type=submit]');

    fillSelect(
      dest,
      DESTINATIONS.map((d) => d.name)
    );
    DIAL_CODES.forEach((c) =>
      ddi.add(new Option(`${c.flag} +${c.code}`, c.code))
    );
    ddi
      .querySelectorAll('option')
      .forEach((o, i) => (o.title = DIAL_CODES[i].name));
    const syncPlaceholder = () => {
      telefone.placeholder = DIAL_CODES.find(
        (c) => c.code === ddi.value
      ).example;
    };
    ddi.addEventListener('change', syncPlaceholder);
    syncPlaceholder();

    // Si cambia el destino a mano, la universidad elegida antes ya no aplica
    dest.addEventListener('change', () => (universidade.value = ''));

    const greetingLink = whatsappUrl(WHATSAPP_GREETING);
    $('#wa-form').href = greetingLink;
    $('#wa-footer').href = greetingLink;

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      const digits = f.telefone.replace(/\D/g, '').replace(/^0+/, '');
      if (digits.length < 8) {
        showStatus(
          [paragraph('Confira o número de telefone e tente novamente.')],
          true
        );
        telefone.focus();
        return;
      }
      const lead = {
        nome: f.nome.trim(),
        sobrenome: f.sobrenome.trim(),
        email: f.email.trim(),
        telefone: `+${f.ddi} ${digits}`,
        telefoneE164: `+${f.ddi}${digits}`,
        dest: f.dest,
        universidade: f.universidade || '',
      };

      button.disabled = true;
      button.textContent = 'ENVIANDO…';
      try {
        const demo = !emailReady();
        if (demo) {
          console.warn(
            'Modo de teste: configure NOTIFY em js/main.js. Dados:',
            lead
          );
        } else {
          await submitLead(lead);
        }
        const nodes = [
          paragraph(`Recebemos sua solicitação, ${lead.nome}!`),
          paragraph(
            'Sua solicitação está em processamento. Em breve, alguém da nossa equipe entrará em contato com você.'
          ),
        ];
        if (demo) {
          nodes.push(
            paragraph(
              'Modo de teste: nenhum e-mail ou mensagem foi enviado ainda.'
            )
          );
        }
        showStatus(nodes);
        form.reset();
        syncPlaceholder();
      } catch (error) {
        console.error(error);
        const link = document.createElement('a');
        link.href = whatsappUrl(teamEmailText(lead));
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'falar pelo WhatsApp';
        const p = document.createElement('p');
        p.append(
          'Não foi possível enviar agora. Tente novamente ou ',
          link,
          '.'
        );
        showStatus([p], true);
      } finally {
        button.disabled = false;
        button.textContent = 'QUERO VIVER ESSA EXPERIÊNCIA';
      }
    });
  }

  /* 6. MENÚ Y NAVEGACIÓN --------------------------------- */
  function setupMenu() {
    const nav = $('#nav');
    const burger = $('#burger');
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', () =>
      setOpen(!nav.classList.contains('open'))
    );
    nav.addEventListener('click', () => setOpen(false));
  }

  function destinationPage(d) {
    const universities = UNIVERSITIES[d.slug] || [];
    const gallery = d.spots
      .map((spot, i) => {
        const image = media(d, 'spot', i);
        if (spot === UNIVERSITY_SPOT && universities.length) {
          return `<div class="is-pick"><button type="button" class="spot-pick" data-uni-toggle aria-expanded="false" aria-controls="uni-panel">${image}<span>${spot}<small>Clique para escolher</small></span></button></div>`;
        }
        return `<div>${image}<span>${spot}</span></div>`;
      })
      .join('');
    const options = universities
      .map(
        (u) =>
          `<label class="uni-option"><input type="radio" name="uni" value="${u.name}"><span><strong>${u.name}</strong><small>${u.city}</small></span></label>`
      )
      .join('');
    const panel = universities.length
      ? `<div class="uni" id="uni-panel" hidden>
          <h3>Escolha sua universidade em ${d.name}</h3>
          <p>Selecione a opção de seu interesse. A escolha será enviada junto com o seu formulário.</p>
          <div class="uni-options" role="radiogroup" aria-label="Universidades em ${d.name}">${options}</div>
          <p class="uni-result" id="uni-result" role="status"></p>
          <p class="note no-margin">Universidades de exemplo, sem parceria afirmada. A lista oficial será divulgada junto com o edital.</p>
        </div>`
      : '';
    return `
      <div class="ph">
        ${media(d, 'hero')}
        <div class="tx"><div class="wrap">
          <h1 class="no-margin">${d.name}</h1>
          <p class="no-margin">${d.tagline}</p>
        </div></div>
      </div>
      <div class="wrap pg-body">
        <h2>Pontos turísticos</h2>
        <div class="gal">${gallery}</div>
        ${panel}
        <div class="two">
          <div><h3>Sobre o destino</h3><p>${d.intro}</p></div>
          <div><h3>Experiência de intercâmbio</h3><p>Aulas de idioma, convivência com estudantes de vários países e rotina cultural. Detalhes variam conforme programa e pacote.</p></div>
          <div><h3>Atividades culturais</h3><p>Passeios, eventos e vivências locais, conforme o pacote contratado.</p></div>
          <div><h3>Cursos</h3><p>Curso de idiomas com teste de nivelamento e opções de 20, 26 ou 32 aulas semanais.</p></div>
        </div>
        <p class="note note--spaced">Espaço reservado para fotografias oficiais dos pontos turísticos e de universidades. Nenhuma parceria específica está sendo afirmada.</p>
        <a class="btn btn--primary" id="dest-cta" href="#contato" data-home data-dest="${d.name}">Tenho interesse em ${d.name}</a>
      </div>`;
  }

  const POLICY_PAGE = `
    <div class="wrap pg-policy">
      <h2>Política de privacidade</h2>
      <p>Os dados enviados no formulário são usados apenas para contato sobre o intercâmbio. Texto jurídico completo a ser inserido antes da publicação oficial.</p>
      <a class="btn btn--primary" href="#inicio" data-home>Voltar ao início</a>
    </div>`;

  function route() {
    const hash = location.hash.slice(1);
    const destination = DESTINATIONS.find((d) => d.slug === hash);
    const page = $('#pg');
    const home = $('#home');

    if (!destination && hash !== 'politica') {
      page.style.display = 'none';
      home.style.display = 'block';
      return;
    }

    home.style.display = 'none';
    page.style.display = 'block';
    page.innerHTML = destination ? destinationPage(destination) : POLICY_PAGE;
    window.scrollTo(0, 0);
  }

  // Lista de universidades dentro de la página de destino
  function setupDestinationPage() {
    const page = $('#pg');
    page.addEventListener('click', (event) => {
      const toggle = event.target.closest('[data-uni-toggle]');
      if (!toggle) return;
      const panel = $('#uni-panel');
      const open = panel.hidden;
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      if (open) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    page.addEventListener('change', (event) => {
      if (event.target.name !== 'uni') return;
      const name = event.target.value;
      $('#uni-result').textContent = `Universidade escolhida: ${name}`;
      $('#dest-cta').dataset.uni = name;
    });
  }

  // Enlaces con data-home: vuelven al inicio si se está en una subpágina
  function setupHomeLinks() {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('[data-home]');
      if (!link) return;

      // Pre-selecciona el destino elegido en el formulario
      if (link.dataset.dest) {
        const fields = $('#lead-form').elements;
        fields.dest.value = link.dataset.dest;
        fields.universidade.value = link.dataset.uni || '';
      }

      if ($('#home').style.display !== 'none') return;

      event.preventDefault();
      history.replaceState(null, '', '#inicio');
      route();
      setTimeout(() => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView();
      }, 50);
    });
  }

  /* INICIO ----------------------------------------------- */
  renderHome();
  setupForm();
  setupMenu();
  setupHomeLinks();
  setupDestinationPage();
  window.addEventListener('hashchange', route);
  route();
})();
