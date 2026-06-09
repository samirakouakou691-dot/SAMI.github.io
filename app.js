/* ================================================================
   TRADUCTIONS — i18n
================================================================ */
var TRANSLATIONS = {
  fr: {
    nav_navigation:'Navigation', nav_home:'ACCUEIL', nav_calc:'CALCULATRICE',
    nav_currency:'DEVISES', nav_temp:'TEMPÉRATURE', nav_temp_short:'Températures',
    nav_tools:'Outils', nav_history:'HISTORIQUE GLOBAL', nav_settings:'PARAMÈTRES',
    nav_theme:'THEME',
    home_subtitle:'Trois utilitaires essentiels. Une seule interface. Zéro perte de temps.',
    home_badge_calc:'Calcul rapide', home_desc_calc:'La puissance du calcul scientifique, la légèreté du web.',
    home_badge_currency:'25+ devises', home_title_currency:'Convertisseur de Devises',
    home_desc_currency:'Vos transactions mondiales à portée de clic.',
    home_badge_temp:'8 échelles', home_title_temp:'Convertisseur de Température',
    home_desc_temp:"Maîtrisez les mesures, peu importe l'unité.",
    home_badge_hist:'Tous modules', home_desc_hist:"Consultez, modifiez et supprimez tous les calculs effectués sur l'application.",
    btn_back:'← Accueil', btn_convert:'Convertir', btn_clear:'Effacer',
    btn_clear_all:'🗑 Tout effacer', btn_reset:'Réinitialiser', btn_save:'💾 Sauvegarder', btn_cancel:'Annuler',
    lbl_amount:'Montant', lbl_from:'De', lbl_to:'Vers', lbl_result:'Résultat',
    lbl_value:'Valeur à convertir', lbl_quick_conv:'Conversions rapides', lbl_expression:'Expression',
    hist_calc_title:'Historique Calculatrice', hist_currency_title:'Historique Devises',
    hist_temp_title:'Historique températures',
    hist_empty_calc:"Aucun calcul pour l'instant.",
    hist_empty_conv:"Aucune conversion pour l'instant.",
    hist_empty_global:"Aucune entrée pour l'instant.",
    filter_all:'Tous', search_placeholder:"🔍 Rechercher dans l'historique…",
    weather_loading:'📡 Récupération de la météo locale…',
    gauge_label:'Échelle thermique (−50°C → +60°C)',
    modal_edit_title:"✏️ Modifier l'entrée", modal_edit_desc:"Modifiez l'expression ou le résultat de cette entrée.",
    set_appearance:'Apparence', set_dark_mode:'Mode sombre', set_dark_mode_sub:'Changer entre thème clair et sombre',
    set_accent:"Couleur d'accentuation", set_accent_sub:"Teinte principale de l'interface",
    set_font_size:'Taille de police', set_font_size_sub:'Ajustez la taille des textes',
    font_small:'Petite', font_normal:'Normale', font_large:'Grande', font_xlarge:'Très grande',
    set_haptic:'Vibration tactile', set_haptic_sub:'Retour haptique sur mobile',
    set_sound:'Son des touches', set_sound_sub:'Clic sonore lors des saisies',
    set_decimals:'Précision décimale', set_decimals_sub:'Nombre de décimales affichées',
    dec_2:'2 décimales', dec_4:'4 décimales', dec_6:'6 décimales', dec_10:'10 décimales',
    set_separator:'Séparateur milliers', set_separator_sub:'Afficher les espaces dans les grands nombres',
    set_default_from:'Devise par défaut (source)', set_default_to:'Devise par défaut (cible)',
    set_live_rates:'Actualisation automatique', set_live_rates_sub:'Tenter de récupérer les taux en ligne',
    set_data_privacy:'Données & Confidentialité',
    set_save_hist:"Sauvegarder l'historique", set_save_hist_sub:"Conserver l'historique entre les sessions",
    set_clear_hist:"Effacer tout l'historique", set_clear_hist_sub:'Supprimer toutes les entrées sauvegardées',
    set_reset:'Réinitialiser les paramètres', set_reset_sub:'Remettre tous les réglages par défaut',
    set_lang_region:'Langue & Région', set_language:'Langue', set_num_format:'Format de nombres',
    set_about:'À propos', about_version:'Version', about_dev:'Développeur', about_license:'Licence',
    confirm_reset:'Réinitialiser tous les paramètres ?',
    confirm_clear_hist:"Effacer tout l'historique ?"
  },
  en: {
    nav_navigation:'Navigation', nav_home:'HOME', nav_calc:'CALCULATOR',
    nav_currency:'CURRENCIES', nav_temp:'TEMPERATURE', nav_temp_short:'Temperatures',
    nav_tools:'Tools', nav_history:'GLOBAL HISTORY', nav_settings:'SETTINGS', nav_theme:'THEME',
    home_subtitle:'Three essential tools. One interface. Zero time wasted.',
    home_badge_calc:'Quick calc', home_desc_calc:'Scientific power, web simplicity.',
    home_badge_currency:'25+ currencies', home_title_currency:'Currency Converter',
    home_desc_currency:'Your global transactions, one click away.',
    home_badge_temp:'8 scales', home_title_temp:'Temperature Converter',
    home_desc_temp:'Master any unit of measurement.',
    home_badge_hist:'All modules', home_desc_hist:'View, edit and delete all calculations made in the app.',
    btn_back:'← Home', btn_convert:'Convert', btn_clear:'Clear',
    btn_clear_all:'🗑 Clear all', btn_reset:'Reset', btn_save:'💾 Save', btn_cancel:'Cancel',
    lbl_amount:'Amount', lbl_from:'From', lbl_to:'To', lbl_result:'Result',
    lbl_value:'Value to convert', lbl_quick_conv:'Quick conversions', lbl_expression:'Expression',
    hist_calc_title:'Calculator History', hist_currency_title:'Currency History',
    hist_temp_title:'Temperature History',
    hist_empty_calc:'No calculations yet.', hist_empty_conv:'No conversions yet.',
    hist_empty_global:'No entries yet.',
    filter_all:'All', search_placeholder:'🔍 Search history…',
    weather_loading:'📡 Fetching local weather…',
    gauge_label:'Temperature scale (−50°C → +60°C)',
    modal_edit_title:'✏️ Edit entry', modal_edit_desc:'Edit the expression or result of this entry.',
    set_appearance:'Appearance', set_dark_mode:'Dark mode', set_dark_mode_sub:'Switch between light and dark theme',
    set_accent:'Accent color', set_accent_sub:'Main interface tint',
    set_font_size:'Font size', set_font_size_sub:'Adjust text size',
    font_small:'Small', font_normal:'Normal', font_large:'Large', font_xlarge:'Extra large',
    set_haptic:'Haptic feedback', set_haptic_sub:'Vibration on mobile',
    set_sound:'Key sounds', set_sound_sub:'Sound on key press',
    set_decimals:'Decimal precision', set_decimals_sub:'Number of decimals shown',
    dec_2:'2 decimals', dec_4:'4 decimals', dec_6:'6 decimals', dec_10:'10 decimals',
    set_separator:'Thousands separator', set_separator_sub:'Show spaces in large numbers',
    set_default_from:'Default currency (source)', set_default_to:'Default currency (target)',
    set_live_rates:'Auto-refresh rates', set_live_rates_sub:'Try to fetch live exchange rates',
    set_data_privacy:'Data & Privacy',
    set_save_hist:'Save history', set_save_hist_sub:'Keep history between sessions',
    set_clear_hist:'Clear all history', set_clear_hist_sub:'Delete all saved entries',
    set_reset:'Reset settings', set_reset_sub:'Restore all default settings',
    set_lang_region:'Language & Region', set_language:'Language', set_num_format:'Number format',
    set_about:'About', about_version:'Version', about_dev:'Developer', about_license:'License',
    confirm_reset:'Reset all settings?', confirm_clear_hist:'Clear all history?'
  },
  de: {
    nav_navigation:'Navigation', nav_home:'STARTSEITE', nav_calc:'RECHNER',
    nav_currency:'WÄHRUNGEN', nav_temp:'TEMPERATUR', nav_temp_short:'Temperaturen',
    nav_tools:'Werkzeuge', nav_history:'GLOBALER VERLAUF', nav_settings:'EINSTELLUNGEN', nav_theme:'THEMA',
    home_subtitle:'Drei wichtige Werkzeuge. Eine Oberfläche. Kein Zeitverlust.',
    home_badge_calc:'Schnelle Berechnung', home_desc_calc:'Wissenschaftliche Stärke, web-leicht.',
    home_badge_currency:'25+ Währungen', home_title_currency:'Währungsrechner',
    home_desc_currency:'Ihre globalen Transaktionen, ein Klick entfernt.',
    home_badge_temp:'8 Skalen', home_title_temp:'Temperaturrechner',
    home_desc_temp:'Beherrschen Sie jede Maßeinheit.',
    home_badge_hist:'Alle Module', home_desc_hist:'Alle Berechnungen ansehen, bearbeiten und löschen.',
    btn_back:'← Startseite', btn_convert:'Umrechnen', btn_clear:'Löschen',
    btn_clear_all:'🗑 Alles löschen', btn_reset:'Zurücksetzen', btn_save:'💾 Speichern', btn_cancel:'Abbrechen',
    lbl_amount:'Betrag', lbl_from:'Von', lbl_to:'Nach', lbl_result:'Ergebnis',
    lbl_value:'Umzurechnender Wert', lbl_quick_conv:'Schnellumrechnungen', lbl_expression:'Ausdruck',
    hist_calc_title:'Rechnerverlauf', hist_currency_title:'Währungsverlauf',
    hist_temp_title:'Temperaturverlauf',
    hist_empty_calc:'Noch keine Berechnungen.', hist_empty_conv:'Noch keine Umrechnungen.',
    hist_empty_global:'Noch keine Einträge.',
    filter_all:'Alle', search_placeholder:'🔍 Verlauf durchsuchen…',
    weather_loading:'📡 Lokales Wetter wird abgerufen…',
    gauge_label:'Temperaturskala (−50°C → +60°C)',
    modal_edit_title:'✏️ Eintrag bearbeiten', modal_edit_desc:'Ausdruck oder Ergebnis dieses Eintrags bearbeiten.',
    set_appearance:'Erscheinungsbild', set_dark_mode:'Dunkelmodus', set_dark_mode_sub:'Zwischen hellem und dunklem Design wechseln',
    set_accent:'Akzentfarbe', set_accent_sub:'Hauptfarbe der Oberfläche',
    set_font_size:'Schriftgröße', set_font_size_sub:'Textgröße anpassen',
    font_small:'Klein', font_normal:'Normal', font_large:'Groß', font_xlarge:'Sehr groß',
    set_haptic:'Haptisches Feedback', set_haptic_sub:'Vibration auf Mobilgeräten',
    set_sound:'Tastentöne', set_sound_sub:'Ton bei Tastendruck',
    set_decimals:'Dezimalgenauigkeit', set_decimals_sub:'Anzahl der angezeigten Dezimalstellen',
    dec_2:'2 Dezimalstellen', dec_4:'4 Dezimalstellen', dec_6:'6 Dezimalstellen', dec_10:'10 Dezimalstellen',
    set_separator:'Tausendertrennzeichen', set_separator_sub:'Leerzeichen in großen Zahlen anzeigen',
    set_default_from:'Standardwährung (Quelle)', set_default_to:'Standardwährung (Ziel)',
    set_live_rates:'Automatische Aktualisierung', set_live_rates_sub:'Aktuelle Wechselkurse abrufen',
    set_data_privacy:'Daten & Datenschutz',
    set_save_hist:'Verlauf speichern', set_save_hist_sub:'Verlauf zwischen Sitzungen behalten',
    set_clear_hist:'Gesamten Verlauf löschen', set_clear_hist_sub:'Alle gespeicherten Einträge löschen',
    set_reset:'Einstellungen zurücksetzen', set_reset_sub:'Alle Standardeinstellungen wiederherstellen',
    set_lang_region:'Sprache & Region', set_language:'Sprache', set_num_format:'Zahlenformat',
    set_about:'Über', about_version:'Version', about_dev:'Entwickler', about_license:'Lizenz',
    confirm_reset:'Alle Einstellungen zurücksetzen?', confirm_clear_hist:'Gesamten Verlauf löschen?'
  },
  es: {
    nav_navigation:'Navegación', nav_home:'INICIO', nav_calc:'CALCULADORA',
    nav_currency:'DIVISAS', nav_temp:'TEMPERATURA', nav_temp_short:'Temperaturas',
    nav_tools:'Herramientas', nav_history:'HISTORIAL GLOBAL', nav_settings:'AJUSTES', nav_theme:'TEMA',
    home_subtitle:'Tres herramientas esenciales. Una interfaz. Cero pérdida de tiempo.',
    home_badge_calc:'Cálculo rápido', home_desc_calc:'Potencia científica, ligereza web.',
    home_badge_currency:'25+ divisas', home_title_currency:'Conversor de Divisas',
    home_desc_currency:'Sus transacciones globales a un clic.',
    home_badge_temp:'8 escalas', home_title_temp:'Conversor de Temperatura',
    home_desc_temp:'Domina cualquier unidad de medida.',
    home_badge_hist:'Todos los módulos', home_desc_hist:'Consulte, edite y elimine todos los cálculos realizados.',
    btn_back:'← Inicio', btn_convert:'Convertir', btn_clear:'Borrar',
    btn_clear_all:'🗑 Borrar todo', btn_reset:'Restablecer', btn_save:'💾 Guardar', btn_cancel:'Cancelar',
    lbl_amount:'Cantidad', lbl_from:'De', lbl_to:'A', lbl_result:'Resultado',
    lbl_value:'Valor a convertir', lbl_quick_conv:'Conversiones rápidas', lbl_expression:'Expresión',
    hist_calc_title:'Historial Calculadora', hist_currency_title:'Historial Divisas',
    hist_temp_title:'Historial Temperaturas',
    hist_empty_calc:'Sin cálculos por ahora.', hist_empty_conv:'Sin conversiones por ahora.',
    hist_empty_global:'Sin entradas por ahora.',
    filter_all:'Todos', search_placeholder:'🔍 Buscar en el historial…',
    weather_loading:'📡 Obteniendo clima local…',
    gauge_label:'Escala térmica (−50°C → +60°C)',
    modal_edit_title:'✏️ Editar entrada', modal_edit_desc:'Edita la expresión o el resultado de esta entrada.',
    set_appearance:'Apariencia', set_dark_mode:'Modo oscuro', set_dark_mode_sub:'Cambiar entre tema claro y oscuro',
    set_accent:'Color de acento', set_accent_sub:'Tono principal de la interfaz',
    set_font_size:'Tamaño de fuente', set_font_size_sub:'Ajustar tamaño del texto',
    font_small:'Pequeña', font_normal:'Normal', font_large:'Grande', font_xlarge:'Muy grande',
    set_haptic:'Vibración táctil', set_haptic_sub:'Respuesta háptica en móvil',
    set_sound:'Sonido de teclas', set_sound_sub:'Clic sonoro al pulsar',
    set_decimals:'Precisión decimal', set_decimals_sub:'Número de decimales mostrados',
    dec_2:'2 decimales', dec_4:'4 decimales', dec_6:'6 decimales', dec_10:'10 decimales',
    set_separator:'Separador de miles', set_separator_sub:'Mostrar espacios en números grandes',
    set_default_from:'Divisa predeterminada (origen)', set_default_to:'Divisa predeterminada (destino)',
    set_live_rates:'Actualización automática', set_live_rates_sub:'Intentar obtener tasas en línea',
    set_data_privacy:'Datos & Privacidad',
    set_save_hist:'Guardar historial', set_save_hist_sub:'Conservar historial entre sesiones',
    set_clear_hist:'Borrar todo el historial', set_clear_hist_sub:'Eliminar todas las entradas guardadas',
    set_reset:'Restablecer ajustes', set_reset_sub:'Restaurar todos los ajustes predeterminados',
    set_lang_region:'Idioma & Región', set_language:'Idioma', set_num_format:'Formato de números',
    set_about:'Acerca de', about_version:'Versión', about_dev:'Desarrollador', about_license:'Licencia',
    confirm_reset:'¿Restablecer todos los ajustes?', confirm_clear_hist:'¿Borrar todo el historial?'
  }
};

var currentLang = 'fr';

function t(key) {
  var lang = TRANSLATIONS[currentLang] || TRANSLATIONS['fr'];
  return lang[key] || TRANSLATIONS['fr'][key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  document.documentElement.lang = currentLang;
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  settings.lang = lang;
  saveSettings();
  applyTranslations();
  var sel = document.getElementById('lang-sel');
  if (sel) sel.value = lang;
}

/* ================================================================
   GP1 Suite — app.js v5.0
   
   FONCTIONNEMENT DE L'HISTORIQUE :
   
   • Cliquer sur un calcul dans l'historique CALCULATRICE
     → L'expression revient sur l'écran de la calculatrice
     → hasResult = false (pas de résultat affiché)
     → On peut continuer à taper avec les boutons OU le clavier physique
   
   • Cliquer sur une conversion dans l'historique DEVISES
     → Le montant et les devises reviennent dans le formulaire
     → Le résultat est affiché comme si on venait de convertir
     → On peut changer le montant, les devises, et reconvertir
   
   • Cliquer sur une conversion dans l'historique TEMPÉRATURES
     → La valeur et les unités reviennent dans le formulaire
     → Le résultat est affiché comme si on venait de convertir
     → On peut changer la valeur, les unités, et reconvertir
   
   • Depuis l'HISTORIQUE GLOBAL : même comportement + redirection
     vers la bonne page
================================================================ */


/* ================================================================
   NAVIGATION
================================================================ */
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const target  = document.getElementById('page-' + page);
  if (target)   target.classList.add('active');
  const navItem = document.querySelector('[data-page="' + page + '"]');
  if (navItem)  navItem.classList.add('active');
  if (page === 'temp')        fetchWeather();
  if (page === 'global-hist') renderGlobalHistory();
}

function toggleCollapse() {
  document.getElementById('sidebar').classList.toggle('collapsed');
  document.getElementById('main-content').classList.toggle('expanded');
}


/* ================================================================
   THÈME
================================================================ */
function toggleTheme() {
  var html = document.documentElement;
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('gp1-theme', html.dataset.theme);
  var isDark = html.dataset.theme === 'dark';
  document.querySelectorAll('#theme-pill').forEach(function(p) {
    p.classList.toggle('active', isDark);
  });
}


/* ================================================================
   PARAMÈTRES
================================================================ */
const SETTINGS_KEY = 'gp1-settings';
let settings = {
  haptic: false, sound: false, decimals: 4, separator: true,
  defaultFrom: 'XOF', defaultTo: 'EUR', liveRates: false,
  saveHistory: true, numFormat: 'fr-FR',
  accent: '#5B4BF5', accentDark: '#3d2fd4'
};

function loadSettings() {
  const s = localStorage.getItem(SETTINGS_KEY);
  if (s) Object.assign(settings, JSON.parse(s));
  applySettings();
}
function saveSettings() { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); }
function applySettings() {
  document.documentElement.style.setProperty('--primary', settings.accent || '#5B4BF5');
  document.documentElement.style.setProperty('--primary-dark', settings.accentDark || '#3d2fd4');
  document.documentElement.style.setProperty('--font-size-base', (settings.fontSize || 16) + 'px');
  syncPill('haptic-pill',    settings.haptic);
  syncPill('sound-pill',     settings.sound);
  syncPill('sep-pill',       settings.separator);
  syncPill('live-rate-pill', settings.liveRates);
  syncPill('save-hist-pill', settings.saveHistory);
  // Theme pill
  var themePill = document.getElementById('theme-pill');
  if (themePill) themePill.classList.toggle('active', document.documentElement.dataset.theme === 'dark');
  // Selects
  var ds = document.getElementById('decimal-sel');
  if (ds) ds.value = String(settings.decimals || 4);
  var fs = document.getElementById('font-size-sel');
  if (fs) fs.value = String(settings.fontSize || 16);
  var dfrom = document.getElementById('default-from-sel');
  if (dfrom) dfrom.value = settings.defaultFrom || 'XOF';
  var dto = document.getElementById('default-to-sel');
  if (dto) dto.value = settings.defaultTo || 'EUR';
  var nf = document.getElementById('num-format-sel');
  if (nf) nf.value = settings.numFormat || 'fr-FR';
  // Color dots
  document.querySelectorAll('.color-dot').forEach(function(d) {
    d.classList.toggle('active', d.dataset.color === (settings.accent || '#5B4BF5'));
  });
  // Langue
  if (settings.lang && settings.lang !== currentLang) {
    currentLang = settings.lang;
    applyTranslations();
  }
  var langSel = document.getElementById('lang-sel');
  if (langSel) langSel.value = currentLang;
}
function syncPill(id, active) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('active', !!active);
}
function toggleSetting(key) { settings[key] = !settings[key]; saveSettings(); applySettings(); }
function setSetting(key, v) {
  if (key === 'decimals' || key === 'fontSize') v = parseInt(v);
  settings[key] = v; saveSettings(); applySettings();
}
function setAccent(color, dark) {
  settings.accent = color; settings.accentDark = dark;
  saveSettings(); applySettings();
}
function setFontSize(v) { settings.fontSize = parseInt(v); saveSettings(); applySettings(); }
function resetSettings() {
  if (!confirm(t('confirm_reset'))) return;
  var savedLang = settings.lang || 'fr';
  settings = { haptic:false, sound:false, decimals:4, separator:true,
    defaultFrom:'XOF', defaultTo:'EUR', liveRates:false, saveHistory:true,
    numFormat:'fr-FR', accent:'#5B4BF5', accentDark:'#3d2fd4', lang: savedLang };
  saveSettings(); applySettings();
}


/* ================================================================
   HISTORIQUE — STOCKAGE
================================================================ */
const HISTORY_KEY = 'gp1-history';
let globalHistory = [];
let _nextId = 1;           // ID entier simple, jamais de float
let ghCurrentFilter = 'all';
let editingId = null;

function loadHistory() {
  var s = localStorage.getItem(HISTORY_KEY);
  // Vider le tableau en place (garder la même référence mémoire)
  globalHistory.splice(0, globalHistory.length);
  _nextId = 1;
  if (s) {
    try {
      var parsed = JSON.parse(s);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Migration : réassigner des IDs entiers propres à toutes les entrées
        // (corrige les anciens IDs flottants des versions précédentes)
        var migrated = parsed.slice().reverse(); // copie + ordre chronologique
        for (var i = 0; i < migrated.length; i++) {
          migrated[i].id = _nextId++;
        }
        migrated.reverse(); // remettre les plus récents en premier
        // Pousser dans le tableau existant (même référence)
        for (var j = 0; j < migrated.length; j++) {
          globalHistory.push(migrated[j]);
        }
      }
    } catch(e) {
      // localStorage corrompu : repartir de zéro
      _nextId = 1;
    }
  }
}
function saveHistory() {
  if (settings.saveHistory)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(globalHistory));
}

/* Ajouter une entrée — NE PAS APPELER depuis reloadEntry */
function addHistory(entry) {
  const now  = new Date();
  entry.id   = _nextId++;
  entry.time = now.toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit', second:'2-digit' });
  entry.date = now.toLocaleDateString('fr-FR', { day:'2-digit', month:'2-digit', year:'numeric' });
  entry.edited = false;
  globalHistory.unshift(entry);
  if (globalHistory.length > 100) globalHistory.pop();
  saveHistory();
  renderAllHistories();
}

/* Effacer tout */
function clearAllHistory() {
  if (!confirm('Effacer tout l\'historique ?')) return;
  globalHistory = []; saveHistory(); renderAllHistories(); renderGlobalHistory();
}

/* Effacer par type */
function clearHistory() { clearHistoryType('calc'); }
function clearHistoryType(type) {
  if (!confirm('Effacer l\'historique "' + type + '" ?')) return;
  globalHistory = globalHistory.filter(h => h.type !== type);
  saveHistory(); renderAllHistories(); renderGlobalHistory();
}

/* Supprimer une entrée */
function deleteHistoryEntry(id) {
  if (!confirm('Supprimer cette entrée ?')) return;
  globalHistory = globalHistory.filter(h => h.id !== id);
  saveHistory(); renderAllHistories(); renderGlobalHistory();
}

/* Modal édition */
function openEditModal(id) {
  const h = globalHistory.find(h => h.id === id);
  if (!h) return;
  editingId = id;
  document.getElementById('edit-expr').value   = h.expr;
  document.getElementById('edit-result').value = h.result;
  document.getElementById('edit-modal').classList.add('open');
}
function closeEditModal() {
  document.getElementById('edit-modal').classList.remove('open');
  editingId = null;
}
function saveEditModal() {
  const h = globalHistory.find(h => h.id === editingId);
  if (!h) return;
  h.expr   = document.getElementById('edit-expr').value.trim();
  h.result = document.getElementById('edit-result').value.trim();
  h.edited = true;
  saveHistory(); renderAllHistories(); renderGlobalHistory();
  closeEditModal();
}


/* ================================================================
   RECHARGEMENT D'UNE ENTRÉE DANS SON MODULE
   
   C'est la fonction centrale. Elle charge les données de l'entrée
   directement dans l'interface du bon module, SANS ajouter une
   nouvelle entrée dans l'historique.
================================================================ */
function reloadEntry(id) {
  // Trouver l'entrée par son ID entier
  // Chercher d'abord par égalité stricte, puis par égalité souple (fallback)
  var h = globalHistory.find(function(x) { return x.id === id; });
  if (!h) h = globalHistory.find(function(x) { return x.id == id; });  // fallback ==
  if (!h) {
    console.warn('reloadEntry: entrée introuvable pour id =', id, '| type:', typeof id);
    return;
  }

  if (h.type === 'calc') {
    /* ────────────────────────────────────────────────────────────
       CALCULATRICE
       On charge l'expression dans l'état de la calculatrice.
       hasResult = false → l'utilisateur peut continuer à taper.
    ──────────────────────────────────────────────────────────── */
    navigate('calc');

    // Reconstituer l'expression sans le "=" final
    var exprStr = (h.exprStr || h.expr || '').replace(/\s*=\s*$/, '').trim();
    // Reconvertir les symboles visuels en opérateurs JS pour rawExpr
    var rawExpr = exprStr
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, '3.14159265358979');

    // Si on a un rawExpr stocké (chiffre brut du résultat), on l'utilise
    // pour que l'utilisateur puisse continuer à partir du résultat
    if (h.rawExpr && h.rawExpr !== '') {
      rawExpr = h.rawExpr;
    }

    calcState.exprStr    = exprStr;
    calcState.rawExpr    = rawExpr;
    calcState.display    = exprStr || '0';  // afficher l'expression, pas le résultat
    calcState.hasResult  = false;           // PAS de résultat → on peut continuer à taper
    calcState.lastOp     = false;
    calcState.parenCount = (exprStr.match(/\(/g)||[]).length - (exprStr.match(/\)/g)||[]).length;

    updateCalcDisplay();
    flashCalcDisplay();

  } else if (h.type === 'devis') {
    /* ────────────────────────────────────────────────────────────
       CONVERTISSEUR DE DEVISES
       On recharge le montant et les devises dans le formulaire
       et on relance l'affichage du résultat.
    ──────────────────────────────────────────────────────────── */
    navigate('devis');

    if (h.meta && h.meta.amount !== undefined) {
      document.getElementById('devis-amount').value = h.meta.amount;
      document.getElementById('devis-from').value   = h.meta.from;
      document.getElementById('devis-to').value     = h.meta.to;
    } else {
      // Fallback : parser l'expression "1 000 XOF → EUR"
      var m = h.expr.match(/^([\d\s,.]+)\s+(\w+)\s*(?:→|->)\s*(\w+)/);
      if (m) {
        document.getElementById('devis-amount').value =
          parseFloat(m[1].replace(/[\s\u00A0]/g, '').replace(',', '.'));
        document.getElementById('devis-from').value = m[2];
        document.getElementById('devis-to').value   = m[3];
      }
    }
    // Afficher le résultat sans enregistrer dans l'historique
    displayCurrencyResult();
    flashElement('devis-result');

  } else if (h.type === 'temp') {
    /* ────────────────────────────────────────────────────────────
       CONVERTISSEUR DE TEMPÉRATURES
       On recharge la valeur et les unités dans le formulaire
       et on relance l'affichage du résultat.
    ──────────────────────────────────────────────────────────── */
    navigate('temp');

    if (h.meta && h.meta.value !== undefined) {
      document.getElementById('temp-input').value = h.meta.value;
      document.getElementById('temp-from').value  = h.meta.from;
      document.getElementById('temp-to').value    = h.meta.to;
    } else {
      // Fallback : parser l'expression "100 °C → °F"
      var m2 = h.expr.match(/^([-\d.]+)\s+([^\s]+)\s*(?:→|->)\s*(.+)$/);
      if (m2) {
        document.getElementById('temp-input').value = parseFloat(m2[1]);
        var fc = labelToTempCode(m2[2]);
        var tc = labelToTempCode(m2[3]);
        if (fc) document.getElementById('temp-from').value = fc;
        if (tc) document.getElementById('temp-to').value   = tc;
      }
    }
    // Afficher le résultat sans enregistrer dans l'historique
    displayTempResult();
    flashElement('temp-result-box');
  }
}

/* Convertit un label température en code interne */
function labelToTempCode(label) {
  var map = {'°C':'C','°F':'F','K':'K','°R':'R','°Ré':'Re','°N':'N','°Rø':'Ro','°De':'De'};
  return map[(label || '').trim()] || null;
}

/* Flash de l'écran calculatrice */
function flashCalcDisplay() {
  var el = document.querySelector('.calc-display');
  if (!el) return;
  el.classList.add('flash-reload');
  setTimeout(function() { el.classList.remove('flash-reload'); }, 700);
}

/* Flash d'un élément quelconque */
function flashElement(id) {
  var el = document.getElementById(id);
  if (!el) return;
  el.classList.add('flash-reload');
  setTimeout(function() { el.classList.remove('flash-reload'); }, 700);
}


/* ================================================================
   RENDU DES HISTORIQUES LOCAUX
================================================================ */
function renderAllHistories() {
  renderHistoryFor('history-list',       'calc');
  renderHistoryFor('history-list-devis', 'devis');
  renderHistoryFor('history-list-temp',  'temp');
}

function renderHistoryFor(listId, type) {
  var list = document.getElementById(listId);
  if (!list) return;
  var items = globalHistory.filter(function(h) { return h.type === type; });

  if (!items.length) {
    list.innerHTML = '<div class="hist-empty">Aucune entrée pour l\'instant.</div>';
    return;
  }

  var hints = {
    calc:  '👆 Cliquer pour recharger dans la calculatrice',
    devis: '👆 Cliquer pour recharger dans le convertisseur',
    temp:  '👆 Cliquer pour recharger dans le convertisseur'
  };

  list.innerHTML = items.map(function(h) {
    return '<div class="history-item clickable" title="' + hints[type] + '" onclick="reloadEntry(' + h.id + ')">'
      + '<div class="hi-left">'
      + '<span class="h-expr">' + escapeHtml(h.expr) + '</span>'
      + '<span class="h-result">= ' + escapeHtml(h.result) + '</span>'
      + '</div>'
      + '<div class="hi-right">'
      + '<small class="h-time">' + (h.time || '') + '</small>'
      + '<button class="hi-edit" title="Modifier" onclick="event.stopPropagation();openEditModal(' + h.id + ')">✏️</button>'
      + '<button class="hi-del"  title="Supprimer" onclick="event.stopPropagation();deleteHistoryEntry(' + h.id + ')">🗑</button>'
      + '</div>'
      + '</div>';
  }).join('');
}


/* ================================================================
   RENDU DE L'HISTORIQUE GLOBAL
================================================================ */
function setGhFilter(filter) {
  ghCurrentFilter = filter;
  document.querySelectorAll('.gh-filter').forEach(function(b) {
    b.classList.toggle('active', b.dataset.filter === filter);
  });
  renderGlobalHistory();
}

function renderGlobalHistory() {
  var list = document.getElementById('gh-list');
  if (!list) return;

  var search = (document.getElementById('gh-search') ? document.getElementById('gh-search').value : '').toLowerCase();

  var items = globalHistory.filter(function(h) {
    var matchType   = ghCurrentFilter === 'all' || h.type === ghCurrentFilter;
    var matchSearch = !search || h.expr.toLowerCase().includes(search) || h.result.toLowerCase().includes(search);
    return matchType && matchSearch;
  });

  if (!items.length) {
    list.innerHTML = '<div class="gh-empty">📭 Aucune entrée' + (search ? ' pour cette recherche' : '') + '.</div>';
    return;
  }

  var typeLabel = { calc:'🧮 Calcul', devis:'💱 Devise', temp:'🌡️ Temp' };
  var typeHint  = {
    calc:  'Cliquer → recharger dans la Calculatrice',
    devis: 'Cliquer → recharger dans les Devises',
    temp:  'Cliquer → recharger dans les Températures'
  };

  list.innerHTML = items.map(function(h) {
    var edited = h.edited ? '<span class="gh-edited">✏️ modifié</span>' : '';
    return '<div class="gh-item" onclick="reloadEntry(' + h.id + ')" title="' + (typeHint[h.type] || '') + '">'
      + '<span class="gh-badge ' + h.type + '">' + (typeLabel[h.type] || h.type) + '</span>'
      + '<div class="gh-content">'
      + '<div class="gh-expr">' + escapeHtml(h.expr) + '</div>'
      + '<div class="gh-result">= ' + escapeHtml(h.result) + ' ' + edited + '</div>'
      + '<div class="gh-time">' + (h.date || '') + ' à ' + (h.time || '') + '</div>'
      + '</div>'
      + '<div class="gh-actions" onclick="event.stopPropagation()">'
      + '<button class="gh-btn" onclick="reloadEntry(' + h.id + ')">🔄 Ouvrir</button>'
      + '<button class="gh-btn" onclick="openEditModal(' + h.id + ')">✏️ Modifier</button>'
      + '<button class="gh-btn delete" onclick="deleteHistoryEntry(' + h.id + ')">🗑 Suppr.</button>'
      + '</div>'
      + '</div>';
  }).join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}


/* ================================================================
   CALCULATRICE — ÉTAT
================================================================ */
var calcState = {
  exprStr:    '',
  rawExpr:    '',
  display:    '0',
  hasResult:  false,
  lastOp:     false,
  parenCount: 0
};

function updateCalcDisplay() {
  var topEl    = document.getElementById('calc-expr');
  var bottomEl = document.getElementById('calc-result');
  topEl.textContent    = calcState.exprStr || '\u00a0';
  bottomEl.textContent = calcState.display;
  var isErr = String(calcState.display).startsWith('Err') ||
              ['Impossible','Pas de racine réelle (Δ<0)','Pas de racines réelles'].includes(calcState.display);
  bottomEl.className = 'calc-result' + (isErr ? ' error' : '');
}

function cleanNum(str) {
  return parseFloat(String(str).replace(/[\u00A0\u202F\s]/g,'').replace(',','.'));
}
function getCurrentValue() {
  if (calcState.hasResult) return cleanNum(calcState.display);
  try { return evalExpr(calcState.rawExpr); } catch(e) { return cleanNum(calcState.display); }
}
function evalExpr(expr) {
  var e = String(expr)
    .replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/–/g,'-');
  var opens  = (e.match(/\(/g)||[]).length;
  var closes = (e.match(/\)/g)||[]).length;
  for (var i=0; i<opens-closes; i++) e += ')';
  e = e.replace(/[\+\-\*\/]$/,'');
  if (!e) throw new Error('vide');
  return Function('"use strict";return(' + e + ')')();
}
function formatNumber(n) {
  var d   = settings.decimals || 4;
  var fmt = settings.numFormat || 'fr-FR';
  if (isNaN(n) || !isFinite(n)) return 'Erreur';
  if (Number.isInteger(n) && Math.abs(n) < 1e15)
    return settings.separator ? n.toLocaleString(fmt) : String(n);
  if (Math.abs(n) >= 1e15 || (Math.abs(n) < 1e-6 && n !== 0)) return n.toExponential(6);
  return parseFloat(n.toPrecision(12)).toLocaleString(fmt, { maximumFractionDigits: parseInt(d) });
}


/* ================================================================
   SAISIE CALCULATRICE
================================================================ */
function calcInput(val) {
  if (settings.haptic && navigator.vibrate) navigator.vibrate(10);

  var ops    = ['+', '−', '×', '÷'];
  var rawMap = { '+':'+', '−':'-', '×':'*', '÷':'/' };

  // PI
  if (val === 'π') {
    if (calcState.hasResult) { calcState.exprStr=''; calcState.rawExpr=''; calcState.hasResult=false; }
    calcState.exprStr += 'π';
    calcState.rawExpr += '3.14159265358979';
    calcState.display  = calcState.exprStr;
    calcState.lastOp   = false;
    updateCalcDisplay(); return;
  }

  // Parenthèse intelligente
  if (val === '( )') {
    if (calcState.hasResult) { calcState.exprStr=''; calcState.rawExpr=''; calcState.hasResult=false; calcState.parenCount=0; }
    if (calcState.parenCount === 0 || calcState.lastOp) {
      calcState.exprStr += '('; calcState.rawExpr += '('; calcState.parenCount++;
    } else {
      calcState.exprStr += ')'; calcState.rawExpr += ')'; calcState.parenCount--;
    }
    calcState.display = calcState.exprStr || '0'; calcState.lastOp = false;
    updateCalcDisplay(); return;
  }

  // Opérateur
  if (ops.includes(val)) {
    var rawOp = rawMap[val] || val;
    if (calcState.hasResult) {
      // Continuer à partir du résultat affiché
      calcState.exprStr   = calcState.display + val;
      calcState.rawExpr   = String(cleanNum(calcState.display)) + rawOp;
      calcState.hasResult = false;
    } else if (calcState.exprStr === '') {
      calcState.exprStr = '0' + val; calcState.rawExpr = '0' + rawOp;
    } else if (ops.some(function(o){ return calcState.exprStr.endsWith(o); })) {
      calcState.exprStr = calcState.exprStr.slice(0,-1) + val;
      calcState.rawExpr = calcState.rawExpr.slice(0,-1) + rawOp;
    } else {
      calcState.exprStr += val; calcState.rawExpr += rawOp;
    }
    calcState.display = calcState.exprStr; calcState.lastOp = true;
    updateCalcDisplay(); return;
  }

  // Point décimal
  if (val === '.') {
    if (calcState.hasResult) { calcState.exprStr='0'; calcState.rawExpr='0'; calcState.hasResult=false; }
    var parts = calcState.rawExpr.split(/[\+\-\*\/\(]/);
    if (parts[parts.length-1].includes('.')) return;
  }

  // Chiffre → si hasResult, on efface et on repart (sauf si opérateur avant)
  if (calcState.hasResult) {
    calcState.exprStr=''; calcState.rawExpr=''; calcState.hasResult=false; calcState.parenCount=0;
  }

  if (calcState.rawExpr === '' && val === '0') {
    calcState.display = '0'; updateCalcDisplay(); return;
  }
  if ((calcState.rawExpr === '0' || calcState.rawExpr === '') && val !== '.') {
    calcState.exprStr = val; calcState.rawExpr = val;
    calcState.display = val; calcState.lastOp = false;
    updateCalcDisplay(); return;
  }

  calcState.exprStr += val; calcState.rawExpr += val;
  calcState.display  = calcState.exprStr; calcState.lastOp = false;
  updateCalcDisplay();
}

function calcClear() {
  calcState = { exprStr:'', rawExpr:'', display:'0', hasResult:false, lastOp:false, parenCount:0 };
  updateCalcDisplay();
}

function calcDel() {
  if (calcState.hasResult) { calcClear(); return; }
  if (calcState.exprStr.endsWith('π')) {
    calcState.exprStr = calcState.exprStr.slice(0,-1);
    calcState.rawExpr = calcState.rawExpr.slice(0,-16);
  } else {
    var last = calcState.exprStr.slice(-1);
    if (last === '(') calcState.parenCount = Math.max(0, calcState.parenCount-1);
    if (last === ')') calcState.parenCount++;
    calcState.exprStr = calcState.exprStr.slice(0,-1);
    calcState.rawExpr = calcState.rawExpr.slice(0,-1);
  }
  calcState.display = calcState.exprStr || '0'; calcState.lastOp = false;
  updateCalcDisplay();
}

function calcPercent() {
  try {
    var val = evalExpr(calcState.rawExpr || '0') / 100;
    var fmt = formatNumber(val);
    calcState.exprStr   = (calcState.exprStr || '0') + '%';
    calcState.rawExpr   = String(val);
    calcState.display   = fmt;
    calcState.hasResult = true;
    updateCalcDisplay();
  } catch(e) {}
}

function calcEquals() {
  if (!calcState.rawExpr) return;
  try {
    var raw    = evalExpr(calcState.rawExpr);
    var result = formatNumber(raw);
    var expr   = calcState.exprStr || calcState.rawExpr;
    addHistory({
      type:    'calc',
      expr:    expr + ' =',
      result:  result,
      exprStr: expr,
      rawExpr: String(raw)
    });
    calcState.exprStr   = expr + ' =';
    calcState.display   = result;
    calcState.rawExpr   = String(raw);
    calcState.hasResult = true;
    calcState.lastOp    = false;
    updateCalcDisplay();
  } catch(e) {
    calcState.display='Erreur'; calcState.exprStr=''; calcState.rawExpr=''; calcState.hasResult=false;
    updateCalcDisplay();
  }
}

function calcSmartParen() { calcInput('( )'); }


/* ================================================================
   FONCTIONS SCIENTIFIQUES
================================================================ */
function calcSquareRoot() {
  var val = getCurrentValue();
  if (isNaN(val)) { _sciErr(); return; }
  if (val < 0)    { _sciErr('√ d\'un négatif'); return; }
  var res = Math.sqrt(val); var result = formatNumber(res);
  var src = calcState.hasResult ? calcState.display : (calcState.exprStr || String(val));
  calcState.exprStr='√('+src+')'; calcState.rawExpr=String(res);
  calcState.display=result; calcState.hasResult=true; calcState.lastOp=false;
  addHistory({ type:'calc', expr:'√('+val+')', result:result, exprStr:'√('+val+')', rawExpr:String(res) });
  updateCalcDisplay();
}

function calcSquare() {
  var val = getCurrentValue();
  if (isNaN(val)) { _sciErr(); return; }
  var res = Math.pow(val,2); var result = formatNumber(res);
  var src = calcState.hasResult ? calcState.display : (calcState.exprStr || String(val));
  calcState.exprStr='('+src+')²'; calcState.rawExpr=String(res);
  calcState.display=result; calcState.hasResult=true; calcState.lastOp=false;
  addHistory({ type:'calc', expr:'('+val+')²', result:result, exprStr:'('+val+')²', rawExpr:String(res) });
  updateCalcDisplay();
}

function calcFactorial() {
  var val = getCurrentValue(); var n = Math.round(val);
  if (isNaN(n)||n<0) { _sciErr(); return; }
  if (n>170)          { _sciErr('> 170'); return; }
  var res=1; for(var i=2;i<=n;i++) res*=i;
  var result = formatNumber(res);
  var src = calcState.hasResult ? calcState.display : (calcState.exprStr || String(val));
  calcState.exprStr='('+src+')!'; calcState.rawExpr=String(res);
  calcState.display=result; calcState.hasResult=true; calcState.lastOp=false;
  addHistory({ type:'calc', expr:n+'!', result:result, exprStr:n+'!', rawExpr:String(res) });
  updateCalcDisplay();
}

function _sciErr(msg) {
  calcState.display = msg ? 'Err: '+msg : 'Erreur';
  calcState.exprStr=''; calcState.rawExpr=''; calcState.hasResult=false;
  updateCalcDisplay();
}

function _showEqResult(expr, result) {
  calcState.exprStr=expr; calcState.display=result;
  calcState.rawExpr=''; calcState.hasResult=true;
  addHistory({ type:'calc', expr:expr, result:result, exprStr:expr, rawExpr:'' });
  updateCalcDisplay();
}


/* ================================================================
   MODAL ÉQUATIONS
================================================================ */
function openEquationModal()  { document.getElementById('eq-modal').classList.add('open'); }
function closeEquationModal() { document.getElementById('eq-modal').classList.remove('open'); }

function solveDegree1() {
  var a=parseFloat(prompt('a (ax+b=0):')), b=parseFloat(prompt('b:'));
  if (isNaN(a)||isNaN(b)) { _sciErr(); return; }
  var r = a===0 ? (b===0?'∞ solutions':'Impossible') : 'x = '+parseFloat((-b/a).toFixed(6));
  _showEqResult(a+'x+'+b+'=0', r);
}
function solveDegree2() {
  var a=parseFloat(prompt('a (ax²+bx+c=0):')), b=parseFloat(prompt('b:')), c=parseFloat(prompt('c:'));
  if (isNaN(a)||isNaN(b)||isNaN(c)) { _sciErr(); return; }
  var d=b*b-4*a*c, r;
  if(d<0) r='Pas de racine réelle (Δ<0)';
  else if(d===0) r='x = '+parseFloat((-b/(2*a)).toFixed(6));
  else { var x1=(-b-Math.sqrt(d))/(2*a), x2=(-b+Math.sqrt(d))/(2*a);
    r='x₁='+x1.toFixed(4)+'  x₂='+x2.toFixed(4); }
  _showEqResult(a+'x²+'+b+'x+'+c+'=0', r);
}
function solveDegree3() {
  var a=parseFloat(prompt('a (ax³+bx²+cx+d=0):')), b=parseFloat(prompt('b:')),
      c=parseFloat(prompt('c:')), d=parseFloat(prompt('d:'));
  if(isNaN(a)||isNaN(b)||isNaN(c)||isNaN(d)){_sciErr();return;}
  var expr=a+'x³+'+b+'x²+'+c+'x+'+d+'=0', r;
  if(a===0){
    if(b===0){r=c===0?(d===0?'∞ solutions':'Impossible'):'x = '+(-d/c).toFixed(6);}
    else{var dd=c*c-4*b*d;
      if(dd<0)r='Pas de racine réelle (Δ<0)';
      else if(dd===0)r='x = '+(-c/(2*b)).toFixed(6);
      else{var x1=(-c-Math.sqrt(dd))/(2*b),x2=(-c+Math.sqrt(dd))/(2*b);r='x₁='+x1.toFixed(4)+'  x₂='+x2.toFixed(4);}
    }
  } else {
    b/=a;c/=a;d/=a;
    var p=c-b*b/3,q=2*b*b*b/27-b*c/3+d,delta=q*q/4+p*p*p/27;
    if(delta>0){var u=Math.cbrt(-q/2+Math.sqrt(delta)),v=Math.cbrt(-q/2-Math.sqrt(delta));r='x = '+(u+v-b/3).toFixed(4);}
    else if(delta===0){var x1a=p?3*q/p-b/3:-b/3,x2a=-3*q/(2*(p||1))-b/3;r='x₁='+x1a.toFixed(4)+'  x₂='+x2a.toFixed(4);}
    else{var rr=Math.sqrt(-p*p*p/27),phi=Math.acos(Math.max(-1,Math.min(1,-q/(2*rr))));
      var xa=2*Math.cbrt(rr)*Math.cos(phi/3)-b/3;
      var xb=2*Math.cbrt(rr)*Math.cos((phi+2*Math.PI)/3)-b/3;
      var xc=2*Math.cbrt(rr)*Math.cos((phi+4*Math.PI)/3)-b/3;
      r='x₁='+xa.toFixed(3)+'  x₂='+xb.toFixed(3)+'  x₃='+xc.toFixed(3);}
  }
  _showEqResult(expr, r);
}
function solveDegree4() {
  var a=parseFloat(prompt('a (ax⁴+bx²+c=0):')), b=parseFloat(prompt('b:')), c=parseFloat(prompt('c:'));
  if(isNaN(a)||isNaN(b)||isNaN(c)){_sciErr();return;}
  var d=b*b-4*a*c, r;
  if(d<0){r='Pas de racines réelles';}
  else{var X1=(-b+Math.sqrt(d))/(2*a),X2=(-b-Math.sqrt(d))/(2*a),sols=[];
    if(X1>=0){sols.push('+'+Math.sqrt(X1).toFixed(4));sols.push('-'+Math.sqrt(X1).toFixed(4));}
    if(X2>=0&&Math.abs(X2-X1)>1e-10){sols.push('+'+Math.sqrt(X2).toFixed(4));sols.push('-'+Math.sqrt(X2).toFixed(4));}
    r=sols.length?'x = '+sols.join('  ;  '):'Pas de racines réelles';}
  _showEqResult(a+'x⁴+'+b+'x²+'+c+'=0', r);
}


/* ================================================================
   CLAVIER PHYSIQUE (calculatrice uniquement)
================================================================ */
document.addEventListener('keydown', function(e) {
  var page = document.getElementById('page-calc');
  if (!page || !page.classList.contains('active')) return;
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if (e.key >= '0' && e.key <= '9') { calcInput(e.key); return; }
  if (e.key === '+')  { calcInput('+'); return; }
  if (e.key === '-')  { calcInput('−'); return; }
  if (e.key === '*')  { calcInput('×'); return; }
  if (e.key === '/') { e.preventDefault(); calcInput('÷'); return; }
  if (e.key === '.')  { calcInput('.'); return; }
  if (e.key === 'Enter' || e.key === '=') { calcEquals(); return; }
  if (e.key === 'Backspace') { calcDel(); return; }
  if (e.key === 'Escape' || e.key.toLowerCase() === 'c') { calcClear(); return; }
  if (e.key === '%')  { calcPercent(); return; }
  if (e.key === '(') {
    calcState.exprStr+='('; calcState.rawExpr+='('; calcState.parenCount++;
    calcState.display=calcState.exprStr; updateCalcDisplay(); return;
  }
  if (e.key === ')' && calcState.parenCount>0) {
    calcState.exprStr+=')'; calcState.rawExpr+=')'; calcState.parenCount--;
    calcState.display=calcState.exprStr; updateCalcDisplay(); return;
  }
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') { closeEquationModal(); closeEditModal(); }
});


/* ================================================================
   CONVERTISSEUR DE DEVISES
================================================================ */
var CURRENCIES = [
  {code:'XOF',name:'Franc CFA BCEAO (XOF)',flag:'🇨🇮',rate:655.957},
  {code:'XAF',name:'Franc CFA BEAC (XAF)', flag:'🇨🇲',rate:655.957},
  {code:'EUR',name:'Euro (EUR)',            flag:'🇪🇺',rate:1},
  {code:'USD',name:'Dollar US (USD)',       flag:'🇺🇸',rate:1.085},
  {code:'GBP',name:'Livre Sterling (GBP)', flag:'🇬🇧',rate:0.857},
  {code:'JPY',name:'Yen Japonais (JPY)',   flag:'🇯🇵',rate:163.5},
  {code:'CAD',name:'Dollar Canadien (CAD)',flag:'🇨🇦',rate:1.475},
  {code:'CHF',name:'Franc Suisse (CHF)',   flag:'🇨🇭',rate:0.975},
  {code:'MAD',name:'Dirham Marocain (MAD)',flag:'🇲🇦',rate:10.82},
  {code:'DZD',name:'Dinar Algérien (DZD)', flag:'🇩🇿',rate:145.8},
  {code:'TND',name:'Dinar Tunisien (TND)', flag:'🇹🇳',rate:3.37},
  {code:'EGP',name:'Livre Égyptienne (EGP)',flag:'🇪🇬',rate:51.2},
  {code:'NGN',name:'Naira Nigérian (NGN)', flag:'🇳🇬',rate:1730},
  {code:'GHS',name:'Cedi Ghanéen (GHS)',   flag:'🇬🇭',rate:13.65},
  {code:'INR',name:'Roupie Indienne (INR)',flag:'🇮🇳',rate:90.5},
  {code:'CNY',name:'Yuan Chinois (CNY)',   flag:'🇨🇳',rate:7.86},
  {code:'SAR',name:'Riyal Saoudien (SAR)',flag:'🇸🇦',rate:4.07},
  {code:'AED',name:'Dirham Émirats (AED)',flag:'🇦🇪',rate:3.986},
  {code:'BRL',name:'Réal Brésilien (BRL)',flag:'🇧🇷',rate:5.35},
  {code:'MXN',name:'Peso Mexicain (MXN)', flag:'🇲🇽',rate:18.45},
  {code:'ZAR',name:'Rand Sud-Africain (ZAR)',flag:'🇿🇦',rate:19.8},
  {code:'KES',name:'Shilling Kényan (KES)',flag:'🇰🇪',rate:140.5},
  {code:'RUB',name:'Rouble Russe (RUB)',  flag:'🇷🇺',rate:99.7},
  {code:'TRY',name:'Livre Turque (TRY)',  flag:'🇹🇷',rate:35.2},
];

function initCurrencySelects() {
  var fromSel = document.getElementById('devis-from');
  var toSel   = document.getElementById('devis-to');
  if (!fromSel || !toSel) return;
  CURRENCIES.forEach(function(c) {
    fromSel.add(new Option(c.flag+' '+c.name, c.code));
    toSel.add(  new Option(c.flag+' '+c.name, c.code));
  });
  fromSel.value = settings.defaultFrom || 'XOF';
  toSel.value   = settings.defaultTo   || 'EUR';
}

function getRate(code) {
  var c = CURRENCIES.find(function(x){ return x.code===code; });
  return c ? c.rate : 1;
}

/* Calcule et affiche le résultat — utilisé par convertCurrency ET reloadEntry */
function displayCurrencyResult() {
  var amount = parseFloat(document.getElementById('devis-amount').value);
  var from   = document.getElementById('devis-from').value;
  var to     = document.getElementById('devis-to').value;
  if (isNaN(amount) || amount < 0) return false;

  var result    = (amount / getRate(from)) * getRate(to);
  var fmt       = settings.numFormat || 'fr-FR';
  var formatted = result.toLocaleString(fmt, { minimumFractionDigits:2, maximumFractionDigits:4 });
  var unitRate  = (getRate(to)/getRate(from)).toLocaleString(fmt, { minimumFractionDigits:4, maximumFractionDigits:6 });

  document.getElementById('devis-result-val').textContent = formatted+' '+to;
  document.getElementById('devis-result-sub').textContent =
    amount.toLocaleString(fmt)+' '+from+' = '+formatted+' '+to;
  var rateEl = document.getElementById('devis-rate');
  rateEl.textContent   = 'Taux : 1 '+from+' = '+unitRate+' '+to;
  rateEl.style.display = 'block';
  document.getElementById('devis-result').classList.add('show');
  return { amount:amount, from:from, to:to, formatted:formatted };
}

/* Appelée par le bouton Convertir → affiche + enregistre */
function convertCurrency() {
  var amount = parseFloat(document.getElementById('devis-amount').value);
  var from   = document.getElementById('devis-from').value;
  var to     = document.getElementById('devis-to').value;
  if (isNaN(amount) || amount < 0) { alert('Montant invalide.'); return; }

  var r = displayCurrencyResult();
  if (!r) return;

  var fmt = settings.numFormat || 'fr-FR';
  addHistory({
    type:   'devis',
    expr:   amount.toLocaleString(fmt)+' '+from+' → '+to,
    result: r.formatted+' '+to,
    meta:   { amount:amount, from:from, to:to }
  });
}

function swapCurrencies() {
  var f=document.getElementById('devis-from'), t=document.getElementById('devis-to');
  var tmp=f.value; f.value=t.value; t.value=tmp;
  document.getElementById('devis-result').classList.remove('show');
  document.getElementById('devis-rate').style.display='none';
}

function quickConvert(from, to) {
  document.getElementById('devis-from').value  = from;
  document.getElementById('devis-to').value    = to;
  document.getElementById('devis-amount').value= '1000';
  convertCurrency();
}


/* ================================================================
   CONVERTISSEUR DE TEMPÉRATURE
================================================================ */
var TEMP_UNITS = {
  C:  {label:'°C', name:'Celsius',    toCelsius:function(v){return v;},              fromCelsius:function(c){return c;}},
  F:  {label:'°F', name:'Fahrenheit', toCelsius:function(v){return (v-32)*5/9;},     fromCelsius:function(c){return c*9/5+32;}},
  K:  {label:'K',  name:'Kelvin',     toCelsius:function(v){return v-273.15;},       fromCelsius:function(c){return c+273.15;}},
  R:  {label:'°R', name:'Rankine',    toCelsius:function(v){return (v-491.67)*5/9;}, fromCelsius:function(c){return (c+273.15)*9/5;}},
  Re: {label:'°Ré',name:'Réaumur',    toCelsius:function(v){return v*5/4;},          fromCelsius:function(c){return c*4/5;}},
  N:  {label:'°N', name:'Newton',     toCelsius:function(v){return v*100/33;},       fromCelsius:function(c){return c*33/100;}},
  Ro: {label:'°Rø',name:'Rømer',      toCelsius:function(v){return (v-7.5)*40/21;},  fromCelsius:function(c){return c*21/40+7.5;}},
  De: {label:'°De',name:'Delisle',    toCelsius:function(v){return 100-v*2/3;},      fromCelsius:function(c){return (100-c)*3/2;}}
};

/* Calcule et affiche le résultat — utilisé par convertTemp ET reloadEntry */
function displayTempResult() {
  var val      = parseFloat(document.getElementById('temp-input').value);
  var fromUnit = document.getElementById('temp-from').value;
  var toUnit   = document.getElementById('temp-to').value;
  if (isNaN(val)) return false;

  var celsius   = TEMP_UNITS[fromUnit].toCelsius(val);
  var result    = parseFloat(TEMP_UNITS[toUnit].fromCelsius(celsius).toFixed(4));
  var fmt       = settings.numFormat || 'fr-FR';
  var fromLabel = TEMP_UNITS[fromUnit];
  var toLabel   = TEMP_UNITS[toUnit];
  var resultStr = result.toLocaleString(fmt)+' '+toLabel.label;

  document.getElementById('temp-result-val').textContent = resultStr;
  document.getElementById('temp-result-sub').textContent = val+' '+fromLabel.label+' = '+resultStr;
  document.getElementById('temp-result-box').classList.add('show');

  document.getElementById('temp-all-results').innerHTML =
    Object.entries(TEMP_UNITS).map(function(entry) {
      var code=entry[0], unit=entry[1];
      var conv = parseFloat(unit.fromCelsius(celsius).toFixed(3));
      return '<div class="temp-unit-card'+(code===toUnit?' highlight':'')+'"><div class="temp-unit-name">'+unit.name+'</div><div class="temp-unit-val">'+conv.toLocaleString(fmt)+' '+unit.label+'</div></div>';
    }).join('');

  var pct = Math.min(100, Math.max(0, (celsius+50)/110*100));
  var gauge = document.getElementById('temp-gauge');
  gauge.style.display = 'block';
  document.getElementById('gauge-cursor').style.left = pct+'%';

  return { val:val, fromUnit:fromUnit, toUnit:toUnit, fromLabel:fromLabel, toLabel:toLabel, resultStr:resultStr };
}

/* Appelée par le bouton Convertir → affiche + enregistre */
function convertTemp() {
  var val = parseFloat(document.getElementById('temp-input').value);
  if (isNaN(val)) { alert('Valeur numérique requise.'); return; }

  var r = displayTempResult();
  if (!r) return;

  addHistory({
    type:   'temp',
    expr:   r.val+' '+r.fromLabel.label+' → '+r.toLabel.label,
    result: r.resultStr,
    meta:   { value:r.val, from:r.fromUnit, to:r.toUnit }
  });
}

function swapTemp() {
  var f=document.getElementById('temp-from'), t=document.getElementById('temp-to');
  var tmp=f.value; f.value=t.value; t.value=tmp;
  document.getElementById('temp-result-box').classList.remove('show');
  document.getElementById('temp-gauge').style.display='none';
  document.getElementById('temp-all-results').innerHTML='';
}


/* ================================================================
   MÉTÉO LOCALE
================================================================ */
function showWeatherError(msg) {
  var el = document.getElementById('weather-loading');
  el.innerHTML = msg+' <button onclick="fetchWeather()" style="margin-left:8px;padding:4px 10px;border-radius:6px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer;font-size:.85em;">🔄 Réessayer</button>';
  el.style.display = 'block';
  document.getElementById('weather-data').style.display = 'none';
}

function fetchWeather() {
  var loadEl = document.getElementById('weather-loading');
  loadEl.textContent = '📡 Récupération de la météo locale…';
  loadEl.style.display = 'block';
  document.getElementById('weather-data').style.display = 'none';
  if (!navigator.geolocation) { showWeatherError('📍 Géolocalisation non disponible.'); return; }
  navigator.geolocation.getCurrentPosition(function(pos) {
    var lat=pos.coords.latitude, lon=pos.coords.longitude;
    fetch('https://api.open-meteo.com/v1/forecast?latitude='+lat+'&longitude='+lon+'&current_weather=true&timezone=auto')
    .then(function(r){return r.json();})
    .then(function(data) {
      var w = data.current_weather;
      var city = lat.toFixed(2)+', '+lon.toFixed(2);
      fetch('https://nominatim.openstreetmap.org/reverse?lat='+lat+'&lon='+lon+'&format=json')
      .then(function(r){return r.json();})
      .then(function(geo){
        city = geo.address&&(geo.address.city||geo.address.town||geo.address.village) || city;
      }).catch(function(){})
      .finally(function(){
        document.getElementById('w-temp').textContent   = w.temperature+'°C / '+(w.temperature*9/5+32).toFixed(1)+'°F';
        document.getElementById('w-desc').textContent   = getWMODesc(w.weathercode);
        document.getElementById('w-loc').textContent    = '📍 '+city;
        document.getElementById('w-detail').textContent = 'Vent: '+w.windspeed+' km/h';
        loadEl.style.display = 'none';
        document.getElementById('weather-data').style.display = 'flex';
        // Préremplir la valeur sans enregistrer dans l'historique
        document.getElementById('temp-input').value = w.temperature;
        document.getElementById('temp-from').value  = 'C';
        displayTempResult();   // affiche SANS addHistory
      });
    })
    .catch(function(){ showWeatherError('⚠️ Météo indisponible.'); });
  }, function(){ showWeatherError('❌ Localisation refusée.'); }, {timeout:10000});
}

function getWMODesc(code) {
  var m={0:'Ciel dégagé',1:'Principalement dégagé',2:'Partiellement nuageux',3:'Couvert',
    45:'Brouillard',48:'Brouillard givrant',51:'Bruine légère',53:'Bruine modérée',55:'Bruine dense',
    61:'Pluie légère',63:'Pluie modérée',65:'Pluie forte',71:'Neige légère',73:'Neige modérée',
    75:'Neige forte',80:'Averses légères',81:'Averses modérées',82:'Averses violentes',
    95:'Orage',96:'Orage avec grêle',99:'Orage violent'};
  return m[code]||'Conditions variées';
}


/* ================================================================
   INITIALISATION
================================================================ */
document.addEventListener('DOMContentLoaded', function() {
  var savedTheme = localStorage.getItem('gp1-theme');
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  loadSettings();
  // Appliquer la langue sauvegardée
  if (settings.lang && TRANSLATIONS[settings.lang]) {
    currentLang = settings.lang;
  }
  applyTranslations();
  loadHistory();
  initCurrencySelects();
  updateCalcDisplay();
  renderAllHistories();
  var isDark = document.documentElement.dataset.theme === 'dark';
  document.querySelectorAll('#theme-pill').forEach(function(p) {
    p.classList.toggle('active', isDark);
  });
});
