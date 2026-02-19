/* ============================================================
   B S Engineering — Main JavaScript
   ============================================================ */

/* ── Product Data ─────────────────────────────────────────── */
const pharmaProducts = [
  {
    id: 'fbd', name: 'Fluid Bed Dryer', category: 'Pharma Equipment',
    desc: 'High-efficiency fluidized bed dryer for granules and powders in pharmaceutical manufacturing.',
    fullDesc: 'The Fluid Bed Dryer (FBD) is designed for drying, granulating, and coating of pharmaceutical granules and powders. It uses a fluidized bed of hot air to achieve uniform drying with minimal heat exposure, preserving product integrity.',
    specs: [['Material', 'SS 316 / SS 304'], ['Capacity', '30 to 500 kg/batch'], ['Standard', 'GMP / cGMP'], ['Finish', 'Mirror Polish']],
    color: '#1e4db7', icon: 'dryer'
  },
  {
    id: 'vtd', name: 'Vacuum Tray Dryer', category: 'Pharma Equipment',
    desc: 'Gentle vacuum drying for heat-sensitive pharmaceutical materials and fine chemicals.',
    fullDesc: 'Vacuum Tray Dryer operates under vacuum conditions to dry heat-sensitive materials at lower temperatures. Ideal for drying pharmaceutical granules, chemicals, and food products while maintaining product quality.',
    specs: [['Material', 'SS 316 / SS 304'], ['Trays', '6 to 48 trays'], ['Standard', 'GMP Compliant'], ['Vacuum', 'Up to 760 mmHg']],
    color: '#1a3a6b', icon: 'tray'
  },
  {
    id: 'rvd', name: 'Rotocone Vacuum Dryer', category: 'Pharma Equipment',
    desc: 'Conical rotating dryer for efficient drying under vacuum with minimal product degradation.',
    fullDesc: 'The Rotocone Vacuum Dryer combines rotation and vacuum for efficient, uniform drying of pharmaceutical powders and granules. Its conical shape ensures complete discharge with no product retention.',
    specs: [['Material', 'SS 316'], ['Capacity', '50 to 3000 litres'], ['Standard', 'cGMP'], ['Drive', 'Gear Motor']],
    color: '#2a5fd6', icon: 'cone'
  },
  {
    id: 'td', name: 'Tray Dryer', category: 'Pharma Equipment',
    desc: 'Versatile hot air circulation tray dryer for pharmaceutical and chemical drying applications.',
    fullDesc: 'Tray Dryer with forced hot air circulation ensures uniform drying across all trays. Suitable for drying granules, powders, and wet cakes in pharmaceutical, chemical, and food industries.',
    specs: [['Material', 'SS 304 / MS'], ['Trays', '12 to 192 trays'], ['Temp Range', '50°C to 150°C'], ['Standard', 'GMP']],
    color: '#1e4db7', icon: 'tray'
  },
  {
    id: 'dcb', name: 'Double Cone Blender', category: 'Pharma Equipment',
    desc: 'Efficient double cone blender for homogeneous mixing of dry powders and granules.',
    fullDesc: 'Double Cone Blender provides gentle, efficient blending of dry powders and granules. The double cone geometry ensures complete mixing with minimal segregation, ideal for pharmaceutical and food applications.',
    specs: [['Material', 'SS 316 / SS 304'], ['Capacity', '50 to 5000 litres'], ['Standard', 'GMP'], ['Speed', '6 to 20 RPM']],
    color: '#1a3a6b', icon: 'blender'
  },
  {
    id: 'rb', name: 'Ribbon Blender', category: 'Pharma Equipment',
    desc: 'High-capacity ribbon blender for uniform mixing of powders, granules, and pastes.',
    fullDesc: 'Ribbon Blender uses a double helical ribbon agitator for thorough mixing of dry and semi-dry materials. Suitable for large-batch pharmaceutical, chemical, and food processing applications.',
    specs: [['Material', 'SS 316 / SS 304'], ['Capacity', '100 to 10000 litres'], ['Standard', 'GMP'], ['Agitator', 'Double Ribbon']],
    color: '#2a5fd6', icon: 'blender'
  },
  {
    id: 'cb', name: 'Cage Blender', category: 'Pharma Equipment',
    desc: 'Compact cage blender for gentle and efficient blending of pharmaceutical powders.',
    fullDesc: 'Cage Blender provides gentle blending action suitable for fragile granules and powders. The cage-type agitator ensures uniform mixing without product degradation.',
    specs: [['Material', 'SS 316'], ['Capacity', '50 to 2000 litres'], ['Standard', 'cGMP'], ['Finish', 'Mirror Polish']],
    color: '#1e4db7', icon: 'blender'
  },
  {
    id: 'vs', name: 'Vibro Sifter', category: 'Pharma Equipment',
    desc: 'High-efficiency vibratory sifter for particle size separation and scalping.',
    fullDesc: 'Vibro Sifter uses vibratory motion to separate particles by size with high efficiency. Suitable for pharmaceutical, chemical, and food industries for sifting, scalping, and grading of powders.',
    specs: [['Material', 'SS 316 / SS 304'], ['Mesh Size', '20 to 200 mesh'], ['Standard', 'GMP'], ['Drive', 'Vibro Motor']],
    color: '#1a3a6b', icon: 'sifter'
  },
  {
    id: 'rmg', name: 'Rapid Mixer Granulator', category: 'Pharma Equipment',
    desc: 'High-shear granulator for wet granulation in pharmaceutical tablet manufacturing.',
    fullDesc: 'Rapid Mixer Granulator (RMG) performs wet granulation in a single closed bowl. The high-shear impeller and chopper ensure uniform granule formation, reducing processing time significantly.',
    specs: [['Material', 'SS 316'], ['Capacity', '10 to 600 litres'], ['Standard', 'cGMP'], ['Impeller', 'High Shear']],
    color: '#2a5fd6', icon: 'mixer'
  },
  {
    id: 'pk', name: 'Paste Kettle', category: 'Pharma Equipment',
    desc: 'Jacketed paste kettle for preparation of syrups, ointments, and pharmaceutical pastes.',
    fullDesc: 'Paste Kettle with steam/hot water jacket for uniform heating during preparation of syrups, ointments, creams, and pharmaceutical pastes. Available with anchor/paddle agitator.',
    specs: [['Material', 'SS 316'], ['Capacity', '50 to 2000 litres'], ['Jacket', 'Steam/Hot Water'], ['Standard', 'GMP']],
    color: '#1e4db7', icon: 'kettle'
  },
  {
    id: 'pm', name: 'Planetary Mixer', category: 'Pharma Equipment',
    desc: 'Versatile planetary mixer for creams, ointments, gels, and viscous pharmaceutical products.',
    fullDesc: 'Planetary Mixer provides thorough mixing of viscous materials through planetary motion of the agitator. Ideal for creams, ointments, gels, and other high-viscosity pharmaceutical products.',
    specs: [['Material', 'SS 316 / SS 304'], ['Capacity', '20 to 500 litres'], ['Standard', 'GMP'], ['Agitator', 'Planetary']],
    color: '#1a3a6b', icon: 'mixer'
  },
  {
    id: 'crm', name: 'Contra Rotary Mixer', category: 'Pharma Equipment',
    desc: 'Advanced contra-rotating mixer for superior blending of pharmaceutical and chemical products.',
    fullDesc: 'Contra Rotary Mixer uses counter-rotating agitators for intensive mixing action. Ideal for emulsification, homogenization, and blending of pharmaceutical creams, ointments, and chemical compounds.',
    specs: [['Material', 'SS 316'], ['Capacity', '50 to 1000 litres'], ['Standard', 'cGMP'], ['Agitator', 'Contra Rotating']],
    color: '#2a5fd6', icon: 'mixer'
  }
];

const chemicalProducts = [
  {
    id: 'cr', name: 'Chemical Reactor', category: 'Chemical Equipment',
    desc: 'Jacketed chemical reactor for batch processing, reactions, and mixing of chemicals.',
    fullDesc: 'Chemical Reactor with limpet/full jacket for precise temperature control during chemical reactions. Available in various configurations including agitated, non-agitated, and with reflux condenser.',
    specs: [['Material', 'SS 316 / SS 304 / MS'], ['Capacity', '100 to 50000 litres'], ['Pressure', 'Up to 10 kg/cm²'], ['Standard', 'ASME / IS']],
    color: '#1e4db7', icon: 'reactor'
  },
  {
    id: 'he', name: 'Heat Exchanger', category: 'Chemical Equipment',
    desc: 'Shell and tube heat exchanger for efficient heat transfer in chemical processes.',
    fullDesc: 'Shell and Tube Heat Exchanger designed for efficient heat transfer between process fluids. Available in fixed tube sheet, floating head, and U-tube configurations for various chemical and pharmaceutical applications.',
    specs: [['Material', 'SS 316 / SS 304 / CS'], ['Type', 'Shell & Tube'], ['Pressure', 'Up to 25 kg/cm²'], ['Standard', 'TEMA / ASME']],
    color: '#1a3a6b', icon: 'exchanger'
  },
  {
    id: 'dc', name: 'Distillation Column', category: 'Chemical Equipment',
    desc: 'Packed and tray distillation columns for separation and purification of chemical mixtures.',
    fullDesc: 'Distillation Column for separation and purification of chemical mixtures. Available as packed columns or tray columns with various internals for efficient mass transfer in chemical and pharmaceutical processes.',
    specs: [['Material', 'SS 316 / SS 304'], ['Type', 'Packed / Tray'], ['Diameter', '150mm to 3000mm'], ['Standard', 'ASME']],
    color: '#2a5fd6', icon: 'column'
  },
  {
    id: 'st', name: 'Storage Tank', category: 'Chemical Equipment',
    desc: 'Vertical and horizontal storage tanks for chemicals, solvents, and pharmaceutical liquids.',
    fullDesc: 'Storage Tanks fabricated in SS 304, SS 316, or MS for safe storage of chemicals, solvents, water, and pharmaceutical liquids. Available with various fittings, agitators, and heating/cooling arrangements.',
    specs: [['Material', 'SS 316 / SS 304 / MS'], ['Capacity', '500 to 1,00,000 litres'], ['Type', 'Vertical / Horizontal'], ['Standard', 'IS / ASME']],
    color: '#1e4db7', icon: 'tank'
  },
  {
    id: 'rt', name: 'Receiver Tank', category: 'Chemical Equipment',
    desc: 'Pressure and atmospheric receiver tanks for process liquids and condensate collection.',
    fullDesc: 'Receiver Tanks designed for collection and storage of process condensate, solvents, and chemical liquids. Available in pressure and atmospheric designs with various nozzle configurations.',
    specs: [['Material', 'SS 316 / SS 304'], ['Capacity', '100 to 10000 litres'], ['Pressure', 'Atmospheric / Pressure'], ['Standard', 'ASME']],
    color: '#1a3a6b', icon: 'tank'
  },
  {
    id: 'ap', name: 'Autoclave Processor', category: 'Chemical Equipment',
    desc: 'High-pressure autoclave for sterilization, chemical synthesis, and hydrothermal processing.',
    fullDesc: 'Autoclave Processor for high-pressure, high-temperature chemical reactions and sterilization. Used in pharmaceutical sterilization, chemical synthesis, and material processing applications.',
    specs: [['Material', 'SS 316 / Hastelloy'], ['Pressure', 'Up to 50 kg/cm²'], ['Temp', 'Up to 300°C'], ['Standard', 'ASME / PED']],
    color: '#2a5fd6', icon: 'autoclave'
  }
];

/* ── SVG Icon Generator ───────────────────────────────────── */
function getProductSVG(icon, color) {
  const c = color || '#1e4db7';
  const svgs = {
    dryer: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <rect x="60" y="40" width="80" height="130" rx="8" fill="${c}" opacity="0.3"/>
      <rect x="65" y="45" width="70" height="120" rx="6" fill="${c}" opacity="0.5"/>
      <rect x="70" y="50" width="60" height="20" rx="4" fill="${c}" opacity="0.8"/>
      <rect x="75" y="80" width="50" height="4" rx="2" fill="#f5c842" opacity="0.6"/>
      <rect x="75" y="92" width="50" height="4" rx="2" fill="#f5c842" opacity="0.6"/>
      <rect x="75" y="104" width="50" height="4" rx="2" fill="#f5c842" opacity="0.6"/>
      <rect x="75" y="116" width="50" height="4" rx="2" fill="#f5c842" opacity="0.6"/>
      <rect x="80" y="140" width="40" height="20" rx="4" fill="${c}" opacity="0.6"/>
      <rect x="85" y="170" width="10" height="20" rx="3" fill="${c}" opacity="0.5"/>
      <rect x="105" y="170" width="10" height="20" rx="3" fill="${c}" opacity="0.5"/>
    </svg>`,
    tray: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <rect x="40" y="30" width="120" height="150" rx="6" fill="${c}" opacity="0.25"/>
      <rect x="45" y="50" width="110" height="16" rx="3" fill="${c}" opacity="0.7"/>
      <rect x="45" y="75" width="110" height="16" rx="3" fill="${c}" opacity="0.7"/>
      <rect x="45" y="100" width="110" height="16" rx="3" fill="${c}" opacity="0.7"/>
      <rect x="45" y="125" width="110" height="16" rx="3" fill="${c}" opacity="0.7"/>
      <rect x="45" y="150" width="110" height="16" rx="3" fill="${c}" opacity="0.7"/>
      <rect x="88" y="20" width="24" height="15" rx="3" fill="${c}" opacity="0.5"/>
    </svg>`,
    cone: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <ellipse cx="100" cy="70" rx="55" ry="18" fill="${c}" opacity="0.5"/>
      <path d="M45 70 L75 150 L125 150 L155 70 Z" fill="${c}" opacity="0.35"/>
      <ellipse cx="100" cy="150" rx="25" ry="8" fill="${c}" opacity="0.6"/>
      <rect x="93" y="158" width="14" height="25" rx="4" fill="${c}" opacity="0.5"/>
      <rect x="85" y="183" width="30" height="8" rx="3" fill="${c}" opacity="0.4"/>
      <rect x="93" y="30" width="14" height="42" rx="4" fill="${c}" opacity="0.5"/>
      <ellipse cx="100" cy="30" rx="7" ry="4" fill="#f5c842" opacity="0.7"/>
    </svg>`,
    blender: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <ellipse cx="100" cy="60" rx="55" ry="22" fill="${c}" opacity="0.5"/>
      <ellipse cx="100" cy="140" rx="55" ry="22" fill="${c}" opacity="0.5"/>
      <rect x="45" y="60" width="110" height="80" fill="${c}" opacity="0.3"/>
      <rect x="50" y="65" width="100" height="70" fill="${c}" opacity="0.2"/>
      <line x1="100" y1="40" x2="100" y2="160" stroke="#f5c842" stroke-width="3" opacity="0.6"/>
      <rect x="70" y="95" width="60" height="10" rx="3" fill="#f5c842" opacity="0.5"/>
      <rect x="85" y="160" width="30" height="25" rx="4" fill="${c}" opacity="0.5"/>
    </svg>`,
    sifter: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <ellipse cx="100" cy="80" rx="65" ry="20" fill="${c}" opacity="0.5"/>
      <rect x="35" y="80" width="130" height="60" rx="4" fill="${c}" opacity="0.3"/>
      <ellipse cx="100" cy="140" rx="65" ry="20" fill="${c}" opacity="0.4"/>
      <line x1="55" y1="95" x2="145" y2="95" stroke="#f5c842" stroke-width="1.5" opacity="0.5"/>
      <line x1="55" y1="105" x2="145" y2="105" stroke="#f5c842" stroke-width="1.5" opacity="0.5"/>
      <line x1="55" y1="115" x2="145" y2="115" stroke="#f5c842" stroke-width="1.5" opacity="0.5"/>
      <line x1="55" y1="125" x2="145" y2="125" stroke="#f5c842" stroke-width="1.5" opacity="0.5"/>
      <rect x="90" y="160" width="20" height="25" rx="3" fill="${c}" opacity="0.5"/>
      <rect x="93" y="40" width="14" height="42" rx="4" fill="${c}" opacity="0.4"/>
    </svg>`,
    mixer: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <ellipse cx="100" cy="55" rx="50" ry="15" fill="${c}" opacity="0.6"/>
      <rect x="50" y="55" width="100" height="110" rx="4" fill="${c}" opacity="0.3"/>
      <ellipse cx="100" cy="165" rx="50" ry="15" fill="${c}" opacity="0.5"/>
      <line x1="100" y1="40" x2="100" y2="165" stroke="${c}" stroke-width="4" opacity="0.7"/>
      <rect x="65" y="90" width="70" height="8" rx="3" fill="#f5c842" opacity="0.6"/>
      <rect x="65" y="115" width="70" height="8" rx="3" fill="#f5c842" opacity="0.6"/>
      <rect x="65" y="140" width="70" height="8" rx="3" fill="#f5c842" opacity="0.6"/>
      <rect x="88" y="20" width="24" height="22" rx="4" fill="${c}" opacity="0.5"/>
    </svg>`,
    kettle: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <ellipse cx="100" cy="60" rx="60" ry="20" fill="${c}" opacity="0.6"/>
      <path d="M40 60 Q40 160 100 165 Q160 160 160 60 Z" fill="${c}" opacity="0.3"/>
      <ellipse cx="100" cy="60" rx="55" ry="17" fill="${c}" opacity="0.4"/>
      <rect x="155" y="90" width="25" height="12" rx="4" fill="${c}" opacity="0.6"/>
      <rect x="20" y="90" width="25" height="12" rx="4" fill="${c}" opacity="0.6"/>
      <line x1="100" y1="45" x2="100" y2="150" stroke="#f5c842" stroke-width="3" opacity="0.5"/>
      <rect x="70" y="120" width="60" height="8" rx="3" fill="#f5c842" opacity="0.4"/>
    </svg>`,
    reactor: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <ellipse cx="100" cy="55" rx="55" ry="18" fill="${c}" opacity="0.6"/>
      <rect x="45" y="55" width="110" height="110" rx="6" fill="${c}" opacity="0.3"/>
      <ellipse cx="100" cy="165" rx="55" ry="18" fill="${c}" opacity="0.5"/>
      <rect x="93" y="20" width="14" height="38" rx="4" fill="${c}" opacity="0.5"/>
      <ellipse cx="100" cy="20" rx="7" ry="4" fill="#f5c842" opacity="0.7"/>
      <rect x="155" y="100" width="20" height="12" rx="4" fill="${c}" opacity="0.6"/>
      <rect x="25" y="100" width="20" height="12" rx="4" fill="${c}" opacity="0.6"/>
      <circle cx="100" cy="110" r="25" fill="${c}" opacity="0.2"/>
      <circle cx="100" cy="110" r="15" fill="${c}" opacity="0.3"/>
      <rect x="85" y="165" width="30" height="22" rx="4" fill="${c}" opacity="0.5"/>
    </svg>`,
    exchanger: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <rect x="30" y="75" width="140" height="50" rx="25" fill="${c}" opacity="0.35"/>
      <rect x="35" y="80" width="130" height="40" rx="20" fill="${c}" opacity="0.25"/>
      <line x1="55" y1="85" x2="55" y2="115" stroke="#f5c842" stroke-width="2" opacity="0.6"/>
      <line x1="70" y1="85" x2="70" y2="115" stroke="#f5c842" stroke-width="2" opacity="0.6"/>
      <line x1="85" y1="85" x2="85" y2="115" stroke="#f5c842" stroke-width="2" opacity="0.6"/>
      <line x1="100" y1="85" x2="100" y2="115" stroke="#f5c842" stroke-width="2" opacity="0.6"/>
      <line x1="115" y1="85" x2="115" y2="115" stroke="#f5c842" stroke-width="2" opacity="0.6"/>
      <line x1="130" y1="85" x2="130" y2="115" stroke="#f5c842" stroke-width="2" opacity="0.6"/>
      <line x1="145" y1="85" x2="145" y2="115" stroke="#f5c842" stroke-width="2" opacity="0.6"/>
      <rect x="20" y="93" width="15" height="14" rx="3" fill="${c}" opacity="0.7"/>
      <rect x="165" y="93" width="15" height="14" rx="3" fill="${c}" opacity="0.7"/>
      <rect x="80" y="50" width="20" height="28" rx="4" fill="${c}" opacity="0.5"/>
      <rect x="100" y="122" width="20" height="28" rx="4" fill="${c}" opacity="0.5"/>
    </svg>`,
    column: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <rect x="75" y="20" width="50" height="165" rx="8" fill="${c}" opacity="0.35"/>
      <rect x="80" y="25" width="40" height="155" rx="6" fill="${c}" opacity="0.25"/>
      <ellipse cx="100" cy="20" rx="25" ry="8" fill="${c}" opacity="0.6"/>
      <ellipse cx="100" cy="185" rx="25" ry="8" fill="${c}" opacity="0.5"/>
      <rect x="80" y="60" width="40" height="4" rx="2" fill="#f5c842" opacity="0.6"/>
      <rect x="80" y="80" width="40" height="4" rx="2" fill="#f5c842" opacity="0.6"/>
      <rect x="80" y="100" width="40" height="4" rx="2" fill="#f5c842" opacity="0.6"/>
      <rect x="80" y="120" width="40" height="4" rx="2" fill="#f5c842" opacity="0.6"/>
      <rect x="80" y="140" width="40" height="4" rx="2" fill="#f5c842" opacity="0.6"/>
      <rect x="125" y="90" width="20" height="10" rx="3" fill="${c}" opacity="0.6"/>
      <rect x="55" y="110" width="20" height="10" rx="3" fill="${c}" opacity="0.6"/>
    </svg>`,
    tank: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <ellipse cx="100" cy="50" rx="60" ry="20" fill="${c}" opacity="0.6"/>
      <rect x="40" y="50" width="120" height="120" fill="${c}" opacity="0.3"/>
      <ellipse cx="100" cy="170" rx="60" ry="20" fill="${c}" opacity="0.5"/>
      <rect x="93" y="18" width="14" height="35" rx="4" fill="${c}" opacity="0.5"/>
      <rect x="155" y="100" width="18" height="12" rx="3" fill="${c}" opacity="0.6"/>
      <rect x="27" y="100" width="18" height="12" rx="3" fill="${c}" opacity="0.6"/>
      <rect x="85" y="170" width="30" height="20" rx="4" fill="${c}" opacity="0.5"/>
    </svg>`,
    autoclave: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <rect width="200" height="200" fill="#0a1628"/>
      <ellipse cx="100" cy="55" rx="50" ry="22" fill="${c}" opacity="0.6"/>
      <rect x="50" y="55" width="100" height="100" rx="4" fill="${c}" opacity="0.3"/>
      <ellipse cx="100" cy="155" rx="50" ry="22" fill="${c}" opacity="0.5"/>
      <rect x="93" y="20" width="14" height="38" rx="4" fill="${c}" opacity="0.5"/>
      <circle cx="100" cy="20" r="8" fill="#f5c842" opacity="0.7"/>
      <rect x="150" y="90" width="18" height="12" rx="3" fill="${c}" opacity="0.6"/>
      <rect x="32" y="90" width="18" height="12" rx="3" fill="${c}" opacity="0.6"/>
      <circle cx="100" cy="105" r="22" fill="${c}" opacity="0.2" stroke="#f5c842" stroke-width="1.5"/>
      <circle cx="100" cy="105" r="10" fill="${c}" opacity="0.4"/>
      <rect x="85" y="155" width="30" height="22" rx="4" fill="${c}" opacity="0.5"/>
    </svg>`
  };
  return svgs[icon] || svgs['reactor'];
}

/* ── Render Product Cards ─────────────────────────────────── */
function renderProducts() {
  const pharmaGrid = document.getElementById('pharma-grid');
  const chemicalGrid = document.getElementById('chemical-grid');

  pharmaProducts.forEach(p => {
    pharmaGrid.appendChild(createCard(p));
  });
  chemicalProducts.forEach(p => {
    chemicalGrid.appendChild(createCard(p));
  });
}

function createCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.setAttribute('data-id', product.id);
  card.setAttribute('data-category', product.category === 'Pharma Equipment' ? 'pharma' : 'chemical');
  card.innerHTML = `
    <div class="card-img">
      <div class="card-img-inner">${getProductSVG(product.icon, product.color)}</div>
      <div class="card-overlay">
        <span class="card-overlay-text">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          View Details
        </span>
      </div>
    </div>
    <div class="card-body">
      <span class="card-category-badge">${product.category}</span>
      <h3 class="card-title">${product.name}</h3>
      <p class="card-desc">${product.desc}</p>
      <div class="card-footer">
        <span class="card-material">SS 304 / SS 316</span>
        <span class="card-btn">
          Details
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </span>
      </div>
    </div>
  `;
  card.addEventListener('click', () => openModal(product));
  return card;
}

/* ── Product Filter Tabs ──────────────────────────────────── */
function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const catPharma = document.getElementById('cat-pharma');
  const catChem = document.getElementById('cat-chemical');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.tab;
      if (filter === 'all') {
        catPharma.style.display = '';
        catChem.style.display = '';
      } else if (filter === 'pharma') {
        catPharma.style.display = '';
        catChem.style.display = 'none';
      } else {
        catPharma.style.display = 'none';
        catChem.style.display = '';
      }
    });
  });
}

/* ── Modal ────────────────────────────────────────────────── */
function openModal(product) {
  const modal = document.getElementById('productModal');
  document.getElementById('modalCategory').textContent = product.category;
  document.getElementById('modalTitle').textContent = product.name;
  document.getElementById('modalDesc').textContent = product.fullDesc;
  document.getElementById('modalVisual').innerHTML = getProductSVG(product.icon, product.color);

  const specsEl = document.getElementById('modalSpecs');
  specsEl.innerHTML = product.specs.map(([k, v]) =>
    `<div class="modal-spec-item"><span>${k}</span><span>${v}</span></div>`
  ).join('');

  const enquiryBtn = document.getElementById('modalEnquiry');
  enquiryBtn.href = `#contact`;
  enquiryBtn.onclick = () => {
    closeModal();
    const sel = document.getElementById('productInterest');
    if (sel) {
      for (let i = 0; i < sel.options.length; i++) {
        if (sel.options[i].text === product.name) { sel.selectedIndex = i; break; }
      }
    }
  };

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

function initModal() {
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('productModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

/* ── Navbar ───────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

function updateActiveLink() {
  const sections = ['home', 'about', 'products', 'infrastructure', 'why-us', 'contact'];
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 100) current = id;
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}

/* ── Scroll Fade-in ───────────────────────────────────────── */
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ── Back to Top ──────────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Contact Form — mailto submission ─────────────────────── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  function showError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }
  function clearError(id) { showError(id, ''); }
  function setFieldState(field, isError) {
    field.classList.toggle('error', isError);
  }

  function validateForm() {
    let valid = true;
    const name = document.getElementById('fullName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const message = document.getElementById('message');

    clearError('nameError'); clearError('emailError');
    clearError('phoneError'); clearError('messageError');
    setFieldState(name, false); setFieldState(email, false);
    setFieldState(phone, false); setFieldState(message, false);

    if (!name.value.trim() || name.value.trim().length < 2) {
      showError('nameError', 'Please enter your full name (min 2 characters).');
      setFieldState(name, true); valid = false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
      showError('emailError', 'Please enter a valid email address.');
      setFieldState(email, true); valid = false;
    }
    const phoneRegex = /^[+]?[\d\s\-()]{8,15}$/;
    if (!phone.value.trim() || !phoneRegex.test(phone.value.trim())) {
      showError('phoneError', 'Please enter a valid phone number.');
      setFieldState(phone, true); valid = false;
    }
    if (!message.value.trim() || message.value.trim().length < 10) {
      showError('messageError', 'Please enter your message (min 10 characters).');
      setFieldState(message, true); valid = false;
    }
    return valid;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateForm()) return;

    const name = document.getElementById('fullName').value.trim();
    const company = document.getElementById('companyName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const product = document.getElementById('productInterest').value || 'Not specified';
    const message = document.getElementById('message').value.trim();

    const subject = encodeURIComponent(`New Enquiry from ${name} — B S Engineering`);
    const body = encodeURIComponent(
      `Name:             ${name}\n` +
      `Company:          ${company || '—'}\n` +
      `Email:            ${email}\n` +
      `Phone:            ${phone}\n` +
      `Product Interest: ${product}\n\n` +
      `Message:\n${message}`
    );

    // Open Gmail compose in a new tab — bypasses OS default email client
    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=bsengineering62%40gmail.com&su=${subject}&body=${body}`;
    window.open(gmailURL, '_blank');

    // Show success banner on the page
    const btn = document.getElementById('submitBtn');
    btn.style.display = 'none';
    const success = document.getElementById('formSuccess');
    success.classList.add('show');
    form.reset();

    setTimeout(() => {
      success.classList.remove('show');
      btn.style.display = '';
    }, 6000);
  });
}

/* ── Smooth scroll for anchor links ──────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ── Add spin keyframe dynamically ───────────────────────── */
const style = document.createElement('style');
style.textContent = `@keyframes spin { to { transform: rotate(360deg); } } .spin { animation: spin 1s linear infinite; }`;
document.head.appendChild(style);

/* ── Init ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initTabs();
  initModal();
  initNavbar();
  initScrollAnimations();
  initBackToTop();
  initContactForm();
  initSmoothScroll();
});
