// ====== CONFIGURACIÓN: Reemplazar con el número real de WhatsApp (sin + ni espacios) ======
const WHATSAPP_PHONE = "5491159382017";

// ====== Dark Mode Toggle ======
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('rl-theme');
if (savedTheme === 'dark') {
  htmlEl.classList.add('dark');
}
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    htmlEl.classList.toggle('dark');
    localStorage.setItem('rl-theme', htmlEl.classList.contains('dark') ? 'dark' : 'light');
  });
}

// ====== Mobile Navigation Menu ======
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuIconOpen = document.getElementById('menuIconOpen');
const menuIconClose = document.getElementById('menuIconClose');

function toggleMobileMenu(forceClose = false) {
  if (!mobileMenu || !mobileMenuBtn) return;
  const shouldOpen = forceClose ? false : mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden', !shouldOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(shouldOpen));
  if (menuIconOpen) menuIconOpen.classList.toggle('hidden', shouldOpen);
  if (menuIconClose) menuIconClose.classList.toggle('hidden', !shouldOpen);
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
}
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => toggleMobileMenu(true));
});

// ====== 24°C Eco Tip Toast ======
const ecoBadgeBtn = document.getElementById('ecoBadgeBtn');
const ecoToast = document.getElementById('ecoToast');
const closeEcoToast = document.getElementById('closeEcoToast');
let ecoTimer;

function hideEcoToast() {
  if (ecoToast) ecoToast.classList.add('hidden');
  clearTimeout(ecoTimer);
}

if (ecoBadgeBtn && ecoToast) {
  ecoBadgeBtn.addEventListener('click', () => {
    ecoToast.classList.remove('hidden');
    clearTimeout(ecoTimer);
    ecoTimer = setTimeout(hideEcoToast, 6000);
  });
}
if (closeEcoToast) {
  closeEcoToast.addEventListener('click', hideEcoToast);
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hideEcoToast();
    toggleMobileMenu(true);
  }
});

// ====== Interactive WhatsApp Message Builder ======
let selectedAppliance = "Heladera / Freezer";
const applianceBtns = document.querySelectorAll('.appliance-btn');
const customWrap = document.getElementById('customApplianceWrap');
const customInput = document.getElementById('customAppliance');
const zoneInput = document.getElementById('zoneInput');
const issueInput = document.getElementById('issueInput');
const messagePreview = document.getElementById('messagePreview');
const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');

function setActiveAppliance(value) {
  selectedAppliance = value;
  applianceBtns.forEach(btn => {
    const isActive = btn.dataset.value === value;
    btn.classList.toggle('border-brand-600', isActive);
    btn.classList.toggle('bg-brand-50', isActive);
    btn.classList.toggle('dark:bg-brand-950/60', isActive);
    btn.classList.toggle('text-brand-700', isActive);
    btn.classList.toggle('dark:text-sky-300', isActive);

    btn.classList.toggle('border-slate-200', !isActive);
    btn.classList.toggle('dark:border-slate-700', !isActive);
    btn.classList.toggle('bg-white', !isActive);
    btn.classList.toggle('dark:bg-slate-800', !isActive);
    btn.classList.toggle('text-slate-700', !isActive);
    btn.classList.toggle('dark:text-slate-200', !isActive);
  });

  if (customWrap) {
    const needsCustom = value === "Otro" || value === "Electrodoméstico chico";
    customWrap.classList.toggle('hidden', !needsCustom);
  }
  updatePreview();
}

function updatePreview() {
  if (!messagePreview || !sendWhatsappBtn) return;

  const customVal = customInput ? customInput.value.trim() : "";
  let equipoText = selectedAppliance;
  if ((selectedAppliance === "Otro" || selectedAppliance === "Electrodoméstico chico") && customVal) {
    equipoText = selectedAppliance === "Otro" ? customVal : `${selectedAppliance} (${customVal})`;
  }

  const zoneVal = zoneInput ? zoneInput.value.trim() : "";
  const issueVal = issueInput ? issueInput.value.trim() : "";

  let msg = `Hola Leo! Te escribo desde la web de Refrigeración Leo.\n\nNecesito revisar: *${equipoText}*.`;
  if (zoneVal) msg += `\nZona: ${zoneVal}.`;
  if (issueVal) msg += `\nFalla / detalle: ${issueVal}`;
  msg += `\n\n¿Tenés disponibilidad para coordinar una visita?`;

  messagePreview.textContent = msg;
  sendWhatsappBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
}

applianceBtns.forEach(btn => {
  btn.addEventListener('click', () => setActiveAppliance(btn.dataset.value));
});

// Quick select buttons inside service cards
document.querySelectorAll('[data-select-appliance]').forEach(btn => {
  btn.addEventListener('click', () => {
    setActiveAppliance(btn.dataset.selectAppliance);
    const contactoEl = document.getElementById('contacto');
    if (contactoEl) {
      contactoEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

[customInput, zoneInput, issueInput].forEach(el => {
  if (el) el.addEventListener('input', updatePreview);
});

// Initial render
updatePreview();