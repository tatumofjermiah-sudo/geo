/**
 * Atlas Mind: Geography Intelligence System
 * script.js — Complete Interactive JavaScript
 */

'use strict';

// ============================================================
// INITIALIZATION
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initStars();
  initNavigation();
  initProgressBar();
  initScrollReveal();
  initEarthLayers();
  initSection1Quiz();
  initContinentCards();
  initTiltSimulator();
  initExpandables();
  initCasestudyCards();
  initCoordinateTool();
  initExplorerLab();
  initJermiahHints();
  loadProgress();
});

// ============================================================
// STAR PARTICLES
// ============================================================
function initStars() {
  const container = document.getElementById('stars');
  if (!container) return;
  const count = 120;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    const size = Math.random() * 2.5 + 0.5;
    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      --duration: ${2 + Math.random() * 4}s;
      --delay: ${Math.random() * 4}s;
    `;
    container.appendChild(star);
  }
}

// ============================================================
// NAVIGATION
// ============================================================
function initNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          hamburger.classList.remove('open');
          navLinks.classList.remove('open');
          const target = document.querySelector(href);
          if (target) {
            const headerHeight = document.getElementById('main-header').offsetHeight;
            const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }
      });
    });
  }

  // Active nav link highlighting
  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id], div[id="about"]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const headerHeight = document.getElementById('main-header').offsetHeight + 20;
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - headerHeight;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

// ============================================================
// PROGRESS BAR
// ============================================================
function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = Math.min(progress, 100) + '%';
  }, { passive: true });
}

// ============================================================
// SCROLL REVEAL
// ============================================================
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        trackVisitedSection(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

function trackVisitedSection(el) {
  const section = el.closest('section[id]');
  if (!section) return;
  const id = section.getAttribute('id');
  let visited = JSON.parse(localStorage.getItem('atlasVisited') || '[]');
  if (!visited.includes(id)) {
    visited.push(id);
    localStorage.setItem('atlasVisited', JSON.stringify(visited));
  }
}

// ============================================================
// EARTH LAYERS
// ============================================================
const layerData = {
  'inner-core': {
    title: 'Inner Core',
    color: '#ff4444',
    facts: [
      'Solid iron-nickel alloy — remains solid despite extreme heat due to immense pressure',
      'Radius of approximately 1,220 km — about the size of the Moon',
      'Temperature: ~5,400°C — as hot as the surface of the Sun',
      'Rotates slightly faster than the rest of Earth (differential rotation)',
      'Discovered in 1936 by seismologist Inge Lehmann using earthquake data',
    ]
  },
  'outer-core': {
    title: 'Outer Core',
    color: '#ff8800',
    facts: [
      'Liquid iron-nickel, approximately 2,260 km thick',
      'Temperature: 4,000–5,000°C — hot enough to remain molten',
      'Moving liquid metal generates Earth\'s magnetic field (geodynamo effect)',
      'Earth\'s magnetic field protects us from solar wind and cosmic radiation',
      'Convection currents in the outer core drive plate tectonic motion above',
    ]
  },
  'mantle': {
    title: 'Mantle',
    color: '#cc6600',
    facts: [
      'Semi-solid silicate rock, approximately 2,900 km thick',
      'Comprises 84% of Earth\'s total volume',
      'Temperature: 500–4,000°C from top to bottom',
      'Convection currents slowly move hot rock upward and cooler rock downward',
      'Tectonic plates "float" on the asthenosphere — the partially molten upper mantle',
      'The mantle flows like extremely viscous plastic over geological timescales',
    ]
  },
  'crust': {
    title: 'Crust',
    color: '#228866',
    facts: [
      'Two types: oceanic (5–10 km thick, denser basalt) and continental (25–70 km thick, less dense granite)',
      'The thinnest layer — averages only 0.5% of Earth\'s radius',
      'Oceanic crust is continuously created at mid-ocean ridges and destroyed at subduction zones',
      'Continental crust is ancient — some zircon crystals are 4.4 billion years old',
      'The boundary between crust and mantle is called the Mohorovičić Discontinuity (Moho)',
    ]
  }
};

function initEarthLayers() {
  const layers = document.querySelectorAll('.earth-layer');
  const infoPanel = document.getElementById('layers-info');
  const infoDefault = infoPanel ? infoPanel.querySelector('.layers-info-default') : null;
  const infoContent = document.getElementById('layers-info-content');
  const layerTitle = document.getElementById('layer-title');
  const layerFacts = document.getElementById('layer-facts');

  if (!layers.length || !infoPanel) return;

  layers.forEach(layer => {
    layer.addEventListener('click', () => {
      const key = layer.getAttribute('data-layer');
      const data = layerData[key];
      if (!data) return;

      // Remove active from all layers
      layers.forEach(l => l.classList.remove('active-layer'));
      layer.classList.add('active-layer');

      if (infoDefault) infoDefault.style.display = 'none';
      if (infoContent) {
        infoContent.style.display = 'block';
        infoPanel.style.borderColor = data.color;
      }
      if (layerTitle) {
        layerTitle.textContent = data.title;
        layerTitle.style.color = data.color;
      }
      if (layerFacts) {
        layerFacts.innerHTML = data.facts.map(f => `<li>${f}</li>`).join('');
      }
    });
  });
}

// ============================================================
// SECTION 1 QUIZ
// ============================================================
function initSection1Quiz() {
  const container = document.getElementById('quiz1-options');
  const feedback = document.getElementById('quiz1-feedback');
  if (!container || !feedback) return;

  const correctIndex = 1;
  const explanations = [
    'Not quite — civilizations formed near rivers for practical survival reasons, not aesthetics.',
    '✓ Correct! Rivers provide three essentials: reliable freshwater, fertile floodplain soil (from silt deposits), and transportation/trade routes. All major early civilizations — Nile, Tigris-Euphrates, Indus, Yellow River — formed along rivers.',
    'While mountains can be cold, this isn\'t the reason. Many mountain peoples thrived — it\'s the river valleys that first supported dense populations.',
    'Oceans were important later, but early civilizations developed inland along rivers, which were safer and more predictable than coasts.'
  ];

  const options = container.querySelectorAll('.quiz-option');
  options.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'));
      options.forEach(b => b.disabled = true);

      if (idx === correctIndex) {
        btn.classList.add('correct');
        feedback.textContent = explanations[idx];
        feedback.className = 'quiz-feedback correct-msg';
      } else {
        btn.classList.add('wrong');
        options[correctIndex].classList.add('correct');
        feedback.textContent = explanations[idx];
        feedback.className = 'quiz-feedback wrong-msg';
      }
    });
  });
}

// ============================================================
// CONTINENT CARDS
// ============================================================
function initContinentCards() {
  const cards = document.querySelectorAll('.continent-card');
  cards.forEach(card => {
    const header = card.querySelector('.continent-card-header');
    if (header) {
      header.addEventListener('click', () => {
        card.classList.toggle('expanded');
      });
    }
  });
}

// ============================================================
// TILT SIMULATOR
// ============================================================
function initTiltSimulator() {
  const slider = document.getElementById('tilt-slider');
  const valueDisplay = document.getElementById('tilt-value');
  const description = document.getElementById('tilt-description');
  const presets = document.querySelectorAll('.preset-btn');

  if (!slider) return;

  function updateTilt(tilt) {
    if (valueDisplay) valueDisplay.textContent = parseFloat(tilt).toFixed(1);

    // Update SVG axis lines
    const summerAxis = document.getElementById('tilt-axis-summer');
    const winterAxis = document.getElementById('tilt-axis-winter');
    if (summerAxis) {
      const rad = (tilt * Math.PI) / 180;
      const dx = 22 * Math.sin(rad);
      const dy = 22 * Math.cos(rad);
      summerAxis.setAttribute('x1', -dx);
      summerAxis.setAttribute('y1', -dy);
      summerAxis.setAttribute('x2', dx);
      summerAxis.setAttribute('y2', dy);
    }
    if (winterAxis) {
      const rad = (tilt * Math.PI) / 180;
      const dx = 22 * Math.sin(rad);
      const dy = 22 * Math.cos(rad);
      winterAxis.setAttribute('x1', dx);
      winterAxis.setAttribute('y1', -dy);
      winterAxis.setAttribute('x2', -dx);
      winterAxis.setAttribute('y2', dy);
    }

    // Update description
    if (description) {
      let desc;
      if (tilt < 1) {
        desc = 'At <strong>0° tilt</strong> — no axial tilt at all. Every day would be exactly 12 hours long everywhere on Earth. There would be no seasons whatsoever. Tropical regions would be hot year-round; polar regions cold year-round. Agriculture would still be possible but growing seasons would never change.';
      } else if (tilt <= 5) {
        desc = `At <strong>${parseFloat(tilt).toFixed(1)}°</strong> — very slight tilt. Seasons would be nearly imperceptible. Mild temperature variations between months, but no dramatic summer/winter contrast. Most of Earth's surface would have stable, moderate climates year-round.`;
      } else if (tilt < 20) {
        desc = `At <strong>${parseFloat(tilt).toFixed(1)}°</strong> — mild seasonal tilt. Seasons would exist but be gentler than today. The tropics would receive slightly varying sunlight angles through the year. Polar regions would see extended daylight and darkness but with less extreme temperature swings.`;
      } else if (tilt < 25) {
        desc = `At <strong>${parseFloat(tilt).toFixed(1)}°</strong> — close to Earth's current tilt of 23.5°. This produces the four seasons we experience. Northern and Southern hemispheres receive opposite seasonal sunlight. This tilt has been key to temperate civilizations and diverse biomes.`;
      } else if (tilt < 35) {
        desc = `At <strong>${parseFloat(tilt).toFixed(1)}°</strong> — greater than Earth's current tilt. Seasons would be more extreme — hotter summers and colder winters. The Arctic and Antarctic circles would expand. Mid-latitude regions like Europe and North America would experience more dramatic temperature swings.`;
      } else {
        desc = `At <strong>${parseFloat(tilt).toFixed(1)}°</strong> — extreme tilt! Seasons would be dramatically intense. Areas near the poles would experience periods where the Sun never sets for months, followed by total darkness. Summer temperatures at high latitudes could rival tropical zones, while winters would be brutally cold. Most life would concentrate near the equator.`;
      }
      description.innerHTML = `<p>${desc}</p>`;
    }

    // Update preset active state
    presets.forEach(btn => {
      btn.classList.toggle('active', parseFloat(btn.getAttribute('data-tilt')) === parseFloat(tilt));
    });
  }

  slider.addEventListener('input', (e) => updateTilt(e.target.value));

  presets.forEach(btn => {
    btn.addEventListener('click', () => {
      const tilt = parseFloat(btn.getAttribute('data-tilt'));
      slider.value = tilt;
      updateTilt(tilt);
    });
  });

  updateTilt(23.5);
}

// ============================================================
// EXPANDABLE BLOCKS
// ============================================================
function initExpandables() {
  const triggers = document.querySelectorAll('.expandable-trigger');
  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const block = trigger.closest('.expandable-block');
      if (block) block.classList.toggle('open');
    });
  });
}

// ============================================================
// CASE STUDY CARDS
// ============================================================
function initCasestudyCards() {
  const cards = document.querySelectorAll('.case-study-card');
  cards.forEach(card => {
    const header = card.querySelector('.case-study-header');
    if (header) {
      header.addEventListener('click', () => {
        card.classList.toggle('expanded');
      });
    }
  });
}

// ============================================================
// COORDINATE TOOL
// ============================================================
const cityDatabase = [
  { name: 'New York, USA', lat: 40.7, lon: -74.0, desc: 'Northeastern United States, situated on the Hudson River estuary and New York Harbor. Largest city in the USA.' },
  { name: 'London, UK', lat: 51.5, lon: -0.1, desc: 'Capital of England, situated on the River Thames in Southeast England. Major global financial and cultural center.' },
  { name: 'Tokyo, Japan', lat: 35.7, lon: 139.7, desc: 'Capital of Japan on Honshu Island, at the head of Tokyo Bay. World\'s most populous metropolitan area.' },
  { name: 'Paris, France', lat: 48.9, lon: 2.3, desc: 'Capital of France, situated on the River Seine in northern France. Center of European art, culture, and history.' },
  { name: 'Cairo, Egypt', lat: 30.0, lon: 31.2, desc: 'Capital of Egypt, near the Nile Delta in North Africa. Gateway to the ancient world of pharaohs and pyramids.' },
  { name: 'Moscow, Russia', lat: 55.8, lon: 37.6, desc: 'Capital and largest city of Russia, located on the Moskva River in Eastern Europe. Largest city in Europe.' },
  { name: 'Mumbai, India', lat: 19.1, lon: 72.9, desc: 'Financial capital of India, on the western coast facing the Arabian Sea. Largest city in India.' },
  { name: 'Rio de Janeiro, Brazil', lat: -22.9, lon: -43.2, desc: 'Major city in southeastern Brazil, situated on Guanabara Bay with iconic mountains and beaches.' },
  { name: 'Sydney, Australia', lat: -33.9, lon: 151.2, desc: 'Largest city in Australia, on the southeastern coast of New South Wales, surrounding Port Jackson harbor.' },
  { name: 'Buenos Aires, Argentina', lat: -34.6, lon: -58.4, desc: 'Capital of Argentina, situated on the southern shore of the Río de la Plata estuary in South America.' },
  { name: 'Beijing, China', lat: 39.9, lon: 116.4, desc: 'Capital of China in the northern part of the country on the North China Plain. Historical center of Chinese civilization.' },
  { name: 'Lagos, Nigeria', lat: 6.5, lon: 3.4, desc: 'Largest city in Nigeria and Africa, on the Gulf of Guinea coast in West Africa. Major economic hub.' },
  { name: 'Mexico City, Mexico', lat: 19.4, lon: -99.1, desc: 'Capital of Mexico, situated in the Valley of Mexico on the Anahuac Plateau at ~2,240m altitude. One of the world\'s largest cities.' },
  { name: 'São Paulo, Brazil', lat: -23.5, lon: -46.6, desc: 'Largest city in Brazil and South America, in the southeastern highlands. Major industrial and financial center.' },
  { name: 'Dhaka, Bangladesh', lat: 23.7, lon: 90.4, desc: 'Capital of Bangladesh, in the Ganges-Brahmaputra Delta of South Asia. One of the world\'s most densely populated cities.' },
  { name: 'Jakarta, Indonesia', lat: -6.2, lon: 106.8, desc: 'Capital of Indonesia, on the northwest coast of Java island in Southeast Asia. Major port and economic hub.' },
  { name: 'Karachi, Pakistan', lat: 24.9, lon: 67.0, desc: 'Largest city in Pakistan, on the Arabian Sea coast in South Asia. Major port and financial center.' },
  { name: 'Istanbul, Turkey', lat: 41.0, lon: 28.9, desc: 'Largest city in Turkey, uniquely straddling Europe and Asia at the Bosphorus Strait. Historic crossroads of civilizations.' },
  { name: 'Kinshasa, Congo (DRC)', lat: -4.3, lon: 15.3, desc: 'Capital of the Democratic Republic of Congo, on the Congo River in Central Africa.' },
  { name: 'Nairobi, Kenya', lat: -1.3, lon: 36.8, desc: 'Capital of Kenya, in East Africa on the Athi Plains at ~1,795m altitude. Hub for East African commerce and conservation.' },
  { name: 'Johannesburg, South Africa', lat: -26.2, lon: 28.0, desc: 'Largest city in South Africa, on the Highveld plateau at ~1,750m. Economic heart of sub-Saharan Africa.' },
  { name: 'Tehran, Iran', lat: 35.7, lon: 51.4, desc: 'Capital of Iran, at the foot of the Alborz Mountains in the Middle East. Ancient Persian civilization center.' },
  { name: 'Bangkok, Thailand', lat: 13.8, lon: 100.5, desc: 'Capital of Thailand, on the Chao Phraya River delta in Southeast Asia. Major cultural and trade hub.' },
  { name: 'Manila, Philippines', lat: 14.6, lon: 120.9, desc: 'Capital of the Philippines, on Manila Bay on Luzon Island in Southeast Asia\'s archipelago.' },
  { name: 'Kolkata, India', lat: 22.6, lon: 88.4, desc: 'Major city in eastern India on the Hooghly River, near the Bay of Bengal. Cultural capital of East India.' },
  { name: 'Seoul, South Korea', lat: 37.6, lon: 126.9, desc: 'Capital of South Korea, on the Han River in East Asia. One of the world\'s largest metropolitan areas.' },
  { name: 'Lima, Peru', lat: -12.0, lon: -77.0, desc: 'Capital of Peru, on the Pacific coast at the Rimac River. Located on the edge of the Atacama Desert.' },
  { name: 'Bogotá, Colombia', lat: 4.7, lon: -74.1, desc: 'Capital of Colombia, on a high plateau of the Eastern Andes at ~2,625m in South America.' },
  { name: 'Santiago, Chile', lat: -33.5, lon: -70.7, desc: 'Capital of Chile, in a fertile valley between the Andes and Pacific coastal ranges in South America.' },
  { name: 'Casablanca, Morocco', lat: 33.6, lon: -7.6, desc: 'Largest city in Morocco and economic hub of Northwest Africa, on the Atlantic coast.' },
  { name: 'Algiers, Algeria', lat: 36.7, lon: 3.2, desc: 'Capital of Algeria, on the Mediterranean coast in North Africa. Ancient Phoenician and Ottoman city.' },
  { name: 'Addis Ababa, Ethiopia', lat: 9.0, lon: 38.7, desc: 'Capital of Ethiopia, on the Ethiopian Highlands at ~2,355m in the Horn of Africa.' },
  { name: 'Kabul, Afghanistan', lat: 34.5, lon: 69.2, desc: 'Capital of Afghanistan, in the Kabul River valley surrounded by the Hindu Kush mountains in Central Asia.' },
  { name: 'Riyadh, Saudi Arabia', lat: 24.7, lon: 46.7, desc: 'Capital of Saudi Arabia, in the heart of the Arabian Peninsula in the arid Najd plateau.' },
  { name: 'Dubai, UAE', lat: 25.2, lon: 55.3, desc: 'Major city in the United Arab Emirates, on the Persian Gulf coast. Global trade and tourism hub.' },
  { name: 'Singapore', lat: 1.4, lon: 103.8, desc: 'City-state at the southern tip of the Malay Peninsula in Southeast Asia. Major global port and financial center.' },
  { name: 'Kuala Lumpur, Malaysia', lat: 3.1, lon: 101.7, desc: 'Capital of Malaysia, on the Klang River in the Malay Peninsula. Surrounded by tropical rainforest.' },
  { name: 'Vancouver, Canada', lat: 49.3, lon: -123.1, desc: 'Major city on Canada\'s Pacific coast, in British Columbia between the Coast Mountains and the Strait of Georgia.' },
  { name: 'Toronto, Canada', lat: 43.7, lon: -79.4, desc: 'Largest city in Canada, on the northwestern shore of Lake Ontario in Eastern Canada.' },
  { name: 'Chicago, USA', lat: 41.8, lon: -87.6, desc: 'Third-largest city in the USA, on the southwestern shore of Lake Michigan. Historic rail and trade hub.' },
  { name: 'Los Angeles, USA', lat: 34.0, lon: -118.2, desc: 'Second-largest city in the USA, on the Pacific coast of Southern California in a Mediterranean climate zone.' },
  { name: 'Miami, USA', lat: 25.8, lon: -80.2, desc: 'Major city in southeastern Florida, USA, near the southern tip of the Florida peninsula and the Caribbean.' },
  { name: 'Berlin, Germany', lat: 52.5, lon: 13.4, desc: 'Capital of Germany, on the Spree River in northeastern Europe. Historic center of European politics.' },
  { name: 'Rome, Italy', lat: 41.9, lon: 12.5, desc: 'Capital of Italy, on the Tiber River in central Italy. Center of the ancient Roman Empire — built on seven hills.' },
  { name: 'Madrid, Spain', lat: 40.4, lon: -3.7, desc: 'Capital of Spain, on the Manzanares River in central Iberian Peninsula. Highest capital city in the EU.' },
  { name: 'Amsterdam, Netherlands', lat: 52.4, lon: 4.9, desc: 'Capital of the Netherlands, built on reclaimed land at the mouth of the Amstel River, below sea level.' },
  { name: 'Reykjavik, Iceland', lat: 64.1, lon: -21.9, desc: 'Capital of Iceland, on the Faxaflói bay of the North Atlantic. World\'s northernmost capital city.' },
  { name: 'Oslo, Norway', lat: 59.9, lon: 10.7, desc: 'Capital of Norway, at the head of the Oslofjord in Scandinavia. Surrounded by forests and fjords.' },
  { name: 'Stockholm, Sweden', lat: 59.3, lon: 18.1, desc: 'Capital of Sweden, built on 14 islands where Lake Mälaren meets the Baltic Sea in Northern Europe.' },
  { name: 'Cape Town, South Africa', lat: -33.9, lon: 18.4, desc: 'Legislative capital of South Africa, at the foot of Table Mountain on the Cape Peninsula. Where Atlantic meets Indian Ocean.' },
  { name: 'Anchorage, Alaska', lat: 61.2, lon: -149.9, desc: 'Largest city in Alaska, USA, at the head of Cook Inlet surrounded by mountains and glaciers in the subarctic.' },
  { name: 'Honolulu, Hawaii', lat: 21.3, lon: -157.8, desc: 'Capital of Hawaii, USA, on the island of Oahu in the central Pacific Ocean. Volcanic island paradise.' },
  { name: 'Auckland, New Zealand', lat: -36.9, lon: 174.8, desc: 'Largest city in New Zealand, on the North Island between two harbors. Built on a volcanic field.' },
  { name: 'Wellington, New Zealand', lat: -41.3, lon: 174.8, desc: 'Capital of New Zealand, on Cook Strait at the southern tip of the North Island. One of the windiest cities in the world.' },
  { name: 'Ulaanbaatar, Mongolia', lat: 47.9, lon: 106.9, desc: 'Capital of Mongolia, in a valley surrounded by the Khentii Mountains. One of the world\'s coldest capitals.' },
  { name: 'Brasília, Brazil', lat: -15.8, lon: -47.9, desc: 'Capital of Brazil, in the Federal District on the central plateau. Planned city built from scratch in the 1960s.' },
  { name: 'Havana, Cuba', lat: 23.1, lon: -82.4, desc: 'Capital of Cuba, on the northern coast of the Caribbean island. Historic colonial city on the Caribbean Sea.' },
  { name: 'Accra, Ghana', lat: 5.6, lon: -0.2, desc: 'Capital of Ghana, on the Gulf of Guinea coast in West Africa. Close to 0° longitude and near the equator.' },
  { name: 'Lusaka, Zambia', lat: -15.4, lon: 28.3, desc: 'Capital of Zambia, on the central plateau of southern Africa at ~1,300m elevation.' },
  { name: 'Dar es Salaam, Tanzania', lat: -6.8, lon: 39.3, desc: 'Largest city in Tanzania, on the Indian Ocean coast of East Africa. Natural harbor shaped by coral reefs.' },
  { name: 'Timbuktu, Mali', lat: 16.8, lon: -3.0, desc: 'Historic city in Mali, on the southern edge of the Sahara Desert. Ancient center of Islamic scholarship and Trans-Saharan trade.' },
];

function locateCoordinate(lat, lon) {
  let closest = null;
  let minDist = Infinity;

  cityDatabase.forEach(city => {
    const dist = Math.sqrt(Math.pow(lat - city.lat, 2) + Math.pow(lon - city.lon, 2));
    if (dist < minDist) {
      minDist = dist;
      closest = city;
    }
  });

  if (closest && minDist <= 5) {
    return {
      found: true,
      name: closest.name,
      desc: closest.desc,
      coords: `${lat >= 0 ? lat + '°N' : Math.abs(lat) + '°S'}, ${lon >= 0 ? lon + '°E' : Math.abs(lon) + '°W'}`
    };
  }

  // Fallback: describe by geographic zone
  return {
    found: false,
    name: describeByZone(lat, lon),
    desc: getZoneDescription(lat, lon),
    coords: `${lat >= 0 ? lat + '°N' : Math.abs(lat) + '°S'}, ${lon >= 0 ? lon + '°E' : Math.abs(lon) + '°W'}`
  };
}

function describeByZone(lat, lon) {
  const absLat = Math.abs(lat);
  const hemisphere = lat >= 0 ? 'Northern' : 'Southern';

  if (absLat > 66.5) return `Arctic/Polar Region (${hemisphere} Hemisphere)`;
  if (absLat > 60) return `Subarctic Region (${hemisphere} Hemisphere)`;
  if (absLat > 40) return `Temperate Zone (${hemisphere} Hemisphere)`;
  if (absLat > 23.5) return `Subtropical Zone (${hemisphere} Hemisphere)`;
  return `Tropical Zone (${hemisphere} Hemisphere)`;
}

function getZoneDescription(lat, lon) {
  const absLat = Math.abs(lat);

  // Determine ocean/land general region
  let region = '';
  if (lon >= -180 && lon <= -60) region = 'Americas region';
  else if (lon > -60 && lon <= 20) region = 'Atlantic/Africa region';
  else if (lon > 20 && lon <= 80) region = 'Europe/Middle East/South Asia region';
  else if (lon > 80 && lon <= 145) region = 'Asia/Pacific region';
  else region = 'Pacific Ocean region';

  if (absLat > 66.5) return `Deep polar region in the ${region}. Extreme cold, permanent ice, and months of polar night/midnight sun.`;
  if (absLat > 60) return `Subarctic zone in the ${region}. Boreal forest (taiga), long cold winters, brief but intense summers.`;
  if (absLat > 40) return `Mid-latitude temperate zone in the ${region}. Four distinct seasons, moderate rainfall, deciduous forests.`;
  if (absLat > 23.5) return `Subtropical zone in the ${region}. Hot dry summers, warm winters. Near 30° — likely arid/semi-arid terrain.`;
  if (absLat < 5) return `Equatorial zone in the ${region}. Year-round intense heat and heavy rainfall — potential rainforest territory.`;
  return `Tropical zone in the ${region}. Warm year-round with seasonal rainfall patterns, possibly monsoon-influenced.`;
}

function initCoordinateTool() {
  const latInput = document.getElementById('lat-input');
  const lonInput = document.getElementById('lon-input');
  const locateBtn = document.getElementById('locate-btn');
  const output = document.getElementById('coord-output');
  const exampleBtns = document.querySelectorAll('.coord-example-btn');

  if (!locateBtn || !output) return;

  function locate() {
    const lat = parseFloat(latInput.value);
    const lon = parseFloat(lonInput.value);

    if (isNaN(lat) || isNaN(lon)) {
      output.innerHTML = '<span class="coord-output-placeholder">Please enter valid latitude and longitude values.</span>';
      output.classList.remove('found');
      return;
    }
    if (lat < -90 || lat > 90) {
      output.innerHTML = '<span class="coord-output-placeholder">Latitude must be between -90 and 90.</span>';
      output.classList.remove('found');
      return;
    }
    if (lon < -180 || lon > 180) {
      output.innerHTML = '<span class="coord-output-placeholder">Longitude must be between -180 and 180.</span>';
      output.classList.remove('found');
      return;
    }

    const result = locateCoordinate(lat, lon);
    output.classList.add('found');
    output.innerHTML = `
      <div>
        <span class="coord-result-name">${result.name}</span>
        <span class="coord-result-desc">${result.desc}</span>
        <span class="coord-result-coords">Coordinates: ${result.coords}</span>
      </div>
    `;
  }

  locateBtn.addEventListener('click', locate);
  latInput.addEventListener('keypress', e => { if (e.key === 'Enter') locate(); });
  lonInput.addEventListener('keypress', e => { if (e.key === 'Enter') locate(); });

  exampleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      latInput.value = btn.getAttribute('data-lat');
      lonInput.value = btn.getAttribute('data-lon');
      locate();
    });
  });
}

// ============================================================
// EXPLORER LAB
// ============================================================
const challenge1Questions = [
  {
    q: 'Which continent contains the Amazon River?',
    options: ['Africa', 'Asia', 'South America', 'Australia'],
    correct: 2,
    explanation: 'The Amazon River flows through South America, primarily through Brazil, draining into the Atlantic Ocean. It carries ~20% of all freshwater entering the world\'s oceans.'
  },
  {
    q: 'What is the largest ocean by area?',
    options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
    correct: 3,
    explanation: 'The Pacific Ocean is the largest, covering about 165 million km² — larger than all of Earth\'s land combined. It stretches from the Arctic in the north to Antarctica in the south.'
  },
  {
    q: 'Which mountain range separates Europe from Asia in Russia?',
    options: ['Alps', 'Ural Mountains', 'Carpathians', 'Caucasus'],
    correct: 1,
    explanation: 'The Ural Mountains (2,500 km) form the traditional boundary between Europe and Asia in Russia. They are ancient, heavily eroded mountains — evidence of a collision that occurred 300+ million years ago.'
  },
  {
    q: 'On which continent is the Sahara Desert?',
    options: ['Asia', 'Africa', 'Australia', 'South America'],
    correct: 1,
    explanation: 'The Sahara Desert stretches across northern Africa, spanning 11 countries over 9.2 million km². It is the world\'s largest hot desert, though Antarctica is technically the largest desert overall (cold desert).'
  },
  {
    q: 'Which country has the largest land area?',
    options: ['China', 'United States', 'Canada', 'Russia'],
    correct: 3,
    explanation: 'Russia is the largest country by land area at 17.1 million km² — nearly twice the size of Canada (second at 10 million km²). Russia spans 11 time zones across both Europe and Asia.'
  }
];

const challenge2Questions = [
  {
    q: 'A location at 0° latitude typically has what type of climate?',
    options: ['Polar', 'Temperate', 'Tropical', 'Arid'],
    correct: 2,
    explanation: 'The equator (0° latitude) receives intense, direct solar radiation year-round, creating tropical climates with high temperatures and heavy rainfall. The Amazon, Congo, and Indonesian rainforests all sit near 0°.'
  },
  {
    q: 'A city at 60°N latitude (like Helsinki, Finland) has what climate type?',
    options: ['Tropical', 'Desert/Arid', 'Subarctic/Continental', 'Mediterranean'],
    correct: 2,
    explanation: 'Cities around 60°N latitude have Subarctic/Continental climates with cold winters, mild summers, and moderate precipitation. Helsinki has average January temperatures around -6°C and July temperatures around +17°C.'
  },
  {
    q: 'Which climate zone is found at approximately 30° latitude?',
    options: ['Tropical', 'Subtropical/Arid', 'Polar', 'Temperate'],
    correct: 1,
    explanation: '30° latitude is where Hadley Cell circulation causes dry air to descend, creating high-pressure zones with very little rainfall. The Sahara, Arabian Desert, Australian Outback, and Atacama all sit near 30°.'
  },
  {
    q: 'The Amazon Basin has a tropical climate primarily because it is:',
    options: ['At high altitude', 'Near the equator', 'Near the poles', 'In the Southern Hemisphere'],
    correct: 1,
    explanation: 'Proximity to the equator means the Amazon Basin receives intense solar radiation year-round. The Sun is overhead (or nearly so) every day, driving massive evaporation and convective rainfall — up to 2,000-3,000mm annually.'
  },
  {
    q: 'Mediterranean climates (mild wet winters, dry summers) occur at approximately:',
    options: ['0–10° latitude', '30–40° latitude', '60–70° latitude', '80–90° latitude'],
    correct: 1,
    explanation: 'Mediterranean climates occur at 30-40° latitude on the WESTERN coasts of continents, where summer subtropical highs bring dry conditions and winter westerlies bring rain. Found in California, the actual Mediterranean, South Africa\'s Cape, and southern Australia.'
  }
];

const challenge3Questions = [
  { q: 'The Pacific Ocean is larger than all continents combined.', correct: true, explanation: 'True! The Pacific Ocean covers about 165 million km², while all continents combined cover about 149 million km².' },
  { q: 'Africa is the most populous continent.', correct: false, explanation: 'False! Asia is the most populous continent with ~4.7 billion people. Africa has ~1.4 billion. However, Africa\'s population is growing fastest and may surpass Asia by 2100.' },
  { q: 'The Nile River is located in Africa.', correct: true, explanation: 'True! The Nile flows 6,650 km north through northeastern Africa — through Uganda, Sudan, and Egypt — before emptying into the Mediterranean Sea.' },
  { q: 'Greenland is part of South America.', correct: false, explanation: 'False! Greenland is geographically part of North America, though it is an autonomous territory of Denmark (a European country). It lies between the Arctic and Atlantic Oceans.' },
  { q: 'Mount Everest is in the Andes Mountains.', correct: false, explanation: 'False! Mount Everest (8,849m) is in the Himalaya Mountains on the border of Nepal and Tibet (China) in Asia. The Andes are in South America; their highest peak is Aconcagua (6,961m) in Argentina.' },
  { q: 'The equator passes through Brazil.', correct: true, explanation: 'True! The equator (0° latitude) cuts through northern Brazil, passing through the Amazon rainforest. Brazil is one of the few countries that has both equatorial and subtropical climate zones.' },
  { q: 'Russia spans 11 time zones.', correct: true, explanation: 'True! Russia stretches 9,000 km from Kaliningrad on the Baltic to the Chukchi Peninsula facing Alaska — crossing 11 time zones. It\'s the world\'s largest country by area (17.1 million km²).' },
  { q: 'The Sahara Desert is the largest desert on Earth.', correct: false, explanation: 'False! Antarctica is actually the world\'s largest desert at ~14 million km², because it receives very little precipitation. The Sahara (9.2 million km²) is the largest HOT desert.' },
  { q: 'The Amazon River flows into the Atlantic Ocean.', correct: true, explanation: 'True! The Amazon River empties into the Atlantic Ocean near Marajó Island in northern Brazil. It discharges so much water that fresh water can be found 160 km offshore in the ocean.' },
  { q: 'Europe and Asia are on the same tectonic plate.', correct: false, explanation: 'False! Europe and Asia span multiple tectonic plates. The Eurasian Plate covers most of Europe and northern Asia, but the Arabian Plate, Indian Plate, and others make up southern and eastern Asia.' }
];

const explorerState = {
  c1: { current: 0, score: 0, done: false },
  c2: { current: 0, score: 0, done: false },
  c3: { current: 0, score: 0, done: false },
};

function initExplorerLab() {
  // Load best score
  const best = localStorage.getItem('atlasBestScore');
  renderChallenge1();
  renderChallenge2();
  renderChallenge3();

  document.getElementById('restart-lab').addEventListener('click', () => {
    explorerState.c1 = { current: 0, score: 0, done: false };
    explorerState.c2 = { current: 0, score: 0, done: false };
    explorerState.c3 = { current: 0, score: 0, done: false };
    document.getElementById('final-rank').style.display = 'none';
    document.getElementById('total-score-display').style.display = 'none';
    renderChallenge1();
    renderChallenge2();
    renderChallenge3();
  });
}

function renderChallenge1() {
  const container = document.getElementById('challenge1-game');
  if (!container) return;
  const state = explorerState.c1;

  updateChallengeProgress('c1-progress', state.current, challenge1Questions.length);

  if (state.done) {
    container.innerHTML = renderChallengeComplete('Challenge 1 Complete!', state.score, challenge1Questions.length, 'Challenge 2 is already loaded below ↓');
    return;
  }

  const q = challenge1Questions[state.current];
  container.innerHTML = `
    <span class="challenge-question-num">QUESTION ${state.current + 1} OF ${challenge1Questions.length}</span>
    <p class="challenge-question-text">${q.q}</p>
    <div class="challenge-options" id="c1-opts">
      ${q.options.map((opt, i) => `<button class="challenge-option" data-index="${i}">${opt}</button>`).join('')}
    </div>
    <div class="challenge-feedback" id="c1-feedback"></div>
  `;

  container.querySelectorAll('.challenge-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'));
      const feedback = document.getElementById('c1-feedback');
      container.querySelectorAll('.challenge-option').forEach(b => b.disabled = true);

      if (idx === q.correct) {
        btn.classList.add('correct');
        explorerState.c1.score++;
        feedback.textContent = '✓ Correct! ' + q.explanation;
        feedback.className = 'challenge-feedback correct-fb';
      } else {
        btn.classList.add('wrong');
        container.querySelectorAll('.challenge-option')[q.correct].classList.add('correct');
        feedback.textContent = '✗ Not quite. ' + q.explanation;
        feedback.className = 'challenge-feedback wrong-fb';
      }

      const nextBtn = document.createElement('button');
      nextBtn.className = 'next-btn';
      nextBtn.textContent = state.current < challenge1Questions.length - 1 ? 'Next Question →' : 'Finish Challenge 1';
      nextBtn.addEventListener('click', () => {
        explorerState.c1.current++;
        if (explorerState.c1.current >= challenge1Questions.length) {
          explorerState.c1.done = true;
        }
        renderChallenge1();
        checkAllDone();
      });
      feedback.after(nextBtn);
    });
  });
}

function renderChallenge2() {
  const container = document.getElementById('challenge2-game');
  if (!container) return;
  const state = explorerState.c2;

  updateChallengeProgress('c2-progress', state.current, challenge2Questions.length);

  if (state.done) {
    container.innerHTML = renderChallengeComplete('Challenge 2 Complete!', state.score, challenge2Questions.length, 'Challenge 3 is already loaded below ↓');
    return;
  }

  const q = challenge2Questions[state.current];
  container.innerHTML = `
    <span class="challenge-question-num">QUESTION ${state.current + 1} OF ${challenge2Questions.length}</span>
    <p class="challenge-question-text">${q.q}</p>
    <div class="challenge-options" id="c2-opts">
      ${q.options.map((opt, i) => `<button class="challenge-option" data-index="${i}">${opt}</button>`).join('')}
    </div>
    <div class="challenge-feedback" id="c2-feedback"></div>
  `;

  container.querySelectorAll('.challenge-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'));
      const feedback = document.getElementById('c2-feedback');
      container.querySelectorAll('.challenge-option').forEach(b => b.disabled = true);

      if (idx === q.correct) {
        btn.classList.add('correct');
        explorerState.c2.score++;
        feedback.textContent = '✓ Correct! ' + q.explanation;
        feedback.className = 'challenge-feedback correct-fb';
      } else {
        btn.classList.add('wrong');
        container.querySelectorAll('.challenge-option')[q.correct].classList.add('correct');
        feedback.textContent = '✗ Not quite. ' + q.explanation;
        feedback.className = 'challenge-feedback wrong-fb';
      }

      const nextBtn = document.createElement('button');
      nextBtn.className = 'next-btn';
      nextBtn.textContent = state.current < challenge2Questions.length - 1 ? 'Next Question →' : 'Finish Challenge 2';
      nextBtn.addEventListener('click', () => {
        explorerState.c2.current++;
        if (explorerState.c2.current >= challenge2Questions.length) {
          explorerState.c2.done = true;
        }
        renderChallenge2();
        checkAllDone();
      });
      feedback.after(nextBtn);
    });
  });
}

function renderChallenge3() {
  const container = document.getElementById('challenge3-game');
  if (!container) return;
  const state = explorerState.c3;

  updateChallengeProgress('c3-progress', state.current, challenge3Questions.length);

  if (state.done) {
    container.innerHTML = renderChallengeComplete('Challenge 3 Complete!', state.score, challenge3Questions.length, 'All challenges finished!');
    checkAllDone();
    return;
  }

  const q = challenge3Questions[state.current];
  container.innerHTML = `
    <span class="challenge-question-num">QUESTION ${state.current + 1} OF ${challenge3Questions.length}</span>
    <p class="challenge-question-text">${q.q}</p>
    <div class="tf-options" id="c3-opts">
      <button class="tf-btn true-btn">✓ TRUE</button>
      <button class="tf-btn false-btn">✗ FALSE</button>
    </div>
    <div class="challenge-feedback" id="c3-feedback"></div>
  `;

  const trueBtn = container.querySelector('.true-btn');
  const falseBtn = container.querySelector('.false-btn');
  const feedback = document.getElementById('c3-feedback');

  function handleAnswer(answer) {
    trueBtn.disabled = true;
    falseBtn.disabled = true;

    const isCorrect = answer === q.correct;

    if (answer === true) {
      trueBtn.classList.add(isCorrect ? 'correct' : 'wrong');
      if (!isCorrect) falseBtn.classList.add('correct');
    } else {
      falseBtn.classList.add(isCorrect ? 'correct' : 'wrong');
      if (!isCorrect) trueBtn.classList.add('correct');
    }

    if (isCorrect) {
      explorerState.c3.score++;
      feedback.textContent = '✓ Correct! ' + q.explanation;
      feedback.className = 'challenge-feedback correct-fb';
    } else {
      feedback.textContent = '✗ ' + (answer ? 'That\'s False.' : 'That\'s True.') + ' ' + q.explanation;
      feedback.className = 'challenge-feedback wrong-fb';
    }

    const nextBtn = document.createElement('button');
    nextBtn.className = 'next-btn';
    nextBtn.textContent = state.current < challenge3Questions.length - 1 ? 'Next Question →' : 'Finish Challenge 3';
    nextBtn.addEventListener('click', () => {
      explorerState.c3.current++;
      if (explorerState.c3.current >= challenge3Questions.length) {
        explorerState.c3.done = true;
      }
      renderChallenge3();
    });
    feedback.after(nextBtn);
  }

  trueBtn.addEventListener('click', () => handleAnswer(true));
  falseBtn.addEventListener('click', () => handleAnswer(false));
}

function updateChallengeProgress(id, current, total) {
  const bar = document.getElementById(id);
  if (bar) {
    bar.style.width = (current / total * 100) + '%';
  }
}

function renderChallengeComplete(title, score, total, note) {
  const percent = Math.round((score / total) * 100);
  return `
    <div class="challenge-complete">
      <h4>${title}</h4>
      <div class="challenge-score-display">${score}/${total}</div>
      <p>${percent}% — ${getQuickRank(percent)}</p>
      <p style="margin-top:0.5rem;font-size:0.82rem;color:var(--text-dim);">${note}</p>
    </div>
  `;
}

function getQuickRank(percent) {
  if (percent >= 80) return '🌟 Excellent!';
  if (percent >= 60) return '👍 Good work!';
  if (percent >= 40) return '📚 Keep learning!';
  return '🔍 Review the material and try again!';
}

function checkAllDone() {
  if (!explorerState.c1.done || !explorerState.c2.done || !explorerState.c3.done) return;

  const total = explorerState.c1.score + explorerState.c2.score + explorerState.c3.score;
  const maxTotal = challenge1Questions.length + challenge2Questions.length + challenge3Questions.length;
  const percent = Math.round((total / maxTotal) * 100);

  // Save best score
  const prev = parseInt(localStorage.getItem('atlasBestScore') || '0');
  if (percent > prev) localStorage.setItem('atlasBestScore', percent.toString());

  // Show score panel
  const scoreDisplay = document.getElementById('total-score-display');
  if (scoreDisplay) {
    scoreDisplay.style.display = 'block';
    const scoreText = document.getElementById('total-score-text');
    const pctText = document.getElementById('total-percentage');
    if (scoreText) scoreText.textContent = `Score: ${total}/${maxTotal}`;
    if (pctText) pctText.textContent = percent + '%';
  }

  // Show rank
  const rankEl = document.getElementById('final-rank');
  const rankIcon = document.getElementById('rank-icon');
  const rankTitle = document.getElementById('rank-title');
  const rankScore = document.getElementById('rank-score');
  const rankDesc = document.getElementById('rank-description');

  if (rankEl) {
    rankEl.style.display = 'block';
    rankEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

    let rank, icon, desc;
    if (percent <= 30) {
      rank = 'Explorer'; icon = '🧭';
      desc = 'You\'ve taken the first steps on your geographic journey. Review the Atlas Mind sections and try again — every explorer starts somewhere!';
    } else if (percent <= 60) {
      rank = 'Cartographer'; icon = '🗺️';
      desc = 'You have a solid foundation of geographic knowledge. You\'re mapping the territory of understanding — keep exploring to fill in the gaps!';
    } else if (percent <= 80) {
      rank = 'Navigator'; icon = '⚓';
      desc = 'Impressive geographic skill! You can navigate complex geographic concepts and connections. A few more areas to master before reaching the top rank.';
    } else {
      rank = 'Geo-Scientist'; icon = '🔬';
      desc = 'Outstanding performance! You demonstrate deep understanding of Earth\'s systems, human geography, and global patterns. Dr. Jermiah would be proud!';
    }

    if (rankIcon) rankIcon.textContent = icon;
    if (rankTitle) rankTitle.textContent = rank;
    if (rankScore) rankScore.textContent = `${total}/${maxTotal} — ${percent}%`;
    if (rankDesc) rankDesc.textContent = desc;
  }
}

// ============================================================
// JERMIAH HINTS
// ============================================================
const jermiahHints = [
  { section: 'section1', text: 'Did you know? Earth\'s magnetic field, generated by the liquid outer core, has flipped hundreds of times in geological history. We\'re overdue for another reversal!' },
  { section: 'section2', text: 'Africa was the last continent to split from the ancient supercontinent Gondwana. The Great Rift Valley shows the continent is still slowly splitting apart — creating a new ocean in ~50 million years.' },
  { section: 'section3', text: 'The Coriolis Effect — caused by Earth\'s rotation — is why hurricanes spin counterclockwise in the Northern Hemisphere and clockwise in the Southern Hemisphere.' },
  { section: 'section4', text: 'The world added its 8 billionth person in November 2022. India overtook China as the most populous country in 2023. Geographic distribution of that population tells the story of where life is livable.' },
  { section: 'section5', text: 'The Silk Road carried more than silk. The Black Death (plague) traveled from Central Asia to Europe along Silk Road routes in the 1340s, ultimately killing ~30-50% of Europe\'s population.' },
  { section: 'section6', text: 'The GPS system you use every day relies on a network of 31 satellites in precise orbits — and requires Einstein\'s theory of relativity to be accurate. Without relativistic corrections, GPS would drift by ~10km per day.' },
  { section: 'section7', text: 'Bangladesh is only a few meters above sea level on average. A 1-meter sea level rise would displace ~17 million Bangladeshis. Geography is the central issue in climate justice.' },
  { section: 'section8', text: 'Test yourself honestly! The best explorers are those who know the limits of their knowledge. Every wrong answer is a new discovery — write down what you got wrong and look it up!' },
];

let hintShownSections = [];
let hintTimeout = null;

function initJermiahHints() {
  const hintCard = document.getElementById('jermiah-hint');
  const hintText = document.getElementById('hint-text');
  const dismissBtn = document.getElementById('hint-dismiss');

  if (!hintCard || !dismissBtn) return;

  dismissBtn.addEventListener('click', () => {
    hintCard.style.display = 'none';
    if (hintTimeout) clearTimeout(hintTimeout);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.getAttribute('id');
        const hint = jermiahHints.find(h => h.section === sectionId);
        if (hint && !hintShownSections.includes(sectionId)) {
          hintShownSections.push(sectionId);
          if (hintTimeout) clearTimeout(hintTimeout);
          hintTimeout = setTimeout(() => {
            if (hintText) hintText.textContent = hint.text;
            hintCard.style.display = 'flex';
            // Auto-hide after 12 seconds
            hintTimeout = setTimeout(() => {
              hintCard.style.display = 'none';
            }, 12000);
          }, 2000);
        }
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('section[id]').forEach(section => {
    observer.observe(section);
  });
}

// ============================================================
// PROGRESS LOADING / SAVING
// ============================================================
function loadProgress() {
  const visited = JSON.parse(localStorage.getItem('atlasVisited') || '[]');
  // Optionally restore best score display or other UI
  const best = localStorage.getItem('atlasBestScore');
  if (best && parseInt(best) > 0) {
    // Could show a "Your best score: X%" somewhere — subtle reference
    console.log('Atlas Mind: Welcome back! Your best score: ' + best + '%');
  }
}
