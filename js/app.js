/* ==========================================================================
   RACÓ DE CALMA - Estètica Integral i Benestar
   Interactive App Logic JavaScript (Català)
   ========================================================================== */

// Database of Treatments in Catalan
const treatmentsData = [
  // 1. Tractaments i neteja facial
  {
    id: 'fac-neteja-completa',
    title: 'Neteja Facial completa',
    category: 'facials',
    categoryLabel: 'Neteja Facial',
    price: 65,
    duration: '60 min',
    image: 'images/facial.png',
    shortDesc: 'Higiene facial completa + exfoliació + vapor + extraccio + mascareta + hidratació.',
    fullDesc: 'Regala a la teva pell una neteja profunda i una sensació de frescor renovada.\n\nComençarem amb una neteja inicial per eliminar impureses i restes de maquillatge amb un sabó adequat per a la teva pell.\n\nContinuarem amb una exfoliació suau i vapor facial per preparar la pell i facilitar l’eliminació de les impureses.\n\nA continuació, realitzarem una extracció acurada i aplicarem una mascareta adaptada al teu tipus de pell.\n\nPer completar l’experiència, gaudiràs d’un relaxant massatge facial, de coll i escot, seguit d’un sèrum específic, hidratació i protecció solar.\n\nUn tractament complet que deixarà la teva pell més neta, suau, fresca i cuidada.',
    benefits: [
      'Neteja les impureses de la pell.',
      'Elimina cèl·lules mortes.',
      'Deixa la pell més suau i fresca.',
      'Ajuda a millorar l’aspecte dels porus.',
      'Aporta hidratació i confort.',
      'Proporciona una agradable sensació de relaxació.'
    ],
    skinType: 'Persones que volen mantenir una bona higiene facial, especialment quan noten la pell apagada, amb impureses o amb sensació de brutícia.'
  },
  {
    id: 'fac-resplendor-pur',
    title: 'Resplendor Pur ✨',
    category: 'facials',
    categoryLabel: 'Tractament Facial',
    price: 50,
    duration: '30 min',
    image: 'images/facial.png',
    shortDesc: 'Neteja + exfoliació + hidratació + tractament il·luminador.',
    fullDesc: 'Descobreix una pell més lluminosa, fresca i radiant amb el nostre tractament Resplendor Pur.\n\nComençarem amb una neteja profunda i una exfoliació il·luminadora que ajudarà a eliminar les cèl·lules mortes i prepararà la pell.\n\nAplicarem una mascareta il·luminadora i gaudiràs d’un massatge facial relaxant amb especial atenció al coll i l’escot.\n\nContinuarem amb un sèrum il·luminador, contorn d’ulls i una crema hidratant per deixar la pell confortable i radiant.\n\nFinalitzarem amb protecció solar.\n\nUn tractament pensat per recuperar la lluminositat natural de la pell i donar-li un aspecte més fresc i revitalitzat.',
    benefits: [
      'Aporta lluminositat.',
      'Ajuda a millorar l’aspecte de la pell apagada.',
      'Suavitza la textura de la pell.',
      'Afavoreix una aparença més uniforme.',
      'Hidrata i aporta confort.',
      'Proporciona una sensació de frescor i benestar.'
    ],
    skinType: 'Persones amb la pell apagada, cansada o amb falta de lluminositat.\n\nIdeal per a qui busca un tractament revitalitzant abans d’un esdeveniment o simplement per donar un extra de cura a la pell.'
  },
  {
    id: 'fac-equilibri-hidratic',
    title: 'Equilibri Hidràtic 💧',
    category: 'facials',
    categoryLabel: 'Tractament Facial',
    price: 55,
    duration: '30 min',
    image: 'images/hero.png',
    shortDesc: 'Tractament hidratant per a pells seques/deshidratades.',
    fullDesc: 'Dona a la teva pell l’hidratació que necessita.\n\nEquilibri Hidràtic és un tractament especialment pensat per a pells seques o deshidratades que necessiten recuperar confort i suavitat.\n\nComençarem amb una neteja suau i una exfoliació delicada per preparar la pell.\n\nAplicarem una bruma hidratant i un sèrum específic, acompanyats d’un agradable massatge facial, de coll i escot.\n\nDesprés gaudiràs d’una mascareta intensament hidratant mentre relaxes les mans amb un petit massatge.\n\nFinalitzarem amb contorn d’ulls, crema hidratant i protecció solar.\n\nUna experiència de cura i benestar que deixarà la teva pell més suau, confortable i hidratada.',
    benefits: [
      'Aporta hidratació a la pell.',
      'Ajuda a reduir la sensació de tibantor.',
      'Deixa la pell més suau i confortable.',
      'Millora l’aspecte de la pell seca.',
      'Aporta elasticitat i frescor.',
      'Afavoreix una aparença més lluminosa.'
    ],
    skinType: 'Persones amb pells seques o deshidratades.\n\nEspecialment indicat quan presenten sensació de tibantor, sequedat o falta de confort.'
  },
  {
    id: 'fac-pell-calmada',
    title: 'Pell Calmada 🌿',
    category: 'facials',
    categoryLabel: 'Tractament Facial',
    price: 45,
    duration: '30 min',
    image: 'images/facial.png',
    shortDesc: 'Tractament suau per a pells sensibles o amb sensació de tibantor.',
    fullDesc: 'Un moment de calma per a les pells que necessiten una cura especialment delicada.\n\nComençarem amb una neteja suau i respectuosa, seguida d’una bruma calmant que prepararà la pell per al tractament.\n\nSegons les necessitats de la teva pell, realitzarem una exfoliació molt delicada o l’ometrem si és necessari.\n\nA continuació, aplicarem un sèrum calmant i una mascareta hidratant mentre gaudeixes d’un massatge facial suau i relaxant.\n\nFinalitzarem amb una crema hidratant i protectora i una agradable sensació de frescor amb compreses suaus.\n\nUn tractament pensat per aportar confort, suavitat i benestar a la teva pell.',
    benefits: [
      'Aporta confort a la pell.',
      'Ajuda a disminuir la sensació de tibantor.',
      'Hidrata i suavitza.',
      'Ajuda a mantenir la barrera cutània en bones condicions.',
      'Proporciona una sensació de calma i frescor.',
      'Ofereix una experiència relaxant.'
    ],
    skinType: 'Persones amb pells sensibles, reactives, seques o amb sensació de tibantor que prefereixen un tractament especialment suau i delicat.'
  },

  // 2. Tractament i neteja corporal
  {
    id: 'corp-cos-suau',
    title: 'Cos Suau 🌺',
    category: 'corporals',
    categoryLabel: 'Tractament Corporal',
    price: 55,
    duration: '50 min',
    image: 'images/massage.png',
    shortDesc: 'Exfoliació corporal + hidratació.',
    fullDesc: 'Una carícia floral per a una pell suau, hidratada i radiant!\n\nA Racó de calma hem creat un tractament corporal inspirat en la natura, que combina la neteja, l\'exfoliació i la hidratació amb ingredients florals per deixar la pell més suau, lluminosa i agradable al tacte.\n\nUna experiència perfecta per desconnectar de la rutina i reconnectar amb tu mateixa.\n\nEn què consisteix el tractament?\n\n• Comencem amb una neteja suau amb un gel corporal d\'extractes florals per eliminar la suor i les impureses superficials, deixant la pell fresca i preparada per al tractament.\n\n• Apliquem un exfoliant amb extractes florals i partícules exfoliants suaus per ajudar a eliminar les cèl·lules mortes i millorar la textura de la pell, deixant-la més llisa i suau.\n\n• Cobrim el cos amb una mascareta corporal enriquida amb extractes de flors, com la rosa o la camamilla, per proporcionar una sensació de confort i suavitat.\n\n• La deixem actuar uns minuts mentre gaudeixes d\'un moment de tranquil·litat.\n\n• Retirem suaument les restes de l\'exfoliant i de l\'embolcall per deixar la pell neta i preparada per a la hidratació amb una dutxa calenta.\n\n• Realitzem un massatge corporal suau amb un oli o una crema de textura sedosa i aroma floral per afavorir la relaxació i proporcionar una agradable sensació de benestar.\n\n• Acabem aplicant una crema corporal hidratant amb ingredients d\'origen floral per ajudar a mantenir la pell hidratada, flexible i suau durant més temps.\n\nDurant tot el tractament, gaudiràs d\'una cabina decorada amb flors, llum tènue, música relaxant i una aroma floral delicada que et permetrà desconnectar i gaudir d\'un ambient de pau i serenitat.',
    benefits: [
      'Ajuda a eliminar les cèl·lules mortes i les impureses superficials.',
      'Millora la textura i la suavitat de la pell.',
      'Ajuda a mantenir la hidratació i l\'elasticitat cutània.',
      'Deixa la pell més lluminosa, flexible i agradable al tacte.',
      'Proporciona una sensació de frescor, suavitat i confort.',
      'Afavoreix la relaxació i el benestar emocional.',
      'Ofereix una experiència sensorial inspirada en la natura i les flors.'
    ],
    skinType: 'Aquest tractament està recomanat per a persones que volen millorar la suavitat i la hidratació de la pell, especialment si la tenen seca, aspra o apagada.\n\nTambé és ideal per a aquelles persones que busquen un moment de relaxació, gaudeixen de les aromes florals i volen dedicar temps a la seva cura personal.'
  },
  {
    id: 'corp-pell-sedosa',
    title: 'Pell Sedosa 🥥',
    category: 'corporals',
    categoryLabel: 'Tractament Corporal',
    price: 60,
    duration: '50 min',
    image: 'images/hero.png',
    shortDesc: 'Exfoliació + envoltura/hidratació.',
    fullDesc: 'Una experiència tropical per a una pell suau, hidratada i radiant!\n\nA Racó de calma hem creat un tractament corporal exclusiu que combina neteja, exfoliació, nutrició i relaxació per cuidar la teva pell de cap a peus.\n\nEn què consisteix el tractament?\n\n• Primer comencem amb una neteja suau per eliminar la suor, les impureses i les restes de brutícia, preparant la pell per al tractament.\n\n• Després fem una exfoliació corporal per eliminar les cèl·lules mortes i deixar la pell més llisa i suau al tacte.\n\n• Apliquem una mascareta corporal amb ingredients derivats del coco que ajuden a nodrir i suavitzar la pell.\n\n• La deixem actuar uns minuts perquè puguis gaudir d\'un moment de calma.\n\n• Retirem l\'embolcall amb aigua calenta per deixar la pell neta i preparada per al següent pas.\n\n• Fem un massatge corporal amb un oli o una crema de coco per afavorir la relaxació, proporcionar confort i deixar la pell més flexible i sedosa.\n\n• Acabem aplicant una crema hidratant corporal per mantenir la pell suau, nodrida i lluminosa.\n\nDurant el tractament, gaudiràs d\'una atmosfera tranquil·la, música relaxant, llum suau i una agradable aroma tropical que t\'ajudarà a desconnectar de l\'estrès quotidià.',
    benefits: [
      'Ajuda a eliminar les cèl·lules mortes i les impureses superficials.',
      'Millora la suavitat i la textura de la pell.',
      'Ajuda a mantenir la hidratació i a reduir la sensació de sequedat.',
      'Deixa la pell més flexible, lluminosa i agradable al tacte.',
      'Afavoreix la relaxació i la sensació de benestar.',
      'Converteix la cura corporal en una experiència de desconnexió i plaer.'
    ],
    skinType: 'Està especialment indicat per a persones amb la pell seca, aspra, deshidratada o apagada que volen recuperar-ne la suavitat.\n\nTambé és ideal per a aquelles persones que necessiten desconnectar de la rutina, reduir la sensació d\'estrès i dedicar-se un moment de cura personal.'
  },
  {
    id: 'corp-equilibri-corporal',
    title: 'Equilibri Corporal 🌿',
    category: 'corporals',
    categoryLabel: 'Tractament Corporal',
    price: 58,
    duration: '50 min',
    image: 'images/massage.png',
    shortDesc: 'Tractament corporal relaxant i hidratant.',
    fullDesc: 'Regala al teu cos un moment de calma i benestar amb una neteja corporal profunda, una exfoliació suau i un tractament hidratant amb ingredients naturals.\n\nGaudeix d\'un massatge relaxant que elimina les tensions, deixa la pell suau i nodrida, i et proporciona una agradable sensació de renovació.',
    benefits: [
      'Deixa la pell més suau i nodrida.',
      'Elimina les impureses i les cèl·lules mortes.',
      'Ajuda a reduir l\'estrès i les tensions musculars.',
      'Deixa la pell més llisa i lluminosa.',
      'Proporciona un moment de calma i desconnexió.'
    ],
    skinType: 'Aquest tractament està recomanat per a persones amb la pell seca o deshidratada que volen millorar-ne l\'aspecte i la suavitat.\n\nTambé és ideal per a persones que pateixen estrès, busquen relaxar-se o simplement volen dedicar-se un moment de cura personal.'
  },
  {
    id: 'corp-esquena-pura',
    title: 'Esquena Pura 🪻',
    category: 'corporals',
    categoryLabel: 'Higiene Corporal',
    price: 55,
    duration: '45 min',
    image: 'images/hero.png',
    shortDesc: 'Higiene i cura de l\'esquena.',
    fullDesc: 'Gaudeix d\'una higiene profunda de l\'esquena en un ambient relaxant decorat amb flors de lavanda i una suau aroma floral.\n\nEl tractament inclou una neteja profunda, una exfoliació per eliminar les cèl·lules mortes i una mascareta purificant, acompanyades de productes amb lavanda que deixen la pell neta, suau i fresca.\n\nUn moment perfecte per cuidar la teva pell i desconnectar de l\'estrès!',
    benefits: [
      'Elimina les impureses i l\'excés de greix.',
      'Ajuda a eliminar les cèl·lules mortes i millora la textura de la pell.',
      'Purificació: contribueix a mantenir els porus nets.',
      'Pell més suau, deixa l\'esquena més llisa i amb un aspecte més saludable i fresc.',
      'Relaxació: l\'aroma de lavanda i l\'ambient tranquil afavoreixen la sensació de benestar.'
    ],
    skinType: 'Aquest tractament està recomanat per a persones que tenen l\'esquena amb impureses, porus obstruïts o excés de greix, així com per a aquelles que volen mantenir la pell neta i cuidada.\n\nTambé és ideal per a persones que volen gaudir d\'una experiència relaxant mentre tenen cura del seu cos.'
  },

  // 3. Massatges (segons catàleg oficial)
  {
    id: 'mas-relaxant',
    title: 'Massatge relaxant',
    category: 'masatges',
    categoryLabel: 'Massatge',
    price: 60,
    duration: '50 min',
    image: 'images/massage.png',
    shortDesc: 'Un massatge suau i agradable amb moviments continus per desconnectar, alliberar tensions i crear benestar.',
    fullDesc: 'Un massatge suau i agradable amb moviments continus que ajuda a desconnectar, alliberar tensions i crear una sensació de benestar i calma.',
    benefits: [
      'Afavoreix la relaxació física i mental.',
      'Ajuda a reduir la sensació de tensió muscular.',
      'Millora la sensació de benestar.',
      'Pot afavorir la circulació sanguínia superficial.',
      'Ajuda a desconnectar de l\'estrès del dia a dia.'
    ],
    skinType: '• Persones amb estrès o tensió.\n• Persones que se senten cansades o sobrecarregades.\n• Persones que busquen un moment de relaxació i desconnexió.\n• Persones amb tensió muscular lleu.'
  },
  {
    id: 'mas-descontracturant',
    title: 'Massatge descontracturant',
    category: 'masatges',
    categoryLabel: 'Massatge',
    price: 70,
    duration: '50 min',
    image: 'images/massage.png',
    shortDesc: 'Un massatge agradable amb moviments continus per alliberar tensions i crear una sensació de calma.',
    fullDesc: 'Un massatge suau i agradable amb moviments continus que ajuda a desconnectar, alliberar tensions i crear una sensació de benestar i calma.',
    benefits: [
      'Afavoreix la relaxació física i mental.',
      'Ajuda a reduir la sensació de tensió muscular.',
      'Millora la sensació de benestar.',
      'Pot afavorir la circulació sanguínia superficial.',
      'Ajuda a desconnectar de l\'estrès del dia a dia.'
    ],
    skinType: 'Persones que busquen relaxar-se, reduir tensions quotidianes i gaudir d\'un moment de calma, especialment després de períodes d\'estrès o cansament.'
  },
  {
    id: 'mas-olis-essencials',
    title: 'Massatge amb olis essencials',
    category: 'masatges',
    categoryLabel: 'Massatge',
    price: 60,
    duration: '60 min',
    image: 'images/massage.png',
    shortDesc: 'Massatge corporal relaxant amb olis essencials aromàtics per aportar una agradable sensació de benestar.',
    fullDesc: 'Massatge corporal relaxant amb moviments suaus i envoltants, combinat amb olis essencials aromàtics que aporten una agradable sensació de benestar i relaxació.',
    benefits: [
      'Afavoreix la relaxació física i mental.',
      'Ajuda a disminuir la sensació de tensió muscular.',
      'Contribueix a millorar el benestar general.',
      'Deixa la pell suau i hidratada.',
      'Proporciona una experiència agradable i reconfortant.'
    ],
    skinType: 'Persones que busquen relaxar-se, desconnectar de la rutina i reduir la sensació de tensió o cansament corporal.'
  }
];

// Current State variables
let currentTab = 'inicio';
let selectedTreatmentForModal = null;
let currentBookingStep = 1;

// Booking State
let bookingData = {
  serviceId: '',
  serviceTitle: '',
  servicePrice: 0,
  specialist: 'Lara Bilc (Directora de Corporals)',
  date: '',
  time: '',
  clientName: '',
  clientPhone: '',
  clientEmail: '',
  notes: ''
};

// DOM Content Loaded Handler
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initTreatmentsGrid();
  initFiltersAndSearch();
  initProductsShowcase();
  initSostenibilitat();
  initBookingWizard();
  initFaqAccordion();
  initContactForm();
  checkUrlHash();

  window.addEventListener('hashchange', checkUrlHash);
});

/* ==========================================================================
   NAVIGATION & TAB SWITCHING
   ========================================================================== */
function initNavigation() {
  const navElements = document.querySelectorAll('[data-tab]');
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinksContainer = document.querySelector('.nav-links');

  navElements.forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = el.getAttribute('data-tab');
      if (tabId) {
        switchTab(tabId);
      }

      if (navLinksContainer && navLinksContainer.classList.contains('mobile-open')) {
        navLinksContainer.classList.remove('mobile-open');
      }
    });
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const parentItem = link.closest('[data-tab]');
      if (parentItem) {
        const tabId = parentItem.getAttribute('data-tab');
        switchTab(tabId);
      }
    });
  });

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinksContainer.classList.toggle('mobile-open');
    });
  }

  window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });
}

function switchTab(tabId, filterCategory = null) {
  const pages = document.querySelectorAll('.tab-page');
  const navItems = document.querySelectorAll('.nav-item');
  
  const targetPage = document.getElementById(`tab-${tabId}`);
  if (!targetPage) return;

  pages.forEach(p => p.classList.remove('active-page'));
  
  navItems.forEach(n => {
    if (n.getAttribute('data-tab') === tabId) {
      n.classList.add('active');
    } else {
      n.classList.remove('active');
    }
  });

  targetPage.classList.add('active-page');
  currentTab = tabId;

  if (history.pushState) {
    history.pushState(null, null, `#${tabId}`);
  } else {
    window.location.hash = tabId;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (tabId === 'tratamientos') {
    const targetFilter = filterCategory || (document.querySelector('.filter-btn.active') ? document.querySelector('.filter-btn.active').getAttribute('data-filter') : 'facials');
    const filterBtn = document.querySelector(`.filter-btn[data-filter="${targetFilter}"]`);
    if (filterBtn) {
      filterBtn.click();
    }
  } else if (tabId === 'productes') {
    const container = document.getElementById('products-showcase-container');
    if (container && container.children.length === 0) {
      renderProductsShowcase('all');
    }
  } else if (tabId === 'sostenibilitat') {
    const odsContainer = document.getElementById('ods-list-container');
    if (odsContainer && odsContainer.children.length === 0) {
      renderOdsSection();
    }
  }
}

function checkUrlHash() {
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById(`tab-${hash}`)) {
    switchTab(hash);
  }
}

/* ==========================================================================
   TREATMENTS DISPLAY & SEARCH
   ========================================================================== */
function initTreatmentsGrid() {
  const facialsOnly = treatmentsData.filter(t => t.category === 'facials');
  renderTreatments(facialsOnly, 'home-treatments-grid', 3); // Home highlights
  filterAndRender('facials', ''); // Full catalog filtered to facials by default (4 items)
}

function renderTreatments(items, containerId, limit = null) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';
  const list = limit ? items.slice(0, limit) : items;

  if (list.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-medium);">
        <p style="font-size: 1.2rem;">No s'han trobat tractaments amb aquest criteri de cerca.</p>
        <button onclick="resetFilters()" class="btn-card-details" style="margin-top: 15px; display: inline-block; width: auto; padding: 10px 24px;">Veure tots els tractaments</button>
      </div>
    `;
    return;
  }

  list.forEach(item => {
    const card = document.createElement('div');
    card.className = 'treatment-card';
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <span class="card-badge">${item.categoryLabel}</span>
        <span class="card-price-tag">${item.price}€</span>
      </div>
      <div class="card-content">
        <h3 class="card-title">${item.title}</h3>
        <div class="card-meta">
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 16 14"></polyline></svg> ${item.duration}</span>
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 10 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> Orgànic</span>
        </div>
        <p class="card-desc">${item.shortDesc}</p>
        <div class="card-actions">
          <button class="btn-card-details" onclick="openTreatmentModal('${item.id}')">Saber-ne més</button>
          <button class="btn-card-book" onclick="startBookingWithService('${item.id}')">Reserva cita</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function initFiltersAndSearch() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('treatment-search-input');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      filterAndRender(category, searchInput ? searchInput.value : '');
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const activeFilterBtn = document.querySelector('.filter-btn.active');
      const category = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'facials';
      filterAndRender(category, e.target.value);
    });
  }
}

function filterAndRender(category, query) {
  let filtered = treatmentsData;

  if (category && category !== 'all') {
    filtered = filtered.filter(t => t.category === category);
  }

  if (query.trim() !== '') {
    const q = query.toLowerCase();
    filtered = filtered.filter(t => 
      t.title.toLowerCase().includes(q) || 
      t.shortDesc.toLowerCase().includes(q) ||
      t.categoryLabel.toLowerCase().includes(q)
    );
  }

  renderTreatments(filtered, 'all-treatments-grid');
}

function resetFilters() {
  const searchInput = document.getElementById('treatment-search-input');
  if (searchInput) searchInput.value = '';
  const firstFilter = document.querySelector('.filter-btn[data-filter="facials"]');
  if (firstFilter) firstFilter.click();
}

/* ==========================================================================
   TREATMENT DETAIL MODAL
   ========================================================================== */
function openTreatmentModal(treatmentId) {
  const item = treatmentsData.find(t => t.id === treatmentId);
  if (!item) return;

  const modal = document.getElementById('treatment-detail-modal');
  if (!modal) return;

  document.getElementById('detail-modal-title').textContent = item.title;
  document.getElementById('detail-modal-category').textContent = item.categoryLabel;
  document.getElementById('detail-modal-price').textContent = `${item.price}€`;
  document.getElementById('detail-modal-duration').textContent = item.duration;
  document.getElementById('detail-modal-img').src = item.image;
  document.getElementById('detail-modal-desc').textContent = item.fullDesc;
  document.getElementById('detail-modal-skintype').textContent = item.skinType;

  const benefitsList = document.getElementById('detail-modal-benefits');
  benefitsList.innerHTML = '';
  item.benefits.forEach(b => {
    const li = document.createElement('li');
    li.style.marginBottom = '6px';
    li.innerHTML = `✓ ${b}`;
    benefitsList.appendChild(li);
  });

  const bookBtn = document.getElementById('detail-modal-book-btn');
  bookBtn.onclick = () => {
    closeModal('treatment-detail-modal');
    startBookingWithService(item.id);
  };

  modal.classList.add('active');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
}

/* ==========================================================================
   INTERACTIVE APPOINTMENT BOOKING WIZARD
   ========================================================================== */
function initBookingWizard() {
  populateServiceOptions();
  setMinBookingDate();
}

function populateServiceOptions() {
  const container = document.getElementById('booking-service-grid');
  if (!container) return;

  container.innerHTML = '';
  treatmentsData.forEach(t => {
    const option = document.createElement('div');
    option.className = 'service-option-card';
    option.setAttribute('data-id', t.id);
    option.onclick = () => selectServiceForBooking(t.id);
    option.innerHTML = `
      <h5>${t.title}</h5>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:0.85rem; color: var(--text-light);">${t.duration}</span>
        <span style="font-weight:700; color:var(--primary-pink-dark);">${t.price}€</span>
      </div>
    `;
    container.appendChild(option);
  });
}

function openBookingModal() {
  currentBookingStep = 1;
  updateWizardStepView();
  const modal = document.getElementById('booking-modal');
  if (modal) modal.classList.add('active');
}

function startBookingWithService(serviceId) {
  openBookingModal();
  selectServiceForBooking(serviceId);
  nextBookingStep(2);
}

function selectServiceForBooking(serviceId) {
  const item = treatmentsData.find(t => t.id === serviceId);
  if (!item) return;

  bookingData.serviceId = item.id;
  bookingData.serviceTitle = item.title;
  bookingData.servicePrice = item.price;

  document.querySelectorAll('.service-option-card').forEach(c => {
    if (c.getAttribute('data-id') === serviceId) {
      c.classList.add('selected');
    } else {
      c.classList.remove('selected');
    }
  });

  const nextBtn = document.getElementById('wizard-next-btn-1');
  if (nextBtn) nextBtn.disabled = false;
}

function setMinBookingDate() {
  const dateInput = document.getElementById('booking-date-input');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
    dateInput.value = `${yyyy}-${mm}-${dd}`;
    bookingData.date = dateInput.value;
  }
}

function selectTimeSlot(btn, time) {
  document.querySelectorAll('.time-slot-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  bookingData.time = time;
}

function nextBookingStep(targetStep) {
  if (targetStep === 2 && !bookingData.serviceId) {
    showToast('Si us plau, selecciona un tractament primer');
    return;
  }

  if (targetStep === 3) {
    const dateVal = document.getElementById('booking-date-input').value;
    if (!dateVal) {
      showToast('Si us plau, selecciona una data');
      return;
    }
    if (!bookingData.time) {
      showToast('Si us plau, selecciona una hora per a la cita');
      return;
    }
    bookingData.date = dateVal;
    bookingData.specialist = document.getElementById('booking-specialist-select').value;
  }

  if (targetStep === 4) {
    const name = document.getElementById('booking-name').value.trim();
    const phone = document.getElementById('booking-phone').value.trim();
    const email = document.getElementById('booking-email').value.trim();

    if (!name || !phone || !email) {
      showToast('Si us plau completa el teu nom, telèfon i correu electrònic');
      return;
    }

    bookingData.clientName = name;
    bookingData.clientPhone = phone;
    bookingData.clientEmail = email;
    bookingData.notes = document.getElementById('booking-notes').value.trim();

    renderBookingSummary();
  }

  currentBookingStep = targetStep;
  updateWizardStepView();
}

function prevBookingStep(targetStep) {
  currentBookingStep = targetStep;
  updateWizardStepView();
}

function updateWizardStepView() {
  document.querySelectorAll('.wizard-step-item').forEach((item, index) => {
    const stepNum = index + 1;
    item.classList.remove('active', 'completed');
    if (stepNum === currentBookingStep) {
      item.classList.add('active');
    } else if (stepNum < currentBookingStep) {
      item.classList.add('completed');
    }
  });

  document.querySelectorAll('.wizard-content-step').forEach((step, index) => {
    if (index + 1 === currentBookingStep) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });

  const backBtn = document.getElementById('wizard-back-btn');
  const nextBtn = document.getElementById('wizard-next-btn-1');
  const finishBtn = document.getElementById('wizard-finish-btn');

  if (backBtn && nextBtn && finishBtn) {
    if (currentBookingStep === 1) {
      backBtn.style.visibility = 'hidden';
      nextBtn.style.display = 'inline-flex';
      finishBtn.style.display = 'none';
    } else if (currentBookingStep === 4) {
      backBtn.style.visibility = 'visible';
      nextBtn.style.display = 'none';
      finishBtn.style.display = 'inline-flex';
    } else {
      backBtn.style.visibility = 'visible';
      nextBtn.style.display = 'inline-flex';
      finishBtn.style.display = 'none';
    }
  }
}

function renderBookingSummary() {
  const summaryBox = document.getElementById('booking-summary-box');
  if (!summaryBox) return;

  const code = 'RC-' + Math.floor(1000 + Math.random() * 9000);

  summaryBox.innerHTML = `
    <div style="background: var(--primary-pink-light); padding: 20px; border-radius: var(--radius-md); border: 1px solid var(--border-color); text-align: center; margin-bottom: 20px;">
      <span style="font-size: 0.8rem; font-weight: 700; color: var(--primary-pink-dark); text-transform: uppercase;">Codi de Reserva</span>
      <h3 style="font-size: 2rem; color: var(--primary-pink-dark); font-family: var(--font-heading);">${code}</h3>
    </div>
    <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.95rem;">
      <p><strong>Tractament:</strong> ${bookingData.serviceTitle} (${bookingData.servicePrice}€)</p>
      <p><strong>Especialista:</strong> ${bookingData.specialist}</p>
      <p><strong>Data i Hora:</strong> ${bookingData.date} a les ${bookingData.time}h</p>
      <p><strong>Client:</strong> ${bookingData.clientName} (${bookingData.clientPhone})</p>
      <p><strong>Email:</strong> ${bookingData.clientEmail}</p>
      ${bookingData.notes ? `<p><strong>Observacions:</strong> ${bookingData.notes}</p>` : ''}
    </div>
  `;
}

function finalizeBooking() {
  showToast('🎉 ¡Cita reservada amb èxit! T\'hem enviat la confirmació.');
  closeModal('booking-modal');
}

/* ==========================================================================
   ELS NOSTRES PRODUCTES (Cosmètica Facial, Corporal i Massatges)
   ========================================================================== */
const productsData = [
  // 1. Cosmètica facial
  {
    id: 'prod-llet-netejadora',
    name: 'Llet netejadora',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/llet-netejadora.png',
    point1Label: 'Principi actiu',
    point1Value: 'Oli d\'oliva',
    point2Label: 'Excipient',
    point2Value: 'Aigua i Triglicèrids caprílics/càprics.'
  },
  {
    id: 'prod-gel-netejador-facial',
    name: 'Gel netejador facial',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/gel-netejador-facial.png',
    point1Label: 'Principi actiu',
    point1Value: 'Te verd',
    point2Label: 'Excipient',
    point2Value: 'Lauryl Glucoside'
  },
  {
    id: 'prod-aigua-micellar',
    name: 'Aigua micel·lar',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/aigua-micellar.png',
    point1Label: 'Principi actiu',
    point1Value: 'Frambuesa',
    point2Label: 'Excipient',
    point2Value: 'Decyl Glucoside'
  },
  {
    id: 'prod-tonic-facial',
    name: 'Tònic facial',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/tonic-facial.png',
    point1Label: 'Principi actiu',
    point1Value: 'Calèndula',
    point2Label: 'Excipient',
    point2Value: 'Aigua de lavanda i Decyl Glucoside'
  },
  {
    id: 'prod-exfoliant-scrub-facial',
    name: 'Exfoliant scrub facial',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/exfoliant-scrub-facial.png',
    point1Label: 'Principi actiu',
    point1Value: 'Partícules de pinyol d\'albercoc',
    point2Label: 'Excipient',
    point2Value: 'Xanthan Gum i Triglicèrids caprílics/càprics'
  },
  {
    id: 'prod-peeling-enzimatic',
    name: 'Peeling enzimàtic',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/peeling-enzimatic.png',
    point1Label: 'Principi actiu',
    point1Value: 'Papaïna (enzima de la papaia)',
    point2Label: 'Excipient',
    point2Value: 'Base en gel o crema aquosa'
  },
  {
    id: 'prod-serum-facial-detox',
    name: 'Sèrum facial Renovador Detox',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/serum-facial-detox.png',
    point1Label: 'Principi actiu',
    point1Value: 'Àcid hialurònic hidrolitzat',
    point2Label: 'Excipient',
    point2Value: 'Sclerotium Gum i Xanthan Gum i suc d\'aloe vera'
  },
  {
    id: 'prod-oli-massatge-facial',
    name: 'Oli de massatge facial',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/oli-massatge-facial.png',
    point1Label: 'Principi actiu',
    point1Value: 'Oli d\'argàn',
    point2Label: 'Excipient',
    point2Value: 'Component lipídic.'
  },
  {
    id: 'prod-mascara-hidratant',
    name: 'Màscara hidratant',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/mascara-hidratant.png',
    point1Label: 'Principi actiu',
    point1Value: 'Oli de xufa (chufa)',
    point2Label: 'Excipient',
    point2Value: 'Aigua i suc d\'aloe vera'
  },
  {
    id: 'prod-mascara-purificant',
    name: 'Màscara purificant',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/mascara-purificant.png',
    point1Label: 'Principi actiu',
    point1Value: 'Carbó activat',
    point2Label: 'Excipient',
    point2Value: 'Stearyl Alcohol i aloe vera'
  },
  {
    id: 'prod-mascara-calmant',
    name: 'Màscara calmant',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/mascara-calmant.png',
    point1Label: 'Principi actiu',
    point1Value: 'Camamilla',
    point2Label: 'Excipient',
    point2Value: 'Aigua i aloe vera'
  },
  {
    id: 'prod-crema-hidratant',
    name: 'Crema hidratant',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/crema-hidratant.png',
    point1Label: 'Principi actiu',
    point1Value: 'Àcid hialurònic',
    point2Label: 'Excipient',
    point2Value: 'Aigua i aloe vera, glicerina.'
  },
  {
    id: 'prod-crema-nutritiva',
    name: 'Crema nutritiva',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/crema-nutritiva.png',
    point1Label: 'Principi actiu',
    point1Value: 'Mantega de karité',
    point2Label: 'Excipient',
    point2Value: 'Coco-caprylate i glicerina'
  },
  {
    id: 'prod-crema-antiarrugues',
    name: 'Crema antiarrugues',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/crema-antiarrugues.png',
    point1Label: 'Principi actiu',
    point1Value: 'Àcid hialurònic',
    point2Label: 'Excipient',
    point2Value: 'Aigua i aloe vera, Coco-caprylate/caprate.'
  },
  {
    id: 'prod-contorn-dulls',
    name: 'Contorn d\'ulls',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/contorn-dulls.png',
    point1Label: 'Principi actiu',
    point1Value: 'Cafeïna',
    point2Label: 'Excipient',
    point2Value: 'Triglicèrids caprílics/càprics.'
  },
  {
    id: 'prod-protector-solar',
    name: 'Protector solar SPF 50',
    category: 'facial',
    categoryLabel: 'Cosmètica facial',
    image: 'images/products/protector-solar.png',
    point1Label: 'Principi actiu',
    point1Value: 'Òxid de zinc',
    point2Label: 'Excipient',
    point2Value: 'Tocopherol i aigua'
  },

  // 2. Cosmètica corporal
  {
    id: 'prod-gel-netejador-corporal',
    name: 'Gel netejador corporal',
    category: 'corporal',
    categoryLabel: 'Cosmètica corporal',
    image: 'images/products/gel-netejador-corporal.png',
    point1Label: 'Principi actiu',
    point1Value: 'Camamilla',
    point2Label: 'Excipient',
    point2Value: 'Aigua, glicerina i àcid cítric'
  },
  {
    id: 'prod-exfoliant-corporal',
    name: 'Exfoliant corporal',
    category: 'corporal',
    categoryLabel: 'Cosmètica corporal',
    image: 'images/products/exfoliant-corporal.png',
    point1Label: 'Principi actiu',
    point1Value: 'Sal marina',
    point2Label: 'Excipient',
    point2Value: 'Aigua, glicerina i agents espessidors'
  },
  {
    id: 'prod-embolcalls-corporals',
    name: 'Embolcalls corporals',
    category: 'corporal',
    categoryLabel: 'Cosmètica corporal',
    image: 'images/products/embolcalls-corporals.png',
    point1Label: 'Principi actiu',
    point1Value: 'Argila verda',
    point2Label: 'Excipient',
    point2Value: 'Aigua i agents espessidors'
  },
  {
    id: 'prod-crema-hidratant-corporal',
    name: 'Crema hidratant corporal',
    category: 'corporal',
    categoryLabel: 'Cosmètica corporal',
    image: 'images/products/crema-hidratant-corporal.png',
    point1Label: 'Principi actiu',
    point1Value: 'Oli d\'oliva',
    point2Label: 'Excipient',
    point2Value: 'Aigua, glicerina i alcohol cetearílic'
  },
  {
    id: 'prod-crema-reafirmant',
    name: 'Crema reafirmant',
    category: 'corporal',
    categoryLabel: 'Cosmètica corporal',
    image: 'images/products/crema-reafirmant.png',
    point1Label: 'Principi actiu',
    point1Value: 'Centella asiàtica',
    point2Label: 'Excipient',
    point2Value: 'Aigua, glicerina i alcohol cetearílic'
  },
  {
    id: 'prod-crema-anticellulitica',
    name: 'Crema anticel·lulítica',
    category: 'corporal',
    categoryLabel: 'Cosmètica corporal',
    image: 'images/products/crema-anticellulitica.png',
    point1Label: 'Principi actiu',
    point1Value: 'Cafeïna',
    point2Label: 'Excipient',
    point2Value: 'Aigua, glicerina i olis vegetals'
  },
  {
    id: 'prod-oli-corporal',
    name: 'Oli corporal',
    category: 'corporal',
    categoryLabel: 'Cosmètica corporal',
    image: 'images/products/oli-corporal.png',
    point1Label: 'Principi actiu',
    point1Value: 'Oli d\'alvocat',
    point2Label: 'Excipient',
    point2Value: 'Oli de gira-sol i vitamina E'
  },

  // 3. Productes per a massatges
  {
    id: 'prod-oli-ametlles-dolces',
    name: 'Oli d\'ametlles dolces',
    category: 'massatge',
    categoryLabel: 'Productes per a massatges',
    image: 'images/products/oli-ametlles-dolces.png',
    point1Label: 'Format',
    point1Value: '100 ml',
    point2Label: 'Aplicació',
    point2Value: 'Oli vegetal natural per a massatges corporals.'
  },
  {
    id: 'prod-oli-jojoba',
    name: 'Oli de jojoba',
    category: 'massatge',
    categoryLabel: 'Productes per a massatges',
    image: 'images/products/oli-jojoba.png',
    point1Label: 'Format',
    point1Value: '100 ml',
    point2Label: 'Aplicació',
    point2Value: 'Oli vegetal natural per a massatge i hidratació de la pell.'
  },
  {
    id: 'prod-oli-coco',
    name: 'Oli de coco',
    category: 'massatge',
    categoryLabel: 'Productes per a massatges',
    image: 'images/products/oli-coco.png',
    point1Label: 'Format',
    point1Value: '100 ml',
    point2Label: 'Aplicació',
    point2Value: 'Oli vegetal nutritiu per a massatges relaxants.'
  },
  {
    id: 'prod-oli-massatge-neutre',
    name: 'Oli de massatge neutre',
    category: 'massatge',
    categoryLabel: 'Productes per a massatges',
    image: 'images/products/oli-massatge-neutre.png',
    point1Label: 'Format',
    point1Value: '250 ml',
    point2Label: 'Aplicació',
    point2Value: 'Oli base neutre suau per a sessions de massatge.'
  },
  {
    id: 'prod-crema-massatge',
    name: 'Crema de massatge',
    category: 'massatge',
    categoryLabel: 'Productes per a massatges',
    image: 'images/products/crema-massatge.png',
    point1Label: 'Format',
    point1Value: '200 ml',
    point2Label: 'Aplicació',
    point2Value: 'Crema corporal de textura lliscant per a massatges.'
  },
  {
    id: 'prod-balsam-corporal',
    name: 'Bàlsam corporal',
    category: 'massatge',
    categoryLabel: 'Productes per a massatges',
    image: 'images/products/balsam-corporal.png',
    point1Label: 'Format',
    point1Value: '100 ml',
    point2Label: 'Aplicació',
    point2Value: 'Bàlsam nutritiu per a massatge i cura corporal.'
  },
  {
    id: 'prod-olis-essencials',
    name: 'Olis essencials',
    category: 'massatge',
    categoryLabel: 'Productes per a massatges',
    image: 'images/products/olis-essencials.png',
    point1Label: 'Format',
    point1Value: '10 ml',
    point2Label: 'Aplicació',
    point2Value: 'Essències aromàtiques per combinar amb els massatges.'
  }
];

function initProductsShowcase() {
  const container = document.getElementById('products-showcase-container');
  if (!container) return;

  renderProductsShowcase('all');
}

function filterProducts(category, btnEl) {
  const filterBtns = document.querySelectorAll('.product-filter-btn');
  filterBtns.forEach(b => b.classList.remove('active'));
  if (btnEl) {
    btnEl.classList.add('active');
  } else {
    const matching = document.querySelector(`.product-filter-btn[data-product-filter="${category}"]`);
    if (matching) matching.classList.add('active');
  }
  renderProductsShowcase(category || 'all');
}

function renderProductsShowcase(filterCategory) {
  const container = document.getElementById('products-showcase-container');
  if (!container) return;

  const sections = [
    { key: 'facial', title: 'Cosmètica facial', banner: 'images/products/banner-facial.png' },
    { key: 'corporal', title: 'Cosmètica corporal', banner: 'images/products/banner-corporal.png' },
    { key: 'massatge', title: 'Productes per a massatges', banner: 'images/products/banner-massatges.png' }
  ];

  const activeSections = filterCategory === 'all'
    ? sections
    : sections.filter(s => s.key === filterCategory);

  container.innerHTML = '';

  activeSections.forEach(sec => {
    const items = productsData.filter(p => p.category === sec.key);
    if (items.length === 0) return;

    const sectionEl = document.createElement('div');
    sectionEl.className = 'products-category-block';

    const rowsHtml = items.map((item, idx) => {
      const sideClass = idx % 2 === 0 ? 'zig-left' : 'zig-right';
      return `
        <div class="product-zig-row ${sideClass}">
          <div class="product-zig-visual">
            <div class="product-img-frame">
              <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
          </div>
          <div class="product-zig-connector" aria-hidden="true">
            <span class="product-zig-dot"></span>
          </div>
          <div class="product-zig-info">
            <h3 class="product-zig-title">${item.name}</h3>
            <ul class="product-zig-points">
              <li><strong>${item.point1Label}:</strong> ${item.point1Value}</li>
              <li><strong>${item.point2Label}:</strong> ${item.point2Value}</li>
            </ul>
          </div>
        </div>
      `;
    }).join('');

    sectionEl.innerHTML = `
      <div class="products-category-header">
        <h2 class="products-category-title">${sec.title}</h2>
      </div>
      <div class="products-category-banner">
        <img src="${sec.banner}" alt="${sec.title} Racó de Calma" loading="lazy">
      </div>
      <div class="products-zigzag-board">
        <div class="products-zigzag-spine" aria-hidden="true"></div>
        ${rowsHtml}
      </div>
    `;

    container.appendChild(sectionEl);
  });
}

/* ==========================================================================
   SOSTENIBILITAT (ELS 17 ODS AL CENTRE D'ESTÈTICA)
   ========================================================================== */
const odsWheelColors = [
  '#E5243B', '#DDA63A', '#4C9F38', '#C5192D', '#FF3A21', '#26BDE2',
  '#FCC30B', '#A21942', '#FD6925', '#DD1367', '#FD9D24', '#BF8B2E',
  '#3F7E44', '#0A97D9', '#56C02B', '#00689D', '#19486A'
];

const odsData = [
  {
    num: 1,
    title: 'Fi de la pobresa:',
    color: '#E5243B',
    text: 'Hem creat una campanya solidària amb l\'ajuda de la Creu Roja, en què una part dels beneficis d\'un tractament es destini a famílies amb dificultats econòmiques.',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="7" r="1.8"/><path d="M3.5 10.5c0-.8.9-1.5 2-1.5s2 .7 2 1.5V15h-1v4H4.5v-4h-1v-4.5z"/><circle cx="12" cy="6.5" r="2"/><path d="M9.5 10.2c0-.9 1.1-1.7 2.5-1.7s2.5.8 2.5 1.7V15h-1.2v4h-2.6v-4H9.5v-4.8z"/><circle cx="18.5" cy="7" r="1.8"/><path d="M16.5 10.5c0-.8.9-1.5 2-1.5s2 .7 2 1.5V15h-1v4h-2v-4h-1v-4.5z"/></svg>'
  },
  {
    num: 2,
    title: 'Fam zero:',
    color: '#DDA63A',
    text: 'Col·laborem amb Càritas de Lleida fent una recollida d\'aliments al centre 1 vegada al mes.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 13h16a8 8 0 0 1-16 0Z" fill="currentColor" stroke="none"/><path d="M8 9c0-1.5 1-2 1-3.5M12 9c0-1.5 1-2 1-3.5M16 9c0-1.5 1-2 1-3.5"/></svg>'
  },
  {
    num: 3,
    title: 'Salut i benestar:',
    color: '#4C9F38',
    text: 'Fem jornades de benestar gratuïtes un cop al mes a la Parròquia de la Verge dels Pobres (Secà Sant Pere), oferint massatges relaxants a persones que passen per situacions d\'estrès.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 13 7.5 13 10 7 13.5 18 16 13 21 13"/><path d="M19.5 7.5a2.1 2.1 0 0 0-3 0l-.5.5-.5-.5a2.1 2.1 0 0 0-3 3l3.5 3.5 3.5-3.5a2.1 2.1 0 0 0 0-3z" fill="currentColor" stroke="none" transform="translate(2, -1) scale(0.75)"/></svg>'
  },
  {
    num: 4,
    title: 'Educació de qualitat:',
    color: '#C5192D',
    text: 'Fem contingut en les nostres xarxes socials per ensenyar a les clientes a cuidar correctament la seva pell.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 6.5C2 5.7 2.7 5 3.5 5H11v13H3.5c-.8 0-1.5.7-1.5 1.5V6.5z" fill="currentColor" stroke="none" opacity="0.9"/><path d="M22 6.5c0-.8-.7-1.5-1.5-1.5H13v13h7.5c.8 0 1.5.7 1.5 1.5V6.5z" fill="currentColor" stroke="none" opacity="0.9"/><path d="M12 5v14" stroke="#C5192D" stroke-width="1.5"/></svg>'
  },
  {
    num: 5,
    title: 'Igualtat de gènere:',
    color: '#FF3A21',
    text: 'Hem creat una campanya que promogui la bellesa sense estereotips i que reivindiqui que tothom pugui sentir-se bé amb el seu cos.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="10" r="4.5"/><path d="M11 14.5v5.5M8.5 17.5h5"/><path d="M14.5 6.5L19 2M15.5 2H19v3.5"/></svg>'
  },
  {
    num: 6,
    title: 'Aigua neta i sanejament:',
    color: '#26BDE2',
    text: 'Tenim instal·lats sistemes d\'estalvi d\'aigua, com aixetes amb sensor, per reduir el consum i evitar el malbaratament d\'aigua.',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h12l-1.8 11.5h-2.5L12 20l-1.7-3.5H7.8L6 5zm6 3.5s-2.5 2.9-2.5 4.4a2.5 2.5 0 0 0 5 0c0-1.5-2.5-4.4-2.5-4.4z"/></svg>'
  },
  {
    num: 7,
    title: 'Energia assequible i no contaminant:',
    color: '#FCC30B',
    text: 'Tenim instal·lades plaques solars per alimentar part dels aparells i la il·luminació del centre.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/></svg>'
  },
  {
    num: 8,
    title: 'Treball digne i creixement econòmic:',
    color: '#A21942',
    text: 'Oferim formació professional a nois i noies que vinguin de pràctiques i joves que vulguin començar a treballar en el sector de l\'estètica.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><rect x="5.5" y="13" width="3" height="5" fill="currentColor" stroke="none"/><rect x="10.5" y="10" width="3" height="8" fill="currentColor" stroke="none"/><rect x="15.5" y="7" width="3" height="11" fill="currentColor" stroke="none"/><polyline points="5 10 11 6 14 8 19 3.5"/><polyline points="16 3.5 19 3.5 19 6.5"/></svg>'
  },
  {
    num: 9,
    title: 'Indústria, innovació i infraestructures:',
    color: '#FD6925',
    text: 'Col·laborem amb el laboratori Lacoderm, situat a Lleida, per desenvolupar i fabricar els productes de la nostra pròpia marca, utilitzant processos innovadors, segurs i més respectuosos amb el medi ambient.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><polygon points="12 3 16.5 5.5 12 8 7.5 5.5" fill="currentColor" stroke="none"/><polygon points="7 12.5 11.5 15 7 17.5 2.5 15" fill="currentColor" stroke="none"/><polygon points="17 12.5 21.5 15 17 17.5 12.5 15" fill="currentColor" stroke="none"/><path d="M7.5 6.5v4.5l4.5 2.5 4.5-2.5V6.5" opacity="0.85"/><path d="M2.5 16v4l4.5 2.2 4.5-2.2v-4" opacity="0.85"/><path d="M12.5 16v4l4.5 2.2 4.5-2.2v-4" opacity="0.85"/></svg>'
  },
  {
    num: 10,
    title: 'Reducció de les desigualtats:',
    color: '#DD1367',
    text: 'Hem establert una tarifa especial per a persones amb discapacitat o amb dificultats econòmiques perquè puguin accedir als tractaments.',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.5 3h-5L12 3zm0 18l-2.5-3h5L12 21zM3 12l3-2.5v5L3 12zm18 0l-3 2.5v-5L21 12z"/><rect x="8.5" y="9" width="7" height="2" rx="0.5"/><rect x="8.5" y="13" width="7" height="2" rx="0.5"/></svg>'
  },
  {
    num: 11,
    title: 'Ciutats i comunitats sostenibles:',
    color: '#FD9D24',
    text: 'Col·laborem amb La Marató de 3Cat participant en activitats solidàries i fent donacions per contribuir a la recerca i ajudar les persones afectades.',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="11" width="4" height="9"/><rect x="9" y="5" width="5" height="15"/><rect x="16" y="9" width="5" height="11"/><rect x="10.5" y="7" width="2" height="2" fill="#FD9D24"/><rect x="10.5" y="11" width="2" height="2" fill="#FD9D24"/><rect x="17.5" y="11" width="2" height="2" fill="#FD9D24"/></svg>'
  },
  {
    num: 12,
    title: 'Producció i consum responsable:',
    color: '#BF8B2E',
    text: 'Tenim creat un programa de retorn d\'envasos de la nostra marca: les clientes que tornin els recipients buits rebran un descompte en la pròxima compra.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18.2 8.8A4 4 0 0 1 18 15c-2.2 0-4.2-3-6-6s-3.8-6-6-6a4 4 0 0 0 0 8c2.2 0 4.2-3 6-6" transform="translate(0, 3)"/></svg>'
  },
  {
    num: 13,
    title: 'Acció per el clima:',
    color: '#3F7E44',
    text: 'Ens hem proposat plantar un arbre per cada 50 tractaments venuts en una campanya especial de Racó de Calma.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/></svg>'
  },
  {
    num: 14,
    title: 'Vida submarina:',
    color: '#0A97D9',
    text: 'Elaborem cosmètics de la nostra marca evitant ingredients contaminants, com els microplàstics, per reduir l\'impacte sobre els ecosistemes marins.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8c2-1.5 4 1.5 6 0s4 1.5 6 0 4 1.5 6 0"/><path d="M6 15.5c2.5-2.5 6.5-2.5 9.5 0l3-2v4l-3-2c-3 2.5-7 2.5-9.5 0z" fill="currentColor" stroke="none"/></svg>'
  },
  {
    num: 15,
    title: 'Vida d\'ecosistemes terrestres:',
    color: '#56C02B',
    text: 'Tenim una línia de cosmètica amb ingredients d\'origen vegetal procedents de proveïdors que respectin la biodiversitat.',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4a4.5 4.5 0 0 0-4.2 6.1A3.5 3.5 0 0 0 8.5 16h2.2v3h2.6v-3h2.2a3.5 3.5 0 0 0 .7-5.9A4.5 4.5 0 0 0 12 4z"/><rect x="4" y="19" width="16" height="1.8" rx="0.9"/></svg>'
  },
  {
    num: 16,
    title: 'Pau, justícia i institucions sòlides:',
    color: '#00689D',
    text: 'Oferim un compromís de transparència amb les clientes, proporcionant informació clara i honesta sobre els ingredients, els preus i l\'origen dels productes.',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 6.5c-1.8.2-3.2 1.4-4 2.8-1.4-1.2-3.3-1.6-5-.8l-.6.3 1.4 1.6-3.8 1.2c-.8.2-1.5.8-1.8 1.6-.2.5.3 1 .8.8l2.5-.6c-.4 1-.2 2.2.6 3l3.8-1.4c1.8-.7 3.2-2.2 3.8-4.1l.4-1.5 2-.5c.4-.1.5-.6.2-.9l-.8-.5c.2-.6.1-1-.5-1z"/><rect x="4" y="18.5" width="16" height="2" rx="1"/></svg>'
  },
  {
    num: 17,
    title: 'Aliances per assolir els objectius:',
    color: '#19486A',
    text: 'Col·laborem amb l\'Institut Torre Vicens, amb el cicle d\'Estètica i Bellesa, per fomentar la formació, compartir coneixements i desenvolupar projectes relacionats amb l\'estètica i la sostenibilitat.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8.5" r="3.4"/><circle cx="15.3" cy="11" r="3.4"/><circle cx="14" cy="15" r="3.4"/><circle cx="10" cy="15" r="3.4"/><circle cx="8.7" cy="11" r="3.4"/></svg>'
  }
];

const ODS_PER_PAGE = 3;
let currentOdsPage = 0;

function buildOdsWheelSvg() {
  const cx = 130;
  const cy = 130;
  const outerR = 116;
  const innerR = 54;
  const n = 17;
  const gapDeg = 2.2;
  const sliceDeg = 360 / n;
  let paths = '';

  for (let i = 0; i < n; i++) {
    const startDeg = -90 + i * sliceDeg + gapDeg / 2;
    const endDeg = -90 + (i + 1) * sliceDeg - gapDeg / 2;
    const startRad = (startDeg * Math.PI) / 180;
    const endRad = (endDeg * Math.PI) / 180;

    const x1 = (cx + outerR * Math.cos(startRad)).toFixed(2);
    const y1 = (cy + outerR * Math.sin(startRad)).toFixed(2);
    const x2 = (cx + outerR * Math.cos(endRad)).toFixed(2);
    const y2 = (cy + outerR * Math.sin(endRad)).toFixed(2);
    const x3 = (cx + innerR * Math.cos(endRad)).toFixed(2);
    const y3 = (cy + innerR * Math.sin(endRad)).toFixed(2);
    const x4 = (cx + innerR * Math.cos(startRad)).toFixed(2);
    const y4 = (cy + innerR * Math.sin(startRad)).toFixed(2);

    const color = odsWheelColors[i];
    const targetPage = Math.floor(i / ODS_PER_PAGE);
    paths += `<path class="ods-wheel-seg" data-ods="${i + 1}" onclick="goToOdsPage(${targetPage})" d="M ${x1} ${y1} A ${outerR} ${outerR} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 0 0 ${x4} ${y4} Z" fill="${color}"><title>ODS ${i + 1}</title></path>`;
  }

  return `
    <svg class="ods-wheel-svg" viewBox="0 0 260 260" aria-label="Roda dels 17 Objectius de Desenvolupament Sostenible">
      ${paths}
      <circle cx="${cx}" cy="${cy}" r="${innerR - 4}" fill="#FFFFFF" />
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-size="24" font-weight="700" fill="#164360">17</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="800" letter-spacing="1.5" fill="#4E8EA9">ODS</text>
    </svg>
  `;
}

function initSostenibilitat() {
  const wheelBox = document.getElementById('ods-wheel-box');
  if (wheelBox && wheelBox.children.length === 0) {
    wheelBox.innerHTML = buildOdsWheelSvg();
  }
  renderOdsSection();
}

function changeOdsPage(delta) {
  const totalPages = Math.ceil(odsData.length / ODS_PER_PAGE);
  const next = currentOdsPage + delta;
  if (next < 0 || next >= totalPages) return;
  currentOdsPage = next;
  renderOdsSection();
}

function goToOdsPage(pageIdx) {
  const totalPages = Math.ceil(odsData.length / ODS_PER_PAGE);
  if (pageIdx < 0 || pageIdx >= totalPages) return;
  currentOdsPage = pageIdx;
  renderOdsSection();
}

function renderOdsSection() {
  const container = document.getElementById('ods-list-container');
  if (!container) return;

  const wheelBox = document.getElementById('ods-wheel-box');
  if (wheelBox && wheelBox.children.length === 0) {
    wheelBox.innerHTML = buildOdsWheelSvg();
  }

  const totalPages = Math.ceil(odsData.length / ODS_PER_PAGE);
  const start = currentOdsPage * ODS_PER_PAGE;
  const pageItems = odsData.slice(start, start + ODS_PER_PAGE);
  const activeNums = pageItems.map(item => item.num);

  container.innerHTML = pageItems.map(item => `
    <article class="ods-item-card ods-fade-in" data-ods="${item.num}">
      <div class="ods-badge-circle" style="background: ${item.color};">
        <span class="ods-badge-num">${item.num}</span>
        <div class="ods-badge-icon">${item.icon}</div>
      </div>
      <div class="ods-item-content">
        <h3 class="ods-item-title">${item.num}. ${item.title}</h3>
        <p class="ods-item-text">${item.text}</p>
      </div>
    </article>
  `).join('');

  // Highlight active ODS segments on the 17-color wheel
  document.querySelectorAll('.ods-wheel-seg').forEach(seg => {
    const num = Number(seg.getAttribute('data-ods'));
    if (activeNums.includes(num)) {
      seg.classList.add('is-active');
    } else {
      seg.classList.remove('is-active');
    }
  });

  // Update prev/next arrow states (desktop + mobile)
  ['ods-prev-btn', 'ods-prev-btn-mob'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.disabled = currentOdsPage === 0;
  });
  ['ods-next-btn', 'ods-next-btn-mob'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.disabled = currentOdsPage >= totalPages - 1;
  });

  // Render pagination dots + page label
  const dotsBox = document.getElementById('ods-dots-container');
  if (dotsBox) {
    let dotsHtml = '';
    for (let p = 0; p < totalPages; p++) {
      const firstNum = p * ODS_PER_PAGE + 1;
      const lastNum = Math.min((p + 1) * ODS_PER_PAGE, odsData.length);
      dotsHtml += `<button type="button" class="ods-dot ${p === currentOdsPage ? 'active' : ''}" onclick="goToOdsPage(${p})" aria-label="ODS ${firstNum} a ${lastNum}" title="ODS ${firstNum}–${lastNum}"></button>`;
    }
    const startNum = start + 1;
    const endNum = Math.min(start + ODS_PER_PAGE, odsData.length);
    dotsBox.innerHTML = `<div class="ods-dots-track">${dotsHtml}</div><span class="ods-page-label">ODS ${startNum}–${endNum} · ${currentOdsPage + 1} / ${totalPages}</span>`;
  }
}

/* ==========================================================================
   FAQ ACCORDION & CONTACT FORM
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (header) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('💌 Missatge enviat amb èxit. Et respondrem molt aviat.');
      form.reset();
    });
  }
}

/* ==========================================================================
   TOAST NOTIFICATION SYSTEM
   ========================================================================== */
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>✨</span> <div>${message}</div>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
