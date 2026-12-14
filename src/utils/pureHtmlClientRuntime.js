import { buildPureHtmlIconHelpersJs } from './pureHtmlIcons.js';
import { buildPureHtmlTopicRuntimeJs } from './pureHtmlTopicRuntime.js';
import { buildPureHtmlViewsRuntimeJs } from './pureHtmlViewsRuntime.js';

export function buildPureHtmlClientRuntimeJs() {
  const iconJs = buildPureHtmlIconHelpersJs();
  const viewsJs = buildPureHtmlViewsRuntimeJs();
  const topicJs = buildPureHtmlTopicRuntimeJs();

  return `(function () {
    'use strict';

    var STORAGE_KEY = 'nssc-km-pure-html-patchara-v2';
    var seedNode = document.getElementById('km-seed-json');
    var SEED_BUNDLE = { state: {}, config: {}, curriculum: {}, driveFolders: {} };
    try {
      SEED_BUNDLE = JSON.parse((seedNode && seedNode.textContent) || '{}');
    } catch (e) {}

    var CONFIG = SEED_BUNDLE.config || {};
    var CURR = SEED_BUNDLE.curriculum || {};
    var DRIVE_FOLDERS_CFG = SEED_BUNDLE.driveFolders || {};

    var activeSection = 'home';
    var activeTopicId = '';
    var editingTopic = false;
    var mobileMenuOpen = false;
    var collapsedGroups = {};
    var activeConfirm = null;
    var activeLightbox = null;
    var toastTimer = null;

    var HASH_TO_SECTION = {
      '#home': 'home',
      '#dashboard': 'dashboard',
      '#dashboard2': 'dashboard2',
      '#profile-personal': 'profile-personal',
      '#profile-career': 'profile-career',
      '#profile-subjects': 'profile-subjects',
      '#profile-schedule': 'home-schedule',
      '#profile-workload': 'home-workload',
      '#drive-docs-images': 'drive-docs-images'
    };

    var PROFILE_MENU_ITEMS = [
      { section: 'profile-personal', href: '#profile-personal', label: 'ประวัติส่วนตัว' },
      { section: 'profile-career', href: '#profile-career', label: 'ประวัติการทำงาน' },
      { section: 'profile-subjects', href: '#profile-subjects', label: 'รายวิชาที่สอน' },
      { section: 'home-schedule', href: '#profile-schedule', label: 'ตารางสอน' },
      { section: 'home-workload', href: '#profile-workload', label: 'ภาระงาน' }
    ];

    function esc(v) {
      return String(v == null ? '' : v)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function safeUrl(raw) {
      var trimmed = String(raw || '').trim();
      if (!trimmed) return '';
      if (/^https?:\\/\\//i.test(trimmed) || /^mailto:/i.test(trimmed)) return trimmed;
      if (trimmed.indexOf('data:image/') === 0 || trimmed.indexOf('data:application/pdf') === 0) return trimmed;
      if (trimmed.charAt(0) === '/' || trimmed.indexOf('./') === 0 || trimmed.charAt(0) === '#') return trimmed;
      return '';
    }

    function cloneObj(o) {
      return JSON.parse(JSON.stringify(o || {}));
    }


    var S23105_TOPIC_IDS = {
      'syllabus-s22107-s23105': true,
      'd1-lesson-plan': true,
      'd1-supervision': true,
      'd4-curriculum': true,
      'd2-student-works': true,
      'd1-media': true,
      'd3-plc': true,
      'd1-research': true,
      'd3-pa': true,
      'd3-tsar': true
    };

    function hasTopicEvidence(topics, topicId, evId) {
      for (var i = 0; i < topics.length; i++) {
        if (topics[i].id === topicId && Array.isArray(topics[i].evidenceRows)) {
          var rows = topics[i].evidenceRows;
          for (var j = 0; j < rows.length; j++) {
            if (rows[j].id === evId) return true;
          }
        }
      }
      return false;
    }

    function upgradePersistedState(merged, seedState) {
      if (merged.seedRevision === 's23105-v1') return merged;
      var savedTopics = Array.isArray(merged.topics) ? merged.topics : [];
      var seedTopics = Array.isArray(seedState.topics) ? seedState.topics : [];
      var alreadyUpgraded =
        hasTopicEvidence(savedTopics, 'syllabus-s22107-s23105', 'ev-syl-3') &&
        hasTopicEvidence(savedTopics, 'd1-lesson-plan', 'ev-lp-3') &&
        hasTopicEvidence(savedTopics, 'd3-tsar', 'ev-tsar-pdf-4');

      if (alreadyUpgraded) {
        merged.seedRevision = 's23105-v1';
        return merged;
      }

      var seedTopicMap = {};
      for (var s = 0; s < seedTopics.length; s++) {
        seedTopicMap[seedTopics[s].id] = seedTopics[s];
      }

      merged.topics = savedTopics.map(function (topic) {
        if (!S23105_TOPIC_IDS[topic.id] || !seedTopicMap[topic.id]) return topic;
        var st = seedTopicMap[topic.id];
        var exEvs = Array.isArray(topic.evidenceRows) ? topic.evidenceRows : [];
        var exEvMap = {};
        var i;
        for (i = 0; i < exEvs.length; i++) exEvMap[exEvs[i].id] = exEvs[i];
        var seedEvIds = {};
        var mergedEvs = (st.evidenceRows || []).map(function (sev) {
          seedEvIds[sev.id] = true;
          return exEvMap[sev.id] || sev;
        });
        for (i = 0; i < exEvs.length; i++) {
          if (!seedEvIds[exEvs[i].id]) mergedEvs.push(exEvs[i]);
        }

        var exAtts = Array.isArray(topic.attachments) ? topic.attachments : [];
        var exAttMap = {};
        for (i = 0; i < exAtts.length; i++) exAttMap[exAtts[i].id] = exAtts[i];
        var seedAttIds = {};
        var mergedAtts = (st.attachments || []).map(function (satt) {
          seedAttIds[satt.id] = true;
          return exAttMap[satt.id] || satt;
        });
        for (i = 0; i < exAtts.length; i++) {
          if (!seedAttIds[exAtts[i].id]) mergedAtts.push(exAtts[i]);
        }

        return Object.assign({}, topic, {
          menuTitle: st.menuTitle,
          indicatorCode: st.indicatorCode,
          description: st.description,
          objectives: (st.objectives || []).slice(),
          evidenceRows: mergedEvs,
          attachments: mergedAtts,
          workspaceLinks: Object.assign({}, st.workspaceLinks || {}, topic.workspaceLinks || {}),
          studentOutcomes: st.studentOutcomes,
          studentMetrics: cloneObj(st.studentMetrics || []),
          reflection: st.reflection,
          improvementNotes: st.improvementNotes || topic.improvementNotes || '',
          nextSteps: st.nextSteps,
          updatedAt: st.updatedAt
        });
      });

      var seedSubs = (seedState.profile && seedState.profile.taughtSubjects) || [];
      var seedSub2 = null;
      for (var k = 0; k < seedSubs.length; k++) {
        if (seedSubs[k].id === 'sub-2') seedSub2 = seedSubs[k];
      }
      if (merged.profile && Array.isArray(merged.profile.taughtSubjects) && seedSub2) {
        merged.profile.taughtSubjects = merged.profile.taughtSubjects.map(function (sub) {
          if (sub.id === 'sub-2' && String(sub.semester || '').indexOf('ร่วมสอน') === -1) {
            return cloneObj(seedSub2);
          }
          return sub;
        });
      }

      var seedWls = seedState.workload || [];
      var seedWl1 = null;
      for (var w = 0; w < seedWls.length; w++) {
        if (seedWls[w].id === 'wl-1') seedWl1 = seedWls[w];
      }
      if (Array.isArray(merged.workload) && seedWl1) {
        merged.workload = merged.workload.map(function (item) {
          if (item.id === 'wl-1' && String(item.taskTitle || '').indexOf('ส23105') === -1) {
            return cloneObj(seedWl1);
          }
          return item;
        });
      }

      merged.seedRevision = 's23105-v1';
      return merged;
    }

    var MEM_STORE = {};

    function safeGetStore(k) {
      try {
        if (typeof localStorage !== 'undefined') {
          var v = localStorage.getItem(k);
          if (v !== null) return v;
        }
      } catch (e) {}
      return Object.prototype.hasOwnProperty.call(MEM_STORE, k) ? MEM_STORE[k] : null;
    }

    function safeSetStore(k, v) {
      var str = String(v == null ? '' : v);
      MEM_STORE[k] = str;
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(k, str);
        }
      } catch (e) {}
    }

    function loadInitialState() {
      var seedState = cloneObj(SEED_BUNDLE.state || {});
      seedState.seedRevision = 's23105-v1';
      try {
        var raw = safeGetStore(STORAGE_KEY);
        if (raw) {
          var saved = JSON.parse(raw);
          if (saved && typeof saved === 'object' && Array.isArray(saved.topics) && saved.topics.length > 0) {
            var merged = cloneObj(seedState);
            merged.seedRevision = saved.seedRevision || '';
            if (saved.profile) merged.profile = Object.assign({}, seedState.profile || {}, saved.profile);
            if (Array.isArray(saved.categories) && saved.categories.length > 0) merged.categories = saved.categories;
            if (Array.isArray(saved.topics)) merged.topics = saved.topics;
            if (Array.isArray(saved.schedule)) merged.schedule = saved.schedule;
            if (Array.isArray(saved.workload)) merged.workload = saved.workload;
            return upgradePersistedState(merged, seedState);
          }
        }
      } catch (e) {}
      return seedState;
    }

    var gasParamNode = document.getElementById('km-gas-params');
    var GAS_PARAMS = {};
    try {
      GAS_PARAMS = JSON.parse((gasParamNode && gasParamNode.textContent) || '{}');
    } catch (e) {}

    var searchObj = (typeof window !== 'undefined' && window.location && window.location.search)
      ? new URLSearchParams(window.location.search)
      : null;

    function readQueryParam() {
      for (var i = 0; i < arguments.length; i++) {
        var name = arguments[i];
        if (searchObj) {
          var v = searchObj.get(name);
          if (v !== null && String(v).trim() !== '') return String(v).trim();
        }
        if (GAS_PARAMS && GAS_PARAMS[name] !== undefined && GAS_PARAMS[name] !== null && String(GAS_PARAMS[name]).trim() !== '') {
          return String(GAS_PARAMS[name]).trim();
        }
      }
      return '';
    }

    var rawEmbedParam = readQueryParam('embed', 'embedMode').toLowerCase();
    var isEmbedMode = Boolean(CONFIG.contentOnly) || rawEmbedParam === '1' || rawEmbedParam === 'true' || rawEmbedParam === 'yes' || rawEmbedParam === 'on';
    var rawTabParam = (readQueryParam('tab') || String(CONFIG.initialDriveTab || '')).toLowerCase();
    var initialDriveTab = (rawTabParam === 'part2' || rawTabParam === 'photos' || rawTabParam === 'images' || rawTabParam === 'config2') ? 'part2' : 'part1';
    var initialDriveQuery = readQueryParam('q', 'search').slice(0, 120);
    var initialFolderParam = readQueryParam('folder', 'folderId');
    var rawApiParam = readQueryParam('api', 'scriptUrl');
    var initialApiUrl = '';
    if (rawApiParam) {
      try {
        var parsedApi = new URL(rawApiParam);
        if (
          parsedApi.protocol === 'https:' &&
          parsedApi.hostname === 'script.google.com' &&
          parsedApi.pathname.indexOf('/macros/') === 0 &&
          (parsedApi.pathname.slice(-5) === '/exec' || parsedApi.pathname.slice(-4) === '/dev')
        ) {
          initialApiUrl = parsedApi.toString();
        }
      } catch (e) {}
    }

    var SECTION_ALIASES = {
      'home': 'home',
      'dashboard': 'dashboard',
      'dashboard2': 'dashboard2',
      'profile-personal': 'profile-personal',
      'personal': 'profile-personal',
      'profile-career': 'profile-career',
      'career': 'profile-career',
      'profile-subjects': 'profile-subjects',
      'subjects': 'profile-subjects',
      'home-schedule': 'home-schedule',
      'profile-schedule': 'home-schedule',
      'schedule': 'home-schedule',
      'home-workload': 'home-workload',
      'profile-workload': 'home-workload',
      'workload': 'home-workload',
      'drive-docs-images': 'drive-docs-images',
      'drive': 'drive-docs-images',
      'docs': 'drive-docs-images',
      'images': 'drive-docs-images'
    };

    var state = loadInitialState();
    activeTopicId = (state.topics && state.topics[0] && state.topics[0].id) || 'syllabus-s22107-s23105';
    var reqTopic = readQueryParam('topic', 't') || String(CONFIG.initialTopicId || '').trim();
    var matchedTopic = reqTopic ? (state.topics || []).find(function (tp) { return tp.id === reqTopic; }) : null;
    if (matchedTopic) {
      activeTopicId = matchedTopic.id;
      activeSection = 'topic-view';
    } else {
      var reqPage = (readQueryParam('page', 'p', 'section', 'view') || String(CONFIG.initialSection || '').trim()).toLowerCase();
      if (reqPage && SECTION_ALIASES[reqPage]) {
        activeSection = SECTION_ALIASES[reqPage];
      } else if (typeof window !== 'undefined' && window.location && window.location.hash && HASH_TO_SECTION[window.location.hash]) {
        activeSection = HASH_TO_SECTION[window.location.hash];
      }
    }

    function persistLocal() {
      try {
        safeSetStore(STORAGE_KEY, JSON.stringify({
          seedRevision: state.seedRevision || 's23105-v1',
          profile: state.profile,
          categories: state.categories,
          topics: state.topics,
          schedule: state.schedule,
          workload: state.workload
        }));
      } catch (e) {}
    }

    function showToast(msg) {
      var el = document.getElementById('toast-root');
      if (!el) return;
      if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
      }
      if (!msg) {
        el.textContent = '';
        el.classList.add('hidden');
        return;
      }
      el.textContent = String(msg);
      el.classList.remove('hidden');
      toastTimer = setTimeout(function () {
        el.classList.add('hidden');
        el.textContent = '';
      }, 3500);
    }

    function renderModal() {
      var root = document.getElementById('modal-root');
      if (!root) return;

      if (activeConfirm) {
        var c = activeConfirm;
        root.innerHTML =
          '<div id="confirm-dialog-overlay" class="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4" role="dialog" aria-modal="true" aria-labelledby="confirm-dialog-title">' +
            '<div class="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-xl">' +
              '<h2 id="confirm-dialog-title" class="text-base font-bold text-black">' + esc(c.title || 'ยืนยัน') + '</h2>' +
              '<p class="mt-2 text-sm leading-relaxed text-zinc-600">' + esc(c.description || '') + '</p>' +
              '<div class="mt-6 flex items-center justify-end gap-2.5">' +
                '<button type="button" data-confirm-cancel class="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-zinc-50">ยกเลิก</button>' +
                '<button type="button" data-confirm-ok class="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700">' + esc(c.confirmLabel || 'ยืนยัน') + '</button>' +
              '</div>' +
            '</div>' +
          '</div>';
        root.querySelectorAll('[data-confirm-cancel]').forEach(function (btn) {
          btn.onclick = function () { activeConfirm = null; renderModal(); };
        });
        var overlay = root.querySelector('#confirm-dialog-overlay');
        if (overlay) {
          overlay.onclick = function (e) {
            if (e.target && e.target.id === 'confirm-dialog-overlay') {
              activeConfirm = null;
              renderModal();
            }
          };
        }
        var okBtn = root.querySelector('[data-confirm-ok]');
        if (okBtn) {
          okBtn.onclick = function () {
            var fn = c.onConfirm;
            activeConfirm = null;
            renderModal();
            if (typeof fn === 'function') fn();
          };
        }
        return;
      }

      if (activeLightbox) {
        var att = activeLightbox;
        var url = safeUrl(att.url);
        var embedUrl = safeUrl(att.embedUrl || att.url);
        var body = att.kind === 'image'
          ? '<img src="' + esc(url) + '" alt="' + esc(att.name) + '" referrerpolicy="no-referrer" class="max-h-[75vh] w-full rounded-lg object-contain bg-zinc-50" />'
          : att.kind === 'canva'
            ? '<div class="aspect-video w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50"><iframe src="' + esc(embedUrl) + '" title="' + esc(att.name) + '" allowfullscreen class="h-full w-full border-0"></iframe></div>'
            : '<div class="p-8 text-center"><p class="text-sm font-semibold text-black">' + esc(att.name) + '</p><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#742B90] px-4 py-2 text-xs font-semibold text-white hover:bg-[#581E6E]">เปิดไฟล์ PDF ในแท็บใหม่</a></div>';

        root.innerHTML =
          '<div id="lightbox-overlay" class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true" aria-labelledby="lightbox-dialog-title">' +
            '<div class="relative w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl">' +
              '<div class="flex items-center justify-between border-b border-zinc-200 px-5 py-3">' +
                '<div class="min-w-0 pr-4"><h2 id="lightbox-dialog-title" class="truncate text-sm font-bold text-black">' + esc(att.name) + '</h2>' + (att.caption ? '<p class="truncate text-xs text-zinc-500">' + esc(att.caption) + '</p>' : '') + '</div>' +
                '<div class="flex items-center gap-2 shrink-0">' +
                  (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-semibold text-[#742B90] hover:bg-zinc-50">' + svgIcon('external-link', 'h-3.5 w-3.5') + '<span>เปิดต้นฉบับ</span></a>' : '') +
                  '<button type="button" data-lightbox-close aria-label="ปิดหน้าต่าง" class="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-black">' + svgIcon('x', 'h-5 w-5') + '</button>' +
                '</div>' +
              '</div>' +
              '<div class="p-4">' + body + '</div>' +
            '</div>' +
          '</div>';

        var closeBtn = root.querySelector('[data-lightbox-close]');
        if (closeBtn) closeBtn.onclick = function () { activeLightbox = null; renderModal(); };
        var lbOverlay = root.querySelector('#lightbox-overlay');
        if (lbOverlay) {
          lbOverlay.onclick = function (e) {
            if (e.target && e.target.id === 'lightbox-overlay') {
              activeLightbox = null;
              renderModal();
            }
          };
        }
        return;
      }

      root.innerHTML = '';
    }

    function openConfirm(opts) {
      activeConfirm = opts;
      renderModal();
    }

    function openLightbox(att) {
      activeLightbox = att;
      renderModal();
    }

    function getActiveTopic() {
      var topics = state.topics || [];
      return topics.find(function (t) { return t.id === activeTopicId; }) || topics[0];
    }

    function clearTransientParams() {
      initialDriveTab = 'part1';
      initialDriveQuery = '';
      initialFolderParam = '';
    }

    function navigateToSection(sec) {
      clearTransientParams();
      activeSection = sec;
      editingTopic = false;
      mobileMenuOpen = false;
      renderAll();
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    function openTopic(topicId, editMode) {
      clearTransientParams();
      activeTopicId = topicId;
      activeSection = 'topic-view';
      editingTopic = isEmbedMode ? false : Boolean(editMode);
      mobileMenuOpen = false;
      renderAll();
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

${iconJs}
${viewsJs}
${topicJs}

    function renderHeaderHtml() {
      var activeTopic = getActiveTopic();
      var sortedCats = (state.categories || []).slice().sort(function (a, b) {
        return (a.sortOrder || 0) - (b.sortOrder || 0);
      }).slice(0, 4);

      var catLinks = sortedCats.map(function (cat, idx) {
        var firstInCat = (state.topics || []).find(function (t) { return t.domainId === cat.id; });
        var domainMatch = String(cat.title || '').match(/^(ด้านที่\\s+\\S+)/);
        var shortTitle = cat.id === 'cat-curriculum'
          ? 'หลักสูตร & แผนฯ'
          : cat.id === 'cat-learners'
            ? 'ชิ้นงาน & ผู้เรียน'
            : cat.id === 'cat-professional'
              ? 'วิชาชีพ & เอกสาร'
              : domainMatch
                ? domainMatch[1]
                : (String(cat.title || '').split(/\\s+/).slice(0, 2).join(' ') || ('หมวด ' + (idx + 1)));
        var isCatActive = activeSection === 'topic-view' && activeTopic && activeTopic.domainId === cat.id;
        return '<li><button type="button" data-header-cat="' + esc(cat.id) + '" data-first-topic="' + esc(firstInCat ? firstInCat.id : '') + '"' + (isCatActive ? ' aria-current="page"' : '') + ' class="whitespace-nowrap shrink-0 transition-colors hover:text-[#742B90] ' + (isCatActive ? 'font-bold text-[#742B90]' : '') + '">' + esc(shortTitle) + '</button></li>';
      }).join('');

      return '<div class="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6">' +
        '<div class="flex min-w-0 items-center gap-2 sm:gap-3">' +
          '<button type="button" id="mobile-menu-toggle" aria-label="เปิดเมนูนำทาง" aria-expanded="' + Boolean(mobileMenuOpen) + '" aria-controls="mobile-drawer" class="rounded-lg p-2 text-black hover:bg-zinc-100 lg:hidden shrink-0">' +
            (mobileMenuOpen ? svgIcon('x', 'h-5 w-5') : svgIcon('menu', 'h-5 w-5')) +
          '</button>' +
          '<button type="button" data-nav="home" class="flex min-w-0 items-center gap-2 text-left">' +
            schoolLogoHtml('h-8 w-8 sm:h-9 sm:w-9 shrink-0') +
            '<span class="font-display truncate text-sm font-bold tracking-tight text-[#742B90] sm:text-lg whitespace-nowrap">KM ครูพัชรา ทาเอื้อ โรงเรียนนครสวรรค์</span>' +
          '</button>' +
        '</div>' +
        '<nav aria-label="เมนูหลัก" class="hidden lg:block">' +
          '<ul class="flex items-center gap-4 text-sm font-medium text-zinc-700 xl:gap-5 list-none m-0 p-0">' +
            '<li><a href="#home" data-nav="home"' + (activeSection === 'home' ? ' aria-current="page"' : '') + ' class="whitespace-nowrap shrink-0 transition-colors hover:text-[#742B90] ' + (activeSection === 'home' ? 'font-bold text-[#742B90]' : '') + '">หน้าแรก</a></li>' +
            '<li><button type="button" data-nav="profile-personal"' + (activeSection.indexOf('profile-') === 0 ? ' aria-current="page"' : '') + ' class="whitespace-nowrap shrink-0 transition-colors hover:text-[#742B90] ' + (activeSection.indexOf('profile-') === 0 ? 'font-bold text-[#742B90]' : '') + '">ประวัติครู</button></li>' +
            '<li><button type="button" data-nav="home-schedule"' + (activeSection === 'home-schedule' ? ' aria-current="page"' : '') + ' class="whitespace-nowrap shrink-0 transition-colors hover:text-[#742B90] ' + (activeSection === 'home-schedule' ? 'font-bold text-[#742B90]' : '') + '">ตารางสอน 2/2569</button></li>' +
            catLinks +
          '</ul>' +
        '</nav>' +
      '</div>';
    }

    function renderFooterHtml() {
      var p = state.profile || {};
      return '<div class="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 sm:flex-row sm:items-center">' +
        '<span>ระบบจัดการความรู้ (KM) · ' + esc(p.fullName) + ' · ' + esc(p.schoolName) + '</span>' +
        '<span>พัฒนาเพื่อการประเมิน ว9/2564 (PA) · โรงเรียนนครสวรรค์</span>' +
      '</div>';
    }

    function renderSidebarHtml() {
      var sortedCats = (state.categories || []).slice().sort(function (a, b) { return (a.sortOrder || 0) - (b.sortOrder || 0); });
      var groups = [
        {
          id: 'group-home',
          title: 'HOME',
          icon: 'home',
          totalCount: 3,
          items: [
            { id: 'home', label: 'หน้าแรก', icon: 'home', active: activeSection === 'home', href: '#home', navSection: 'home' },
            { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', active: activeSection === 'dashboard', href: '#dashboard', navSection: 'dashboard' },
            { id: 'dashboard2', label: 'Dashboard2', icon: 'layers', active: activeSection === 'dashboard2', href: '#dashboard2', navSection: 'dashboard2' }
          ]
        },
        {
          id: 'group-profile',
          title: 'ครูผู้สอน',
          icon: 'user',
          totalCount: 3,
          items: [
            { id: 'profile-personal', label: 'ประวัติส่วนตัว', icon: 'user', active: activeSection === 'profile-personal', href: '#profile-personal', navSection: 'profile-personal' },
            { id: 'home-schedule', label: 'ตารางสอน', icon: 'calendar', active: activeSection === 'home-schedule', href: '#profile-schedule', navSection: 'home-schedule' },
            { id: 'home-workload', label: 'ภาระงาน', icon: 'clipboard-list', active: activeSection === 'home-workload', href: '#profile-workload', navSection: 'home-workload' }
          ]
        }
      ].concat(sortedCats.map(function (dom, index) {
        var domTopics = (state.topics || []).filter(function (t) { return t.domainId === dom.id; });
        return {
          id: dom.id,
          title: dom.title,
          subtitle: dom.indicatorsLabel,
          icon: getCategoryIcon(dom.id, index),
          totalCount: domTopics.length,
          items: domTopics.map(function (topic) {
            return {
              id: topic.id,
              label: topic.menuTitle,
              icon: getTopicIcon(topic.id, topic.menuTitle),
              emoji: getTopicEmoji(topic.id, topic.menuTitle),
              active: activeSection === 'topic-view' && activeTopicId === topic.id,
              count: (topic.evidenceRows || []).length,
              topicId: topic.id
            };
          })
        };
      })).concat([
        {
          id: 'group-drive-archive',
          title: 'คลังไฟล์เอกสารและภาพ',
          icon: 'folder-open',
          totalCount: 1,
          items: [
            { id: 'drive-docs-images', label: 'Drive+เอกสาร/ภาพ', icon: 'folder-open', active: activeSection === 'drive-docs-images', href: '#drive-docs-images', navSection: 'drive-docs-images' }
          ]
        }
      ]);

      var groupsHtml = groups.map(function (group) {
        var hasActiveChild = group.items.some(function (it) { return it.active; });
        var isCollapsed = Boolean(collapsedGroups[group.id]);
        var isDomainGroup = group.id.indexOf('group-') !== 0;

        var itemsHtml = group.items.length === 0
          ? '<li class="px-2 py-2 text-center text-[11px] text-zinc-500">ยังไม่มีเมนูย่อยในหมวดนี้</li>'
          : group.items.map(function (item) {
              var classes = 'flex w-full cursor-pointer items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-all ' +
                (item.active ? 'border-[#B98CCA] bg-[#814297] font-bold text-white shadow-sm' : 'border-[#D5B9E1] bg-[#E7D8EF]/85 text-[#2A0F35] hover:border-[#B98CCA] hover:bg-[#D5B9E1]/75');
              var iconWrapperClass = item.active
                ? 'bg-white/20 text-[#FDE68A] ring-1 ring-white/30'
                : isDomainGroup
                  ? 'border border-[#B98CCA]/70 bg-gradient-to-br from-white to-[#F4ECF7] text-[#742B90] shadow-xs'
                  : 'border border-[#D5B9E1]/60 bg-white/85 text-[#742B90]';
              var inner = '<span class="flex ' + (isDomainGroup ? 'h-7 w-7 rounded-lg text-sm' : 'h-6 w-6 rounded-md text-xs') + ' shrink-0 items-center justify-center leading-none ' + iconWrapperClass + '">' +
                (item.emoji ? '<span aria-hidden="true">' + item.emoji + '</span>' : svgIcon(item.icon, isDomainGroup ? 'h-4 w-4' : 'h-3.5 w-3.5')) +
                '</span>' +
                '<span class="min-w-0 flex-1 text-xs leading-tight ' + (item.active ? 'font-bold' : 'font-semibold') + '">' + esc(item.label) + '</span>' +
                (typeof item.count === 'number'
                  ? '<span class="shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-bold tabular-nums ' + (item.active ? 'bg-[#FBBF24] text-[#2A0F35]' : 'bg-[#9A5DAE] text-white') + '">' + item.count + '</span>'
                  : '');
              var attrs = (item.navSection ? 'data-sidebar-nav="' + esc(item.navSection) + '"' : (item.topicId ? 'data-sidebar-topic="' + esc(item.topicId) + '"' : '')) + (item.active ? ' aria-current="page"' : '');
              if (item.href) return '<li><a href="' + esc(item.href) + '" ' + attrs + ' class="' + classes + '">' + inner + '</a></li>';
              return '<li><button type="button" ' + attrs + ' class="' + classes + '">' + inner + '</button></li>';
            }).join('');

        return '<div class="overflow-hidden rounded-xl border shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] transition-colors ' + (hasActiveChild ? 'border-[#B98CCA] bg-[#F4ECF7]' : 'border-[#D5B9E1] bg-[#F4ECF7]/75') + '">' +
          '<button type="button" data-sidebar-group-toggle="' + esc(group.id) + '" aria-expanded="' + (!isCollapsed) + '" aria-controls="sb-group-' + esc(group.id) + '" class="flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left transition ' + (hasActiveChild ? 'bg-[#814297] text-white' : 'bg-[#9A5DAE] text-white hover:bg-[#814297]') + '">' +
            '<span class="flex min-w-0 items-center gap-2">' +
              (isDomainGroup
                ? '<span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#FDE68A] ring-1 ring-white/25">' + svgIcon(group.icon, 'h-4 w-4') + '</span>'
                : svgIcon(group.icon, 'h-4 w-4 shrink-0 text-[#FDE68A]')) +
              '<span class="min-w-0 block"><span class="block text-xs font-bold leading-tight">' + esc(group.title) + '</span>' + (group.subtitle ? '<span class="block text-[10px] font-medium text-white/85">' + esc(group.subtitle) + '</span>' : '') + '</span>' +
            '</span>' +
            '<span class="flex shrink-0 items-center gap-1">' +
              '<span class="rounded-md border border-[#D5B9E1] bg-white/95 px-1.5 py-0.5 text-[11px] font-bold text-[#431853] tabular-nums">' + group.totalCount + '</span>' +
              svgIcon('chevron-down', 'h-4 w-4 text-[#FDE68A] transition-transform duration-200', 'transform: ' + (isCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)')) +
            '</span>' +
          '</button>' +
          '<ul id="sb-group-' + esc(group.id) + '" data-sidebar-group-body="' + esc(group.id) + '" class="' + (isCollapsed ? 'hidden' : 'block') + ' list-none m-0 space-y-1 border-t border-[#D5B9E1] bg-[#F4ECF7]/85 p-1.5">' + itemsHtml + '</ul>' +
        '</div>';
      }).join('');

      return '<div class="h-full space-y-3.5 overflow-y-auto bg-[#FAF6FB] p-3 text-sm">' +
        '<nav aria-label="เมนูนำทางหลัก" class="overflow-hidden rounded-2xl border-[1.5px] border-[#B98CCA] bg-white shadow-[0_4px_20px_-2px_rgba(116,43,144,0.08)]">' +
          '<div class="flex min-h-[50px] items-center justify-between bg-gradient-to-r from-[#742B90] via-[#8D4AA2] to-[#A56AB7] px-3.5 py-2.5 text-white">' +
            '<div class="flex items-center gap-2 font-display text-sm font-bold sm:text-base">' + svgIcon('list', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<span>เมนูหลัก</span></div>' +
            '<button type="button" data-sidebar-nav="home" title="กลับหน้าแรก" aria-label="กลับหน้าแรก" class="cursor-pointer rounded-xl bg-white/15 p-1.5 text-white transition hover:bg-white/30">' + svgIcon('home', 'h-4 w-4') + '</button>' +
          '</div>' +
          '<div class="space-y-2.5 bg-[#FAF6FB]/80 p-2.5">' + groupsHtml + '</div>' +
        '</nav>' +

        '<p class="px-1 pb-2 text-center text-[11px] text-zinc-500">โรงเรียนนครสวรรค์ · สพม.นว.</p>' +
      '</div>';
    }

    function bindSidebarHandlers(container) {
      container.onclick = function (e) {
        var target = e.target;
        if (!target || !target.closest) return;
        var toggleBtn = target.closest('[data-sidebar-group-toggle]');
        if (toggleBtn) {
          var gid = toggleBtn.getAttribute('data-sidebar-group-toggle');
          if (gid) {
            collapsedGroups[gid] = !collapsedGroups[gid];
            renderChrome();
          }
          return;
        }
        var navEl = target.closest('[data-sidebar-nav]');
        if (navEl) {
          e.preventDefault();
          var sec = navEl.getAttribute('data-sidebar-nav');
          if (sec) navigateToSection(sec);
          return;
        }
        var topicEl = target.closest('[data-sidebar-topic]');
        if (topicEl) {
          e.preventDefault();
          var tid = topicEl.getAttribute('data-sidebar-topic');
          if (tid) openTopic(tid, false);
          return;
        }
      };
    }

    function renderChrome() {
      var headerEl = document.getElementById('top-header');
      var desktopAsideEl = document.getElementById('desktop-sidebar');
      var mobileDrawerEl = document.getElementById('mobile-drawer');
      var mobileHostEl = document.getElementById('mobile-sidebar-host');
      var footerEl = document.getElementById('app-footer');
      var mainViewportEl = document.getElementById('main-viewport');

      if (isEmbedMode) {
        var appShellEl = document.getElementById('app-shell');
        if (appShellEl) {
          appShellEl.classList.remove('min-h-screen');
          appShellEl.classList.add('min-h-0');
        }
        if (headerEl) headerEl.classList.add('hidden');
        if (desktopAsideEl) {
          desktopAsideEl.classList.add('hidden');
          desktopAsideEl.classList.remove('lg:block');
        }
        if (mobileDrawerEl) {
          mobileDrawerEl.classList.add('hidden');
          mobileDrawerEl.setAttribute('aria-hidden', 'true');
        }
        if (footerEl) footerEl.classList.add('hidden');
        if (mainViewportEl) mainViewportEl.className = 'min-w-0 flex-1 bg-white p-2 sm:p-4 focus:outline-none';
        return;
      }

      if (headerEl) headerEl.innerHTML = renderHeaderHtml();

      var sHtml = renderSidebarHtml();
      var desktopSidebarEl = document.getElementById('desktop-sidebar-scroll');
      if (desktopSidebarEl) {
        desktopSidebarEl.innerHTML = sHtml;
        bindSidebarHandlers(desktopSidebarEl);
      }

      if (mobileDrawerEl && mobileHostEl) {
        if (mobileMenuOpen) {
          mobileDrawerEl.classList.remove('hidden');
          mobileDrawerEl.classList.add('flex');
          mobileDrawerEl.setAttribute('aria-hidden', 'false');
          mobileHostEl.innerHTML = sHtml;
          bindSidebarHandlers(mobileHostEl);
        } else {
          mobileDrawerEl.classList.add('hidden');
          mobileDrawerEl.classList.remove('flex');
          mobileDrawerEl.setAttribute('aria-hidden', 'true');
          mobileHostEl.innerHTML = '';
        }
      }

      if (footerEl) footerEl.innerHTML = renderFooterHtml();
    }

    function renderProfileSubNavHtml() {
      if (isEmbedMode || !PROFILE_MENU_ITEMS.some(function (it) { return it.section === activeSection; })) return '';
      var linksHtml = PROFILE_MENU_ITEMS.map(function (item) {
        var active = activeSection === item.section;
        return '<li><a href="' + esc(item.href) + '" data-nav="' + esc(item.section) + '"' + (active ? ' aria-current="page"' : '') + ' class="inline-block rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ' +
          (active ? 'bg-[#742B90] text-white' : 'bg-white text-black border border-zinc-200 hover:border-[#742B90] hover:text-[#742B90]') + '">' + esc(item.label) + '</a></li>';
      }).join('');
      return '<div class="mb-6 rounded-xl border border-zinc-200 bg-zinc-50/80 p-3">' +
        '<div class="flex flex-wrap items-center justify-between gap-3">' +
          '<span class="px-2 text-xs font-bold tracking-wider text-[#742B90]">PROFILE</span>' +
          '<nav aria-label="แถบเมนู PROFILE"><ul class="flex flex-wrap items-center gap-1.5 list-none m-0 p-0">' + linksHtml + '</ul></nav>' +
        '</div>' +
      '</div>';
    }

    function renderMainViewport() {
      var mainEl = document.getElementById('main-viewport');
      if (!mainEl) return;
      mainEl.innerHTML = renderProfileSubNavHtml() + '<div id="page-content-host"></div>';
      var host = mainEl.querySelector('#page-content-host');
      if (!host) return;

      var activeTopic = getActiveTopic();
      if (activeSection === 'home') {
        renderHomeView(host);
      } else if (activeSection === 'dashboard') {
        renderDashboardView(host);
      } else if (activeSection === 'dashboard2') {
        renderDashboard2View(host);
      } else if (activeSection === 'home-schedule') {
        renderScheduleView(host);
      } else if (activeSection === 'home-workload') {
        renderWorkloadView(host);
      } else if (activeSection === 'profile-personal') {
        renderProfileView(host, 'personal');
      } else if (activeSection === 'profile-career') {
        renderProfileView(host, 'career');
      } else if (activeSection === 'profile-subjects') {
        renderProfileView(host, 'subjects');
      } else if (activeSection === 'drive-docs-images') {
        mountDriveDocsImagesView(host);
      } else if (activeSection === 'topic-view' && activeTopic) {
        if (editingTopic && !isEmbedMode) {
          renderTopicEditView(host, activeTopic);
        } else {
          renderTopicDetailView(host, activeTopic);
        }
      } else {
        renderHomeView(host);
      }
    }

    function renderAll() {
      renderChrome();
      renderMainViewport();
    }

    function bindGlobalDelegation() {
      var headerEl = document.getElementById('top-header');
      if (headerEl) {
        headerEl.addEventListener('click', function (e) {
          var target = e.target;
          if (!target || !target.closest) return;
          if (target.closest('#mobile-menu-toggle')) {
            mobileMenuOpen = !mobileMenuOpen;
            renderChrome();
            return;
          }
          var catBtn = target.closest('[data-header-cat]');
          if (catBtn) {
            var ftid = catBtn.getAttribute('data-first-topic');
            if (ftid) openTopic(ftid, false);
            else navigateToSection('home');
            return;
          }
          var navBtn = target.closest('[data-nav]');
          if (navBtn) {
            e.preventDefault();
            var sec = navBtn.getAttribute('data-nav');
            if (sec) navigateToSection(sec);
          }
        });
      }

      var mainEl = document.getElementById('main-viewport');
      if (mainEl) {
        mainEl.addEventListener('click', function (e) {
          var target = e.target;
          if (!target || !target.closest) return;
          var topicBtn = target.closest('[data-open-topic]');
          if (topicBtn) {
            e.preventDefault();
            var tid = topicBtn.getAttribute('data-open-topic');
            if (tid) openTopic(tid, false);
            return;
          }
          var navBtn = target.closest('[data-nav]');
          if (navBtn) {
            e.preventDefault();
            var sec = navBtn.getAttribute('data-nav');
            if (sec) navigateToSection(sec);
          }
        });
      }

      var backdrop = document.getElementById('mobile-drawer-backdrop');
      if (backdrop) {
        backdrop.addEventListener('click', function () {
          mobileMenuOpen = false;
          renderChrome();
        });
      }

      document.addEventListener('error', function (e) {
        var el = e.target;
        if (el && el.tagName === 'IMG' && el.getAttribute('data-school-logo') === 'true') {
          var cls = el.getAttribute('data-logo-cls') || 'w-10 h-10';
          el.outerHTML = schoolCrestSvg(cls);
        }
      }, true);

      window.addEventListener('hashchange', function () {
        var mapped = HASH_TO_SECTION[window.location.hash];
        if (mapped) {
          clearTransientParams();
          activeSection = mapped;
          editingTopic = false;
          renderAll();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          if (activeConfirm || activeLightbox) {
            activeConfirm = null;
            activeLightbox = null;
            renderModal();
            return;
          }
          if (mobileMenuOpen) {
            mobileMenuOpen = false;
            renderChrome();
          }
        }
      });
    }

    function setupGoogleSitesFrameAutoResize() {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      var inFrame = false;
      try {
        inFrame = window.self !== window.top;
      } catch (e) {
        inFrame = true;
      }
      if (!inFrame && !isEmbedMode) return;

      var lastSentHeight = 0;
      function notifyHeight() {
        try {
          var shell = document.getElementById('app-shell');
          var nextHeight = Math.max(
            shell ? shell.scrollHeight : 0,
            document.body ? document.body.scrollHeight : 0
          );
          if (nextHeight > 0 && Math.abs(nextHeight - lastSentHeight) >= 4 && window.parent) {
            lastSentHeight = nextHeight;
            window.parent.postMessage({ type: 'nssc-km-resize', height: nextHeight, section: activeSection }, '*');
          }
        } catch (e) {}
      }

      if (typeof ResizeObserver === 'function') {
        var obs = new ResizeObserver(function () { notifyHeight(); });
        var shellEl = document.getElementById('app-shell');
        if (shellEl) obs.observe(shellEl);
      }
      window.addEventListener('resize', notifyHeight);
      notifyHeight();
    }

    function bootstrap() {
      bindGlobalDelegation();
      renderAll();
      setupGoogleSitesFrameAutoResize();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
      bootstrap();
    }
  })();`;
}
