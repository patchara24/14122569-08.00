import { REAL_PDF_DOCUMENTS } from '../data/realCurriculumData.js';
import { setActiveLessonSubject, setActiveSyllabusTab } from './realContentViews.js';
import { SCHOOL_LOGO_URL } from '../data/seedData.js';
import {
  ACTIVITY_ROOT_FOLDER_ID,
  ALBUM_SYNC_INTERVAL_MS,
  DRIVE_FOLDERS_CONFIG,
  fetchActivityAlbumsFromConfig2,
  getDriveFolderUrl,
  getDriveImageUrl,
  isAppsScriptDevUrl,
  loadCachedActivityAlbums,
  loadCachedDriveRegistry,
  mapConfig2PhotoFolderToAlbums,
  pickRandomAlbumCovers,
  saveCachedActivityAlbums,
} from '../utils/driveAlbums.js';
import {
  getScheduleSlot,
  SCHEDULE_DAYS,
  SCHEDULE_PERIODS,
} from '../utils/homeHelpers.js';
import { computeDashboardMetrics } from '../utils/kmLogic.js';
import { escapeHtml, readFileAsDataUrl, renderPageHeroHeaderHtml, safeUrl } from './dom.js';
import { getCategoryIcon, getTopicEmoji, getTopicIcon, iconSvg } from './icons.js';
import { safeStorageGet } from '../utils/safeStorage.js';

let activityAlbums = loadCachedActivityAlbums();
let activityAlbumsLoaded = activityAlbums.length > 0;
let activityConfig2FolderUrl = '';
let isSyncingAlbums = false;
let albumRealtimeTimer;
let albumVisibilityBound = false;
let albumRegistryListenerBound = false;
let activeHomeActions = null;
let homeScheduleFilter = 'all';

function matchesScheduleFilter(slot, filter) {
  if (filter === 'all') return true;
  if (filter === 'ส22107') return slot.subjectCode.includes('ส22107');
  if (filter === 'ส23105') return slot.subjectCode.includes('ส23105');
  return !slot.subjectCode.includes('ส22107') && !slot.subjectCode.includes('ส23105');
}

function hasAppsScriptBridge() {
  const win = window;
  return Boolean(win?.google?.script?.run?.getKmActivityAlbumsFromDrive);
}

function updateAlbumHeaderControls() {
  const countBadge = document.getElementById('home-albums-count-badge');
  if (countBadge) {
    countBadge.textContent =
      activityAlbums.length > 0 ? `${activityAlbums.length} อัลบั้ม` : 'Google Drive';
  }
  const syncIcon = document.getElementById('home-sync-albums-icon');
  if (syncIcon) {
    if (isSyncingAlbums) {
      syncIcon.classList.add('animate-spin');
    } else {
      syncIcon.classList.remove('animate-spin');
    }
  }
}

function getActiveDriveFolderId() {
  return (
    activeHomeActions?.getState().sync.driveFolderId.trim() || ACTIVITY_ROOT_FOLDER_ID
  );
}

function hasConfig2RegistryUrl() {
  const apiUrl = String(DRIVE_FOLDERS_CONFIG?.apiUrl || '').trim();
  const scriptUrl = String(activeHomeActions?.getState().sync.appsScriptUrl || '').trim();
  return Boolean(apiUrl) || (Boolean(scriptUrl) && !isAppsScriptDevUrl(scriptUrl)) || hasAppsScriptBridge();
}

function getActiveAppsScriptApiUrl() {
  const saved = safeStorageGet('km_apps_script_api_url');
  if (saved && saved.startsWith('https://script.google.com/')) {
    return saved;
  }
  return DRIVE_FOLDERS_CONFIG?.apiUrl || '';
}

function renderActivityAlbumsGrid() {
  const grid = document.getElementById('activityGalleryGrid');
  if (!grid) return;

  updateAlbumHeaderControls();

  const hasSyncConfigured = hasConfig2RegistryUrl();
  const rootFolderUrl = activityConfig2FolderUrl || getDriveFolderUrl(getActiveDriveFolderId());

  const driveOpenBtn = document.getElementById('home-open-drive-btn');
  if (driveOpenBtn && rootFolderUrl) {
    driveOpenBtn.setAttribute('href', rootFolderUrl);
  }

  if (activityAlbums.length === 0) {
    const syncingNow = isSyncingAlbums || (!activityAlbumsLoaded && hasSyncConfigured);
    grid.innerHTML = `<div class="col-span-full flex flex-col items-center gap-2.5">
      <a href="${escapeHtml(rootFolderUrl)}" target="_blank" rel="noopener noreferrer" class="group w-full max-w-md rounded-2xl border border-[#D5B9E1] overflow-hidden hover:shadow-md hover:border-[#742B90] transition cursor-pointer bg-white block">
        <figure class="m-0 flex flex-col">
          <div class="relative h-32 bg-gradient-to-br from-[#5B2072] via-[#742B90] to-[#4338CA] overflow-hidden flex flex-col items-center justify-center text-white p-3">
            ${iconSvg(
              syncingNow ? 'refresh-cw' : 'folder-open',
              `w-9 h-9 text-[#FDE68A] drop-shadow transition duration-300 ${
                syncingNow ? 'animate-spin' : 'group-hover:scale-110'
              }`
            )}
            <span class="mt-2 text-xs font-bold text-center">
              ${
                syncingNow
                  ? 'กำลังซิงค์ข้อมูล Config2 หมวดหมู่ ภาพกิจกรรม...'
                  : 'คลิกเปิดดูโฟลเดอร์ภาพกิจกรรมใน Google Drive'
              }
            </span>
          </div>
          <figcaption class="p-3 text-center bg-white flex-1 flex flex-col justify-center">
            <span class="text-xs font-bold text-[#2A0F35] group-hover:text-[#742B90] break-words leading-snug">
              ${
                syncingNow
                  ? 'กำลังเชื่อมต่อคลังภาพหลักฐาน (Config2)...'
                  : 'ภาพกิจกรรม (Google Drive)'
              }
            </span>
          </figcaption>
        </figure>
      </a>
    </div>`;
    return;
  }

  grid.innerHTML = activityAlbums
    .map((alb, idx) => {
      const coverSrc = getDriveImageUrl(alb.cover);
      const photoCount = alb.count ?? alb.images?.length ?? 0;

      const fallbackPlaceholder = `<div class="${
        coverSrc ? 'hidden' : 'flex'
      } w-full h-full flex-col items-center justify-center text-white p-3 text-center bg-gradient-to-br from-[#5B2072] via-[#742B90] to-[#4338CA] group-hover:scale-105 transition duration-300">
        ${iconSvg('image', 'w-7 h-7 text-[#FDE68A] mb-1.5 shrink-0')}
        <span class="text-[11px] font-bold leading-snug break-words line-clamp-3">${escapeHtml(alb.name)}</span>
      </div>`;

      return `<article class="rounded-2xl border border-[#D5B9E1] overflow-hidden hover:shadow-md hover:border-[#742B90] transition bg-white">
        <a href="${escapeHtml(alb.url)}" target="_blank" rel="noopener noreferrer" class="group block h-full cursor-pointer">
          <figure class="m-0 flex h-full flex-col">
            <div class="relative h-32 sm:h-36 bg-[#2A0F35] overflow-hidden flex items-center justify-center shrink-0">
              ${
                coverSrc
                  ? `<img src="${escapeHtml(coverSrc)}" alt="${escapeHtml(alb.name)}" loading="lazy" referrerpolicy="no-referrer" data-album-cover-img="true" data-album-idx="${idx}" data-retry-count="0" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />`
                  : ''
              }
              ${fallbackPlaceholder}
              ${
                photoCount > 0
                  ? `<span class="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-xs text-[#FDE68A] text-[10px] font-bold shadow flex items-center gap-1 tabular-nums">
                      ${iconSvg('camera', 'w-3 h-3')}<span>${photoCount} รูป</span>
                    </span>`
                  : ''
              }
            </div>
            <figcaption class="p-2.5 sm:p-3 text-center bg-white flex-1 flex flex-col justify-center border-t border-[#E7D8EF]">
              <h3 class="m-0 text-xs font-bold text-[#2A0F35] group-hover:text-[#742B90] break-words whitespace-normal leading-snug" title="${escapeHtml(alb.name)}">
                ${escapeHtml(alb.name)}
              </h3>
            </figcaption>
          </figure>
        </a>
      </article>`;
    })
    .join('');

  grid.querySelectorAll('[data-album-cover-img]').forEach((imgEl) => {
    imgEl.addEventListener('error', () => {
      const albIdx = Number(imgEl.getAttribute('data-album-idx'));
      const retryCount = Number(imgEl.getAttribute('data-retry-count') || '0');
      const alb = Number.isInteger(albIdx) ? activityAlbums[albIdx] : null;
      const images = Array.isArray(alb?.images) ? alb.images : [];
      if (alb && images.length > 1 && retryCount < Math.min(images.length - 1, 3)) {
        const currentCoverIdx = images.indexOf(alb.cover);
        const nextCandidate = images[(Math.max(0, currentCoverIdx) + retryCount + 1) % images.length];
        const nextSrc = getDriveImageUrl(nextCandidate);
        if (nextSrc && nextSrc !== imgEl.getAttribute('src')) {
          imgEl.setAttribute('data-retry-count', String(retryCount + 1));
          imgEl.setAttribute('src', nextSrc);
          return;
        }
      }
      imgEl.style.display = 'none';
      const fallbackBox = imgEl.nextElementSibling;
      if (fallbackBox) {
        fallbackBox.classList.remove('hidden');
        fallbackBox.classList.add('flex');
      }
    });
  });
}

async function fetchActivityAlbumsFromCloud(manual = false) {
  const appsScriptUrl = activeHomeActions?.getState().sync.appsScriptUrl.trim() || '';
  const apiUrl = getActiveAppsScriptApiUrl();

  if (!apiUrl && !appsScriptUrl && !hasAppsScriptBridge()) {
    activityAlbumsLoaded = true;
    renderActivityAlbumsGrid();
    if (manual) {
      activeHomeActions?.showToast('ยังไม่ได้ตั้งค่าลิงก์ซิงค์ Google Drive (Config2)');
    }
    return;
  }

  if (isSyncingAlbums) return;
  isSyncingAlbums = true;
  updateAlbumHeaderControls();
  if (manual) {
    activeHomeActions?.showToast('กำลังซิงค์อัลบั้มภาพกิจกรรมจาก Config2...');
  }

  const folderId = getActiveDriveFolderId();
  try {
    const result = await fetchActivityAlbumsFromConfig2({
      apiUrl,
      appsScriptUrl,
      folderId,
      prevAlbums: activityAlbums,
      force: manual,
      manual,
    });
    if (result.folderUrl) {
      activityConfig2FolderUrl = result.folderUrl;
    }
    if (Array.isArray(result.albums) && result.albums.length > 0) {
      activityAlbums = manual ? pickRandomAlbumCovers(result.albums) : result.albums;
      saveCachedActivityAlbums(activityAlbums);
      if (manual) {
        activeHomeActions?.showToast(`ซิงค์ภาพกิจกรรมสำเร็จ (${activityAlbums.length} อัลบั้ม)`);
      }
    } else if (manual) {
      activeHomeActions?.showToast('ยังไม่พบข้อมูลอัลบั้มในหมวดหมู่ ภาพกิจกรรม');
    }
  } catch (err) {
    if (manual) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'ไม่สามารถซิงค์อัลบั้มได้ในขณะนี้';
      activeHomeActions?.showToast(message);
    }
  } finally {
    activityAlbumsLoaded = true;
    isSyncingAlbums = false;
    renderActivityAlbumsGrid();
  }
}

function randomizeActivityCovers() {
  if (activityAlbums.length === 0) {
    void fetchActivityAlbumsFromCloud(true);
    return;
  }
  activityAlbums = pickRandomAlbumCovers(activityAlbums);
  saveCachedActivityAlbums(activityAlbums);
  renderActivityAlbumsGrid();
  activeHomeActions?.showToast('สุ่มภาพหน้าปกอัลบั้มเรียบร้อยแล้ว');
}

function startRealtimeAlbumSync() {
  if (albumRealtimeTimer !== undefined) {
    window.clearInterval(albumRealtimeTimer);
  }
  albumRealtimeTimer = window.setInterval(() => {
    if (!document.hidden && document.getElementById('activityGalleryGrid')) {
      void fetchActivityAlbumsFromCloud(false);
    }
  }, ALBUM_SYNC_INTERVAL_MS);

  if (!albumVisibilityBound) {
    albumVisibilityBound = true;
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && document.getElementById('activityGalleryGrid')) {
        void fetchActivityAlbumsFromCloud(false);
      }
    });
  }

  if (!albumRegistryListenerBound) {
    albumRegistryListenerBound = true;
    window.addEventListener('km-drive-registry-updated', (e) => {
      if (!document.getElementById('activityGalleryGrid')) return;
      const photoFolders = e?.detail?.photoFolders;
      if (!Array.isArray(photoFolders)) return;
      const mapped = mapConfig2PhotoFolderToAlbums(photoFolders, {
        rootFolderId: getActiveDriveFolderId(),
        prevAlbums: activityAlbums,
      });
      if (mapped.folderUrl) {
        activityConfig2FolderUrl = mapped.folderUrl;
      }
      if (mapped.albums.length > 0 && mapped.hasSubfolderAlbums) {
        activityAlbums = mapped.albums;
        activityAlbumsLoaded = true;
        saveCachedActivityAlbums(activityAlbums);
        renderActivityAlbumsGrid();
      } else if (!isSyncingAlbums) {
        void fetchActivityAlbumsFromCloud(false);
      }
    });
  }
}

export function mountHomeMainView(container, actions) {
  activeHomeActions = actions;
  if (activityAlbums.length === 0) {
    activityAlbums = loadCachedActivityAlbums();
    if (activityAlbums.length > 0) activityAlbumsLoaded = true;
  }
  const cachedReg = loadCachedDriveRegistry();
  if (cachedReg?.photoFolders?.length) {
    const mapped = mapConfig2PhotoFolderToAlbums(cachedReg.photoFolders, {
      rootFolderId: getActiveDriveFolderId(),
      prevAlbums: activityAlbums,
    });
    if (mapped.folderUrl) {
      activityConfig2FolderUrl = mapped.folderUrl;
    }
    if (activityAlbums.length === 0 && mapped.albums.length > 0) {
      activityAlbums = mapped.albums;
      activityAlbumsLoaded = true;
    }
  }

  const render = () => {
    const state = actions.getState();
    const metrics = computeDashboardMetrics(state);
    const workloadItems = state.workload ?? [];
    const sortedCategories = [...state.categories].sort((a, b) => a.sortOrder - b.sortOrder);

    const renderHomeTopicCard = (topic) => {
      const emoji = getTopicEmoji(topic.id, topic.menuTitle);
      const fallbackIcon = getTopicIcon(topic.id, topic.menuTitle);
      return `<button
        type="button"
        data-open-topic="${escapeHtml(topic.id)}"
        class="group flex items-center gap-3 rounded-xl border border-[#D5B9E1] bg-[#FAF6FB]/80 px-3 py-2.5 text-left transition hover:border-[#814297] hover:bg-[#F4ECF7]"
      >
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#B98CCA]/60 bg-white text-base leading-none text-[#742B90] shadow-xs">
          ${emoji ? `<span aria-hidden="true">${emoji}</span>` : iconSvg(fallbackIcon, 'h-4 w-4')}
        </span>
        <span class="block min-w-0 flex-1">
          <span class="block truncate text-xs font-bold text-[#2A0F35] group-hover:text-[#742B90]">${escapeHtml(topic.menuTitle)}</span>
          <span class="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
            <span class="truncate">${escapeHtml(topic.indicatorCode || topic.status)}</span>
            <span aria-hidden="true">·</span>
            <span class="shrink-0 tabular-nums">${topic.evidenceRows.length} รายการ</span>
          </span>
        </span>
        ${iconSvg('arrow-right', 'h-3.5 w-3.5 shrink-0 text-[#814297] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100')}
      </button>`;
    };

    const domainSectionHtml = `<section aria-label="หมวดหมู่งานและแฟ้มหลักฐาน" class="space-y-5">
      ${sortedCategories
        .map((cat, idx) => {
          const domTopics = state.topics.filter((t) => t.domainId === cat.id);
          const iconName = getCategoryIcon(cat.id, idx);
          return `<section class="km-card">
            <div class="km-card-head">
              <h2 class="km-h2-white flex min-w-0 items-center gap-2">
                ${iconSvg(iconName, 'h-4 w-4 shrink-0 text-[#FDE68A]')}
                <span class="truncate">${escapeHtml(cat.title)}</span>
              </h2>
              <div class="flex items-center gap-2 text-[11px] font-bold">
                <span class="rounded-md border border-white/25 bg-white/15 px-2 py-0.5 text-[#FDE68A]">${escapeHtml(cat.indicatorsLabel)}</span>
                <span class="rounded-md bg-white px-2 py-0.5 text-[#431853] tabular-nums">${domTopics.length} เมนู</span>
              </div>
            </div>
            <div class="grid gap-2.5 p-4 sm:grid-cols-2 lg:grid-cols-4">
              ${
                domTopics.length === 0
                  ? `<div class="col-span-full py-4 text-center text-xs text-zinc-500">ยังไม่มีเมนูย่อยในหมวดนี้</div>`
                  : domTopics.map((t) => renderHomeTopicCard(t)).join('')
              }
            </div>
          </section>`;
        })
        .join('')}
    </section>`;

    const pdfStripHtml = `<section class="km-card">
      <div class="km-card-head-soft">
        <h2 class="km-h2 flex items-center gap-2">
          ${iconSvg('file-text', 'h-4 w-4 text-[#742B90]')}
          <span>เอกสารต้นฉบับจริง (ไฟล์ PDF ต้นฉบับ · ภาคเรียนที่ 2/2569)</span>
        </h2>
        <button type="button" data-open-topic="d3-tsar" class="km-btn-secondary">
          <span>เปิดคลังเอกสาร PDF ทั้งหมด</span>
          ${iconSvg('arrow-right', 'h-3.5 w-3.5')}
        </button>
      </div>
      <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        ${REAL_PDF_DOCUMENTS.map(
          (doc) => {
            const detailAttr =
              doc.id === 'pdf-plan-s22107'
                ? 'data-open-lesson-subject="S22107"'
                : doc.id === 'pdf-plan-s23105'
                  ? 'data-open-lesson-subject="S23105"'
                  : doc.id === 'pdf-syllabus-s23105'
                    ? 'data-open-syllabus="S23105"'
                    : 'data-open-syllabus="S22107"';
            return `<article class="flex flex-col justify-between rounded-xl border border-[#E7D8EF] bg-[#FAF6FB]/75 p-4">
            <div>
              <div class="flex items-center justify-between gap-2 text-xs font-bold text-[#742B90]">
                <span>${escapeHtml(doc.subjectCode)}</span>
                <span class="rounded border border-[#D5B9E1] bg-white px-2 py-0.5 text-[11px] tabular-nums">${doc.pageCount} หน้า</span>
              </div>
              <h3 class="km-h3 mt-1.5">${escapeHtml(doc.title)}</h3>
              <p class="km-prose mt-1 text-xs text-zinc-600">${escapeHtml(doc.summary)}</p>
            </div>
            <div class="mt-3 flex items-center justify-between border-t border-[#E7D8EF] pt-2.5 text-xs font-semibold">
              <a href="${escapeHtml(safeUrl(doc.url))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[#742B90] hover:underline">
                <span>เปิดอ่าน PDF</span>
                ${iconSvg('external-link', 'h-3 w-3')}
              </a>
              <button type="button" ${detailAttr} class="text-zinc-600 hover:text-[#742B90] hover:underline">ดูรายละเอียดในเว็บ</button>
            </div>
          </article>`;
          }
        ).join('')}
      </div>
    </section>`;

    const homePeriods = SCHEDULE_PERIODS;
    const homeDays = SCHEDULE_DAYS;
    const subjectGroupShort = state.profile.subjectGroup.replace(/^กลุ่มสาระการเรียนรู้/, '').trim() || state.profile.subjectGroup;
    const teachingPeriodCount = state.schedule.filter((s) => !s.isActivity && s.room.trim() !== '').length || 17;
    const s22Count = state.schedule.filter((s) => s.subjectCode.includes('ส22107')).length;
    const s23Count = state.schedule.filter((s) => s.subjectCode.includes('ส23105')).length;
    const otherSchCount = state.schedule.length - s22Count - s23Count;

    const scheduleFilterBarHtml = `<div class="mb-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
      ${[
        { id: 'all', label: `ทั้งหมด (${state.schedule.length})` },
        { id: 'ส22107', label: `ส22107 ม.2 (${s22Count})` },
        { id: 'ส23105', label: `ส23105 ม.3 (${s23Count})` },
        { id: 'other', label: `ส20232 / กิจกรรม (${otherSchCount})` },
      ]
        .map(
          (f) => `<button type="button" data-home-sch-filter="${f.id}" class="rounded-md border px-2.5 py-1 font-semibold transition ${
            homeScheduleFilter === f.id
              ? 'border-[#742B90] bg-[#742B90] text-white'
              : 'border-[#D5B9E1] bg-[#FAF6FB] text-[#431853] hover:bg-[#F4ECF7]'
          }">${escapeHtml(f.label)}</button>`
        )
        .join('')}
    </div>`;

    const briefScheduleHtml =
      state.schedule.length === 0
        ? `<div class="py-8 text-center text-xs text-zinc-500">ยังไม่มีข้อมูลตารางสอน</div>`
        : `<div class="rounded-lg border border-zinc-200 bg-white p-2.5 text-zinc-900">
            ${scheduleFilterBarHtml}
            <div class="mb-2 flex items-start justify-between gap-2">
              <div class="flex items-start gap-2">
                <img
                  src="${escapeHtml(SCHOOL_LOGO_URL)}"
                  alt="ตราโรงเรียนนครสวรรค์"
                  class="mt-0.5 h-8 w-8 shrink-0 object-contain"
                />
                <div class="text-[9.5px] leading-[1.35] text-zinc-800">
                  <div class="text-[11px] font-bold text-black">${escapeHtml(state.profile.schoolName)}</div>
                  <div>ครูผู้สอน: ${escapeHtml(state.profile.fullName)}</div>
                  <div>กลุ่มสาระฯ: ${escapeHtml(subjectGroupShort)}</div>
                  <div>จำนวนคาบสอน: ${teachingPeriodCount} คาบ</div>
                </div>
              </div>
              <div class="shrink-0 pt-0.5 text-right text-[10.5px] font-bold text-black">
                ตารางสอน ภาคเรียนที่ 2 ปีการศึกษา 2569
              </div>
            </div>

            <table class="w-full min-w-[540px] table-fixed border-collapse border border-zinc-500 text-center text-[9.5px] leading-tight text-zinc-900">
              <caption class="sr-only">ตารางสอน ภาคเรียนที่ 2 ปีการศึกษา 2569</caption>
              <thead>
                <tr>
                  <th scope="col" class="w-[46px] border border-zinc-500 px-1 py-1.5 font-bold align-top">วัน</th>
                  ${homePeriods
                    .map(
                      (p) => `<th scope="col" class="border border-zinc-500 px-0.5 py-1 font-bold tabular-nums">
                        <span class="block">${p.num}</span>
                        <span class="mt-0.5 block whitespace-nowrap text-[8px] font-semibold tracking-tight">${p.time}</span>
                      </th>`
                    )
                    .join('')}
                </tr>
              </thead>
              <tbody>
                ${homeDays
                  .map((day) => {
                    const cells = homePeriods
                      .map((p) => {
                        const slot = getScheduleSlot(state.schedule, day, p.num);
                        if (!slot) {
                          return `<td class="h-11 border border-zinc-500 px-0.5 py-1"></td>`;
                        }
                        const matched = matchesScheduleFilter(slot, homeScheduleFilter);
                        const highlightCls =
                          homeScheduleFilter === 'all'
                            ? ''
                            : matched
                              ? 'bg-[#F4ECF7] font-semibold ring-1 ring-inset ring-[#742B90]'
                              : 'opacity-30';
                        if (!slot.room.trim()) {
                          return `<td class="h-11 border border-zinc-500 px-0.5 py-1 align-middle font-bold text-black ${highlightCls}">${escapeHtml(slot.subjectCode)}</td>`;
                        }
                        return `<td class="h-11 border border-zinc-500 px-0.5 py-1 align-middle ${highlightCls}">
                          <div class="font-medium">${escapeHtml(slot.subjectCode)}</div>
                          <div>${escapeHtml(slot.classroom)}</div>
                          <div>${escapeHtml(slot.room)}</div>
                        </td>`;
                      })
                      .join('');
                    return `<tr>
                      <th scope="row" class="h-11 border border-zinc-500 px-1 py-1 font-semibold text-black whitespace-nowrap">${escapeHtml(day)}</th>
                      ${cells}
                    </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>

            <p class="mt-1.5 text-[9px] leading-snug text-zinc-700">
              หมายเหตุ: ตารางเรียน ทดลองใช้งาน ระหว่างวันที่ 26 - 30 ตุลาคม 2569 (ปรับปรุงแก้ไข ณ วันที่ 24 ต.ค. 69)
            </p>
          </div>`;

    const workloadListHtml =
      workloadItems.length === 0
        ? `<div class="py-6 text-center text-xs text-zinc-500">ยังไม่มีข้อมูลภาระงานในขณะนี้</div>`
        : workloadItems
            .map(
              (item) => `<button
                type="button"
                data-nav="home-workload"
                class="flex w-full items-start justify-between gap-3 rounded-xl border border-[#E7D8EF] bg-[#FAF6FB]/60 p-2.5 text-left transition hover:border-[#B98CCA]"
              >
                <span class="block min-w-0 flex-1">
                  <span class="flex items-center gap-1.5 text-[11px] font-semibold text-[#742B90]">
                    <span class="inline-block h-2 w-2 shrink-0 rounded-full bg-[#9A5DAE]"></span>
                    <span class="truncate">${escapeHtml(item.category)}</span>
                  </span>
                  <span class="mt-0.5 block text-xs font-bold text-[#2A0F35] hover:text-[#742B90]">${escapeHtml(item.taskTitle)}</span>
                  <span class="mt-0.5 block line-clamp-2 text-[11px] text-zinc-600">${escapeHtml(item.detail)}</span>
                </span>
                <span class="shrink-0 rounded-lg bg-[#F4ECF7] px-2 py-1 font-mono text-[11px] font-bold text-[#742B90] tabular-nums">
                  ${item.hoursPerWeek} ชม.
                </span>
              </button>`
            )
            .join('');

    const rootDriveUrl =
      activityConfig2FolderUrl ||
      getDriveFolderUrl(state.sync.driveFolderId.trim() || ACTIVITY_ROOT_FOLDER_ID);
    const photosHtml = `<section class="km-card">
      <div class="km-card-head">
        <h2 class="km-h2-white flex items-center gap-2">
          ${iconSvg('camera', 'h-4 w-4 text-[#FDE68A]')}
          <span>ภาพกิจกรรมและหลักฐานประกอบการเรียนรู้</span>
          <span id="home-albums-count-badge" class="rounded-md border border-white/30 bg-white/15 px-2 py-0.5 text-[11px] font-bold text-[#FDE68A] tabular-nums">
            ${activityAlbums.length > 0 ? `${activityAlbums.length} อัลบั้ม` : 'Google Drive'}
          </span>
        </h2>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" id="home-randomize-albums-btn" class="km-btn-hero-ghost">
            ${iconSvg('sparkles', 'h-3.5 w-3.5 text-[#FDE68A]')}
            <span>สุ่มหน้าปก</span>
          </button>
          <button type="button" id="home-sync-albums-btn" class="km-btn-hero-ghost">
            ${iconSvg('refresh-cw', `h-3.5 w-3.5 text-[#FDE68A] ${isSyncingAlbums ? 'animate-spin' : ''}`)}
            <span>ซิงค์ Drive</span>
          </button>
          <a id="home-open-drive-btn" href="${escapeHtml(rootDriveUrl)}" target="_blank" rel="noopener noreferrer" class="km-btn-hero-gold">
            <span>เปิด Google Drive</span>
            ${iconSvg('external-link', 'h-3.5 w-3.5')}
          </a>
        </div>
      </div>
      <div id="activityGalleryGrid" class="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 md:grid-cols-4"></div>
    </section>`;

    const homeHeroHtml = renderPageHeroHeaderHtml({
      tag: 'section',
      eyebrowHtml: `${iconSvg('home', 'h-3.5 w-3.5 text-[#FDE68A]')}<span>${escapeHtml(state.profile.schoolName)} · ${escapeHtml(state.profile.affiliation)}</span>`,
      titleHtml: `ระบบจัดการความรู้ (KM) · ${escapeHtml(state.profile.fullName)}`,
      subtitleHtml: `<p class="m-0">${escapeHtml(state.profile.subjectGroup)} · ภาคเรียนที่ 2 ปีการศึกษา 2569</p>`,
      actionsHtml: `<div class="flex flex-wrap items-center gap-2">
        <button type="button" data-nav="dashboard" class="km-btn-hero-ghost">
          ${iconSvg('layout-dashboard', 'h-3.5 w-3.5 text-[#FDE68A]')}
          <span>Dashboard ภาพรวม</span>
        </button>
        <button type="button" data-nav="profile-personal" class="km-btn-hero-gold">
          ${iconSvg('user', 'h-3.5 w-3.5')}
          <span>ประวัติครูผู้สอน</span>
        </button>
      </div>`,
      footerStripHtml: `<div class="relative aspect-[2170/725] w-full overflow-hidden border-t border-[#D5B9E1] bg-[#5B2072]">
        <img
          src="/assets/aistudio/Nakhonsawan_Teacher_Banner_29300ee6.png"
          alt=""
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-md"
        />
        <img
          src="/assets/aistudio/Nakhonsawan_Teacher_Banner_29300ee6.png"
          alt="แบนเนอร์ระบบจัดการความรู้ Teacher KMS ${escapeHtml(state.profile.fullName)} โรงเรียนนครสวรรค์"
          class="relative z-10 h-full w-full object-cover object-center"
        />
      </div>
      <div class="km-hero-foot grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <button type="button" data-nav="profile-personal" class="group flex items-center gap-2.5 rounded-xl border border-purple-200 bg-purple-50/90 px-3 py-2 text-left transition hover:border-purple-300 hover:bg-purple-100/80">
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#742B90] to-[#A855F7] text-white shadow-xs transition-transform group-hover:scale-105">
            ${iconSvg('user', 'h-4 w-4')}
          </span>
          <span class="block min-w-0 flex-1">
            <span class="block truncate text-xs font-bold leading-tight text-[#3B0764]">${escapeHtml(state.profile.fullName)}</span>
            <span class="mt-0.5 block truncate text-[11px] font-medium leading-tight text-purple-800/85">ครูผู้สอน · ${escapeHtml(subjectGroupShort)}</span>
          </span>
        </button>

        <button type="button" data-nav="home-schedule" class="group flex items-center gap-2.5 rounded-xl border border-sky-200 bg-sky-50/90 px-3 py-2 text-left transition hover:border-sky-300 hover:bg-sky-100/80">
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-xs transition-transform group-hover:scale-105">
            ${iconSvg('calendar', 'h-4 w-4')}
          </span>
          <span class="block min-w-0 flex-1">
            <span class="block truncate text-xs font-bold leading-tight text-sky-950 tabular-nums">ตารางสอน 2/2569 (${teachingPeriodCount} คาบ)</span>
            <span class="mt-0.5 block truncate text-[11px] font-medium leading-tight text-sky-800/85 tabular-nums">รวม ${state.schedule.length} รายการ · ${metrics.totalTeachingHours} ชม./สัปดาห์</span>
          </span>
        </button>

        <button type="button" data-open-syllabus="S22107" class="group flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3 py-2 text-left transition hover:border-emerald-300 hover:bg-emerald-100/80">
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xs transition-transform group-hover:scale-105">
            ${iconSvg('book-open', 'h-4 w-4')}
          </span>
          <span class="block min-w-0 flex-1">
            <span class="block truncate text-xs font-bold leading-tight text-emerald-950">รายวิชา ส22107</span>
            <span class="mt-0.5 block truncate text-[11px] font-medium leading-tight text-emerald-800/85 tabular-nums">เศรษฐศาสตร์ 2 (ม.2 · ${s22Count} คาบ)</span>
          </span>
        </button>

        <button type="button" data-open-syllabus="S23105" class="group flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 px-3 py-2 text-left transition hover:border-amber-300 hover:bg-amber-100/80">
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-xs transition-transform group-hover:scale-105">
            ${iconSvg('award', 'h-4 w-4')}
          </span>
          <span class="block min-w-0 flex-1">
            <span class="block truncate text-xs font-bold leading-tight text-amber-950">รายวิชา ส23105</span>
            <span class="mt-0.5 block truncate text-[11px] font-medium leading-tight text-amber-900/85 tabular-nums">ศาสนา ศีลธรรมฯ 6 (ม.3 · ${s23Count} คาบ)</span>
          </span>
        </button>
      </div>`,
    });

    container.innerHTML = `<div class="km-page">
      ${homeHeroHtml}

      <div class="grid gap-5 lg:grid-cols-12">
        <section class="km-card lg:col-span-7">
          <div class="km-card-head">
            <h2 class="km-h2-white flex items-center gap-2">
              ${iconSvg('calendar', 'h-4 w-4 text-[#FDE68A]')}
              <span>ตารางสอน ภาคเรียนที่ 2 ปีการศึกษา 2569</span>
            </h2>
            <button type="button" data-nav="home-schedule" class="km-btn-hero-ghost shrink-0">ดูทั้งหมด</button>
          </div>
          <div class="overflow-x-auto p-4">${briefScheduleHtml}</div>
        </section>

        <section class="km-card lg:col-span-5">
          <div class="km-card-head">
            <h2 class="km-h2-white flex items-center gap-2">
              ${iconSvg('clipboard-list', 'h-4 w-4 text-[#FDE68A]')}
              <span>ภาระงานครูประจำสัปดาห์ (${metrics.totalTeachingHours} ชม./สัปดาห์)</span>
            </h2>
            <button type="button" data-nav="home-workload" class="km-btn-hero-ghost shrink-0">ดูทั้งหมด</button>
          </div>
          <div class="space-y-2.5 p-4">
            ${workloadListHtml}
          </div>
        </section>
      </div>

      ${domainSectionHtml}

      ${pdfStripHtml}

      ${photosHtml}
    </div>`;

    container.querySelectorAll('[data-open-syllabus]').forEach((btn) => {
      btn.onclick = () => {
        const tab = btn.dataset.openSyllabus;
        if (tab === 'S22107' || tab === 'S23105') {
          setActiveSyllabusTab(tab);
          actions.openTopic('syllabus-s22107-s23105', false);
        }
      };
    });

    container.querySelectorAll('[data-open-lesson-subject]').forEach((btn) => {
      btn.onclick = () => {
        const sub = btn.dataset.openLessonSubject;
        if (sub === 'S22107' || sub === 'S23105') {
          setActiveLessonSubject(sub);
          actions.openTopic('d1-lesson-plan', false);
        }
      };
    });

    container.querySelectorAll('[data-home-sch-filter]').forEach((btn) => {
      btn.onclick = () => {
        const next = btn.dataset.homeSchFilter;
        if (next) {
          homeScheduleFilter = next;
          render();
        }
      };
    });

    const syncBtnIcon = container.querySelector('#home-sync-albums-btn svg');
    if (syncBtnIcon) {
      syncBtnIcon.id = 'home-sync-albums-icon';
    }

    container.querySelector('#home-randomize-albums-btn')?.addEventListener('click', () => {
      randomizeActivityCovers();
    });

    container.querySelector('#home-sync-albums-btn')?.addEventListener('click', () => {
      void fetchActivityAlbumsFromCloud(true);
    });

    renderActivityAlbumsGrid();
  };

  render();
  startRealtimeAlbumSync();
  void fetchActivityAlbumsFromCloud(false);
}

export function mountScheduleView(container, actions) {
  let editingSlot = null;
  let detailFilter = 'all';

  const render = () => {
    const state = actions.getState();
    const getSlot = (day, period) => getScheduleSlot(state.schedule, day, period);

    const s22Count = state.schedule.filter((s) => s.subjectCode.includes('ส22107')).length;
    const s23Count = state.schedule.filter((s) => s.subjectCode.includes('ส23105')).length;
    const otherCount = state.schedule.length - s22Count - s23Count;

    const isEmbed = Boolean(actions?.isEmbedMode?.());

    const refImageHtml = state.scheduleReferenceUrl
      ? `<div class="rounded-xl border border-zinc-200 bg-white p-4">
          <div class="mb-3 flex items-center justify-between">
            <span class="text-sm font-semibold text-black">ภาพตารางสอนต้นฉบับ (ภาคเรียนที่ 2 ปีการศึกษา 2569)</span>
            ${
              isEmbed
                ? ''
                : '<button type="button" id="sch-remove-ref-img" class="text-xs font-medium text-red-600 hover:underline">นำภาพอ้างอิงออก</button>'
            }
          </div>
          <img src="${escapeHtml(safeUrl(state.scheduleReferenceUrl))}" alt="ตารางสอน ภาคเรียนที่ 2 ปีการศึกษา 2569 นางสาวพัชรา ทาเอื้อ" class="max-h-[460px] w-full rounded-lg border border-zinc-200 object-contain bg-zinc-50" />
        </div>`
      : '';

    const tableRowsHtml = SCHEDULE_DAYS.map((day) => {
      const cells = SCHEDULE_PERIODS.map((p) => {
        const slot = getSlot(day, p.num);
        const content = slot
          ? `<span class="block font-mono text-[11px] font-bold text-[#742B90] truncate">${escapeHtml(slot.subjectCode)}</span>
             <span class="block line-clamp-2 text-[11px] font-medium leading-snug text-black">${escapeHtml(slot.subjectName)}</span>
             <span class="flex items-center justify-between gap-1 text-[10px] text-zinc-600 tabular-nums">
               <span class="truncate">${escapeHtml(slot.classroom)}</span>
               <span class="shrink-0">${escapeHtml(slot.room)}</span>
             </span>`
          : `<span class="m-auto text-[11px]">+ เพิ่มคาบ</span>`;

        const isMatched = slot ? matchesScheduleFilter(slot, detailFilter) : true;
        const boxClass = slot
          ? detailFilter !== 'all'
            ? isMatched
              ? 'border-2 border-[#742B90] bg-[#F4ECF7] text-black shadow-xs'
              : 'border border-zinc-200 bg-zinc-50 text-zinc-400 opacity-35'
            : slot.isActivity
              ? 'border border-zinc-300 bg-zinc-100 text-black hover:border-[#742B90]'
              : 'border border-[#742B90]/25 bg-[#F7F1FA] text-black hover:border-[#742B90]'
          : 'border border-dashed border-zinc-200 bg-white text-zinc-400 hover:border-[#742B90] hover:text-[#742B90]';

        return `<td class="p-1.5 align-top">
          ${
            isEmbed
              ? `<div class="flex min-h-[86px] w-full flex-col justify-between rounded-lg p-2 text-left ${boxClass}">${
                  slot ? content : '<span class="m-auto text-[11px] text-zinc-300">—</span>'
                }</div>`
              : `<button
            type="button"
            data-sch-day="${escapeHtml(day)}"
            data-sch-period="${p.num}"
            data-sch-time="${escapeHtml(p.time)}"
            title="${slot ? escapeHtml(`${slot.subjectCode} ${slot.subjectName}`) : 'เพิ่มคาบเรียน'}"
            class="flex min-h-[86px] w-full flex-col justify-between rounded-lg p-2 text-left transition-colors ${boxClass}"
          >${content}</button>`
          }
        </td>`;
      }).join('');

      return `<tr class="divide-x divide-zinc-200">
        <th scope="row" class="bg-zinc-50 px-3 py-4 text-left font-bold text-black whitespace-nowrap">${escapeHtml(day)}</th>
        ${cells}
      </tr>`;
    }).join('');

    const modalHtml = editingSlot
      ? `<div class="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0F35]/60 backdrop-blur-xs p-4" role="dialog" aria-modal="true" aria-labelledby="sch-modal-title">
          <form id="sch-cell-form" class="w-full max-w-md space-y-4 rounded-2xl border border-[#B98CCA] bg-white p-6 shadow-xl">
            <h2 id="sch-modal-title" class="km-h2">
              แก้ไขตารางสอน · วัน${escapeHtml(editingSlot.day)} คาบที่ ${editingSlot.period} (${escapeHtml(editingSlot.timeRange)})
            </h2>
            <div id="sch-cell-err" class="hidden rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700"></div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label for="sch-code" class="km-label">รหัสวิชา / กิจกรรม</label>
                <input id="sch-code" type="text" value="${escapeHtml(editingSlot.subjectCode)}" class="km-input" />
              </div>
              <div>
                <label for="sch-room" class="km-label">ห้องเรียน</label>
                <input id="sch-room" type="text" value="${escapeHtml(editingSlot.room)}" class="km-input" />
              </div>
            </div>
            <div>
              <label for="sch-name" class="km-label">ชื่อรายวิชา / กิจกรรม</label>
              <input id="sch-name" type="text" value="${escapeHtml(editingSlot.subjectName)}" class="km-input" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label for="sch-class" class="km-label">ชั้นเรียน</label>
                <input id="sch-class" type="text" value="${escapeHtml(editingSlot.classroom)}" class="km-input" />
              </div>
              <div class="flex items-end pb-2">
                <label for="sch-activity" class="flex items-center gap-2 text-xs font-semibold text-[#431853]">
                  <input id="sch-activity" type="checkbox" ${editingSlot.isActivity ? 'checked' : ''} class="h-4 w-4 accent-[#742B90]" />
                  คาบกิจกรรม / PLC
                </label>
              </div>
            </div>
            <div class="flex items-center justify-between pt-2">
              ${
                editingSlot.subjectCode
                  ? '<button type="button" id="sch-clear-cell" class="text-xs font-semibold text-red-600 hover:underline">ลบคาบนี้</button>'
                  : '<span></span>'
              }
              <div class="flex gap-2">
                <button type="button" id="sch-cancel-cell" class="km-btn-secondary">ยกเลิก</button>
                <button type="submit" class="km-btn-primary">บันทึก</button>
              </div>
            </div>
          </form>
        </div>`
      : '';

    const scheduleHeroHtml = renderPageHeroHeaderHtml({
      eyebrowHtml: `${iconSvg('calendar', 'h-3.5 w-3.5 text-[#FDE68A]')}<span>PROFILE · ตารางสอนภาคเรียนที่ 2 ปีการศึกษา 2569 · จำนวนคาบสอน 17 คาบ</span>`,
      titleHtml: `ตารางสอน ${escapeHtml(state.profile.fullName)}`,
      subtitleHtml: `<p class="m-0">${escapeHtml(state.profile.subjectGroup)}${
        isEmbed ? '' : ' · คลิกที่ช่องคาบเรียนใดก็ได้เพื่อเพิ่มหรือแก้ไขรายวิชา หรือแนบภาพต้นฉบับตารางสอน'
      }</p>`,
      actionsHtml: isEmbed
        ? ''
        : `<label for="sch-ref-upload" class="km-btn-hero-gold">
            ${iconSvg('upload', 'h-4 w-4')}
            <span>แนบไฟล์ภาพตารางสอน</span>
            <input id="sch-ref-upload" type="file" accept="image/*" class="sr-only" />
          </label>`,
    });

    container.innerHTML = `<div class="km-page">
      ${scheduleHeroHtml}

      ${refImageHtml}

      <section class="km-card">
        <div class="km-card-head-soft">
          <h2 class="km-h2">ตารางสอนรายคาบ (จันทร์ – ศุกร์)</h2>
          <div class="flex flex-wrap items-center gap-1.5 text-xs">
            <span class="font-semibold text-[#6B4A7A]">ตัวกรอง:</span>
            ${[
              { id: 'all', label: `ทั้งหมด (${state.schedule.length})` },
              { id: 'ส22107', label: `ส22107 ม.2 (${s22Count})` },
              { id: 'ส23105', label: `ส23105 ม.3 (${s23Count})` },
              { id: 'other', label: `ส20232 / กิจกรรม (${otherCount})` },
            ]
              .map(
                (f) => `<button type="button" data-detail-sch-filter="${f.id}" class="rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  detailFilter === f.id
                    ? 'border-[#742B90] bg-[#742B90] text-white'
                    : 'border-[#D5B9E1] bg-white text-[#431853] hover:bg-[#F4ECF7]'
                }">${escapeHtml(f.label)}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="km-card-body space-y-3">
          <div class="km-table-wrap">
            <table class="km-table min-w-[1080px]">
              <caption class="sr-only">ตารางสอนรายคาบ ภาคเรียนที่ 2 ปีการศึกษา 2569</caption>
              <thead>
                <tr>
                  <th scope="col" class="w-24 border-r border-white/20 text-left whitespace-nowrap">วัน / คาบ</th>
                  ${SCHEDULE_PERIODS.map(
                    (p) => `<th scope="col" class="border-r border-white/20 px-2 py-2.5 text-center last:border-r-0">
                      <span class="block tabular-nums whitespace-nowrap">${p.num}</span>
                      <span class="mt-0.5 block font-mono text-[11px] font-normal text-white/85 tabular-nums whitespace-nowrap">${p.time}</span>
                    </th>`
                  ).join('')}
                </tr>
              </thead>
              <tbody>${tableRowsHtml}</tbody>
            </table>
          </div>
          <p class="text-xs text-zinc-600">หมายเหตุ: ตารางเรียน ทดลองใช้งาน ระหว่างวันที่ 26 - 30 ตุลาคม 2569 (ปรับปรุงแก้ไข ณ วันที่ 24 ต.ค. 69)</p>
        </div>
      </section>
      ${modalHtml}
    </div>`;

    container.querySelectorAll('[data-detail-sch-filter]').forEach((btn) => {
      btn.onclick = () => {
        const next = btn.dataset.detailSchFilter;
        if (next) {
          detailFilter = next;
          render();
        }
      };
    });

    const refUpload = container.querySelector('#sch-ref-upload');
    if (refUpload) {
      refUpload.onchange = async () => {
        const file = refUpload.files?.[0];
        if (!file) return;
        const dataUrl = await readFileAsDataUrl(file);
        actions.updateScheduleImage(dataUrl);
      };
    }

    const removeRefBtn = container.querySelector('#sch-remove-ref-img');
    if (removeRefBtn) {
      removeRefBtn.onclick = () => actions.updateScheduleImage('');
    }

    container.querySelectorAll('[data-sch-day]').forEach((btn) => {
      btn.onclick = () => {
        const day = btn.dataset.schDay;
        const period = Number(btn.dataset.schPeriod);
        const timeRange = btn.dataset.schTime || '';
        const existing = getSlot(day, period);
        editingSlot = existing
          ? { ...existing }
          : {
              id: `sc-${Date.now()}`,
              day,
              period,
              timeRange,
              subjectCode: '',
              subjectName: '',
              classroom: '',
              room: '',
              isActivity: false,
            };
        render();
      };
    });

    const cellForm = container.querySelector('#sch-cell-form');
    if (cellForm && editingSlot) {
      const currentEditing = editingSlot;
      cellForm.onsubmit = (e) => {
        e.preventDefault();
        const subjectCode = container.querySelector('#sch-code')?.value.trim() ?? '';
        const subjectName = container.querySelector('#sch-name')?.value.trim() ?? '';
        const classroom = container.querySelector('#sch-class')?.value.trim() ?? '';
        const room = container.querySelector('#sch-room')?.value.trim() ?? '';
        const isActivity = Boolean(container.querySelector('#sch-activity')?.checked);
        const errEl = container.querySelector('#sch-cell-err');

        if (!subjectCode || !subjectName) {
          if (errEl) {
            errEl.textContent = 'กรุณาระบุรหัสวิชาและชื่อวิชา';
            errEl.classList.remove('hidden');
          }
          return;
        }
        const filtered = state.schedule.filter(
          (s) => !(s.day === currentEditing.day && s.period === currentEditing.period)
        );
        const updated = {
          ...currentEditing,
          subjectCode,
          subjectName,
          classroom,
          room,
          isActivity,
        };
        editingSlot = null;
        actions.updateSchedule([...filtered, updated]);
      };

      const clearBtn = container.querySelector('#sch-clear-cell');
      if (clearBtn) {
        clearBtn.onclick = () => {
          const filtered = state.schedule.filter(
            (s) => !(s.day === currentEditing.day && s.period === currentEditing.period)
          );
          editingSlot = null;
          actions.updateSchedule(filtered);
        };
      }

      const cancelBtn = container.querySelector('#sch-cancel-cell');
      if (cancelBtn) {
        cancelBtn.onclick = () => {
          editingSlot = null;
          render();
        };
      }
    }
  };

  render();
}

export function mountWorkloadView(container, actions) {
  const render = () => {
    const isEmbed = Boolean(actions?.isEmbedMode?.());
    const workload = actions.getState().workload;
    const totalHours = workload.reduce((sum, item) => sum + item.hoursPerWeek, 0);

    const rowsHtml = workload
      .map(
        (item) => `<tr>
          <td class="font-semibold text-[#742B90]">${escapeHtml(item.category)}</td>
          <td class="font-bold text-[#2A0F35]">${escapeHtml(item.taskTitle)}</td>
          <td class="text-zinc-600">${escapeHtml(item.detail)}</td>
          <td class="text-right font-mono font-bold text-[#2A0F35] tabular-nums">${item.hoursPerWeek}</td>
          ${
            isEmbed
              ? ''
              : `<td class="text-right">
            <button type="button" data-wl-del="${escapeHtml(item.id)}" aria-label="ลบภาระงาน ${escapeHtml(item.taskTitle)}" class="rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600">
              ${iconSvg('trash-2', 'h-4 w-4')}
            </button>
          </td>`
          }
        </tr>`
      )
      .join('');

    const addFormHtml = isEmbed
      ? ''
      : `<section class="km-card">
      <div class="km-card-head-soft">
        <h2 class="km-h2">เพิ่มรายการภาระงาน</h2>
      </div>
      <form id="wl-add-form" class="km-card-body space-y-4">
        <div id="wl-err" class="hidden rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700"></div>
        <div class="grid gap-3 sm:grid-cols-4">
          <select id="wl-cat" aria-label="หมวดภาระงาน" class="km-input mt-0">
            <option value="1. งานสอนตามตารางสอน">1. งานสอนตามตารางสอน</option>
            <option value="2. งานส่งเสริมและสนับสนุนการจัดการเรียนรู้">2. งานส่งเสริมและสนับสนุนการจัดการเรียนรู้</option>
            <option value="3. งานพัฒนาตนเองและวิชาชีพ (PLC)">3. งานพัฒนาตนเองและวิชาชีพ (PLC)</option>
            <option value="4. งานตอบสนองนโยบายและจุดเน้นโรงเรียน">4. งานตอบสนองนโยบายและจุดเน้นโรงเรียน</option>
          </select>
          <input id="wl-title" type="text" aria-label="ชื่องานหรือรายวิชา" placeholder="ชื่องาน / รายวิชา" class="km-input mt-0" />
          <input id="wl-detail" type="text" aria-label="รายละเอียดเพิ่มเติม" placeholder="รายละเอียดเพิ่มเติม" class="km-input mt-0" />
          <div class="flex gap-2">
            <input id="wl-hours" type="number" min="0.5" step="0.5" value="2" aria-label="จำนวนชั่วโมงต่อสัปดาห์" class="km-input mt-0 w-24 tabular-nums" />
            <button type="submit" class="km-btn-primary flex-1">
              ${iconSvg('plus', 'h-4 w-4')}
              <span>เพิ่ม</span>
            </button>
          </div>
        </div>
      </form>
    </section>`;

    const workloadHeroHtml = renderPageHeroHeaderHtml({
      eyebrowHtml: `${iconSvg('clipboard-list', 'h-3.5 w-3.5 text-[#FDE68A]')}<span>PROFILE · ภาระงานครู</span>`,
      titleHtml: 'สรุปภาระงานตามมาตรฐานตำแหน่ง (ก.ค.ศ.)',
      subtitleHtml: '<p class="m-0">ชั่วโมงปฏิบัติงานสอนและงานสนับสนุนการจัดการเรียนรู้รายสัปดาห์</p>',
      actionsHtml: `<div class="km-btn-hero-gold cursor-default tabular-nums">
        ${iconSvg('clock', 'h-4 w-4')}
        <span>รวม ${totalHours} ชั่วโมง / สัปดาห์</span>
      </div>`,
    });

    container.innerHTML = `<div class="km-page">
      ${workloadHeroHtml}

      <section class="km-card">
        <div class="km-card-head-soft">
          <h2 class="km-h2">รายการภาระงานประจำสัปดาห์</h2>
          <span class="text-xs font-semibold text-[#742B90] tabular-nums">${workload.length} รายการ</span>
        </div>
        <div class="km-card-body">
          <div class="km-table-wrap">
            <table class="km-table">
              <caption class="sr-only">สรุปภาระงานครูประจำสัปดาห์ตามมาตรฐานตำแหน่ง ก.ค.ศ.</caption>
              <thead>
                <tr>
                  <th scope="col">หมวดภาระงาน</th>
                  <th scope="col">รายการปฏิบัติงาน</th>
                  <th scope="col">รายละเอียด</th>
                  <th scope="col" class="text-right">ชม./สัปดาห์</th>
                  ${isEmbed ? '' : '<th scope="col" class="text-right">ลบ</th>'}
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>
      </section>
      ${addFormHtml}
    </div>`;

    const form = container.querySelector('#wl-add-form');
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const cat = container.querySelector('#wl-cat')?.value ?? '1. งานสอนตามตารางสอน';
        const title = container.querySelector('#wl-title')?.value.trim() ?? '';
        const detail = container.querySelector('#wl-detail')?.value.trim() ?? '';
        const hoursRaw = container.querySelector('#wl-hours')?.value ?? '0';
        const errEl = container.querySelector('#wl-err');

        if (!title) {
          if (errEl) {
            errEl.textContent = 'กรุณาระบุชื่องานในภาระงาน';
            errEl.classList.remove('hidden');
          }
          return;
        }
        const hrs = Number(hoursRaw);
        if (Number.isNaN(hrs) || hrs <= 0) {
          if (errEl) {
            errEl.textContent = 'กรุณาระบุจำนวนชั่วโมงต่อสัปดาห์ให้ถูกต้อง';
            errEl.classList.remove('hidden');
          }
          return;
        }
        const nextItem = {
          id: `wl-${Date.now()}`,
          category: cat,
          taskTitle: title,
          hoursPerWeek: hrs,
          detail: detail || '-',
        };
        actions.updateWorkload([...workload, nextItem]);
      };
    }

    container.querySelectorAll('[data-wl-del]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.wlDel;
        actions.updateWorkload(workload.filter((w) => w.id !== id));
      };
    });
  };

  render();
}
