import { INITIAL_KM_STATE } from '../data/seedData.js';
import {
  buildGoogleSitesStructureCatalog,
  generatePureHtmlMenuWidget,
  renderGoogleSitesMenuStructureDiagramHtml,
} from '../utils/googleSitesCatalog.js';
import { generateAppsScriptCode, validateAppsScriptUrl } from '../utils/kmLogic.js';
import { generatePureHtmlGoogleSitesPage } from '../utils/pureHtmlExport.js';
import {
  buildGoogleSitesInstallGuideHtml,
  buildGoogleSitesInstallGuideText,
  buildGoogleSitesZipBlob,
  DEFAULT_GOOGLE_SITES_ZIP_FILENAME,
} from '../utils/googleSitesZip.js';
import { escapeHtml, safeUrl } from './dom.js';
import { iconSvg } from './icons.js';

let gsBannerOverride = '';
let gsAvatarOverride = '';
let gsNotice = '';
let gsError = '';
let gsMenuLayout = 'horizontal';
let gsSitesBaseUrl = '';
let gsShowMenuPreview = false;
let gsMenuCodeOpen = false;
let gsTocFilterGroup = 'all';
let gsTocSearch = '';
let gsSelectedEntryKey = 'page:home';
let gsShowSelectedPreview = false;
let gsShowSelectedCode = false;
let gsShowAdvancedAppsScript = false;
let gsZipBusy = false;
let gsShowGuidePreview = false;

function downloadBlobFile(fileName, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadTextFile(fileName, content, mimeType = 'text/html;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  downloadBlobFile(fileName, blob);
}

export function mountGoogleSitesExportView(container, actions) {
  const initial = actions.getState();
  let driveFolderIdInput = initial.sync.driveFolderId || INITIAL_KM_STATE.sync.driveFolderId;
  let scriptUrlInput = initial.sync.appsScriptUrl || '';

  const buildHtmlOutput = (extraOptions = {}) => {
    const latest = actions.getState();
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return generatePureHtmlGoogleSitesPage(latest, {
      appsScriptUrl: scriptUrlInput.trim(),
      assetBaseUrl: origin,
      bannerUrlOverride: gsBannerOverride.trim() || undefined,
      avatarUrlOverride: gsAvatarOverride.trim() || undefined,
      embedMode: extraOptions.embedMode ?? 'google-sites',
      ...extraOptions,
    });
  };

  const getExportPackageOptions = () => {
    const latest = actions.getState();
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return {
      googleSitesBaseUrl: gsSitesBaseUrl.trim(),
      assetBaseUrl: origin,
      appsScriptUrl: scriptUrlInput.trim(),
      driveFolderId: driveFolderIdInput.trim() || latest.sync.driveFolderId,
      bannerUrlOverride: gsBannerOverride.trim() || undefined,
      avatarUrlOverride: gsAvatarOverride.trim() || undefined,
    };
  };

  const buildMenuHtml = () => {
    const latest = actions.getState();
    return generatePureHtmlMenuWidget(latest, {
      layout: gsMenuLayout,
      googleSitesBaseUrl: gsSitesBaseUrl.trim(),
      activeKey: gsSelectedEntryKey,
    });
  };

  const copyTextSafely = async (text, noticeMsg, toastMsg) => {
    try {
      await navigator.clipboard.writeText(text);
      gsError = '';
      gsNotice = noticeMsg;
      actions.showToast(toastMsg);
    } catch {
      gsNotice = '';
      gsError = 'ไม่สามารถคัดลอกอัตโนมัติได้ กรุณากดปุ่มดูตัวอย่างโค้ดแล้วคัดลอกข้อความโดยตรง';
      actions.showToast('คัดลอกไปยังคลิปบอร์ดไม่สำเร็จ');
    }
    render();
  };

  const render = () => {
    const state = actions.getState();
    const catalog = buildGoogleSitesStructureCatalog(state);
    const scriptCheck = validateAppsScriptUrl(scriptUrlInput);

    const selectedEntry =
      catalog.entries.find((e) => e.key === gsSelectedEntryKey) || catalog.entries[0];
    if (selectedEntry) {
      gsSelectedEntryKey = selectedEntry.key;
    }

    const menuHtml = buildMenuHtml();
    const menuKb = Math.round(new Blob([menuHtml]).size / 1024);

    const fullHtml = buildHtmlOutput({ embedMode: 'google-sites' });
    const fullKb = Math.round(new Blob([fullHtml]).size / 1024);

    const selectedEntryHtml = selectedEntry
      ? buildHtmlOutput(selectedEntry.exportOptions)
      : '';
    const selectedEntryKb = selectedEntryHtml
      ? Math.round(new Blob([selectedEntryHtml]).size / 1024)
      : 0;

    const cleanSearch = gsTocSearch.trim().toLowerCase();
    const filteredEntries = catalog.entries.filter((entry) => {
      if (gsTocFilterGroup !== 'all' && entry.groupId !== gsTocFilterGroup) {
        return false;
      }
      if (!cleanSearch) return true;
      return (
        entry.title.toLowerCase().includes(cleanSearch) ||
        entry.subtitle.toLowerCase().includes(cleanSearch) ||
        entry.googleSitesPageName.toLowerCase().includes(cleanSearch) ||
        entry.suggestedSlug.toLowerCase().includes(cleanSearch)
      );
    });

    const diagramHtml = renderGoogleSitesMenuStructureDiagramHtml(catalog, gsSelectedEntryKey);
    const safeSitesPreviewUrl = gsSitesBaseUrl.trim() ? safeUrl(gsSitesBaseUrl.trim(), '') : '';

    container.innerHTML = `<div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-4 lg:flex-row lg:items-end">
        <div>
          <div class="text-xs font-semibold text-[#742B90]">GOOGLE SITES · SEPARATED MENU &amp; CONTENT EMBED SYSTEM</div>
          <h1 class="mt-1 text-2xl font-bold text-black">ส่งขึ้น Google Sites แบบแยกหน้าเมนูและเนื้อหา</h1>
          <p class="mt-1 text-sm text-zinc-600">
            คัดลอกโค้ด HTML + CSS + JS แบบแยกส่วนระหว่าง <strong>“เมนูนำทาง”</strong> กับ <strong>“เนื้อหาเฉพาะหน้า”</strong> พร้อมรูปภาพโครงสร้างเมนูและสารบัญให้ฝังโค้ดได้ทันทีโดยไม่ต้องเขียนพารามิเตอร์เอง
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            id="gs-download-zip-btn"
            ${gsZipBusy ? 'disabled' : ''}
            class="inline-flex items-center gap-1.5 rounded-lg bg-[#742B90] px-4 py-2 text-xs font-semibold text-white hover:bg-[#581E6E] disabled:opacity-60"
          >
            ${iconSvg('download', 'h-4 w-4')}
            <span>${gsZipBusy ? 'กำลังสร้างไฟล์ ZIP...' : `ดาวน์โหลด ZIP ทั้งชุด (${catalog.entries.length + 8} ไฟล์)`}</span>
          </button>
          <a
            href="/km-google-sites.html"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-lg border border-[#742B90] bg-white px-3.5 py-2 text-xs font-semibold text-[#742B90] hover:bg-[#F7F1FA]"
          >
            ${iconSvg('external-link', 'h-3.5 w-3.5')}
            <span>เปิดดูแบบรวมทั้งระบบ</span>
          </a>
          <button type="button" id="gs-download-html-btn" class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-black hover:bg-zinc-50">
            ${iconSvg('download', 'h-4 w-4')}
            <span>โหลดไฟล์รวม (${fullKb} KB)</span>
          </button>
        </div>
      </div>

      ${gsNotice ? `<div role="status" class="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">${escapeHtml(gsNotice)}</div>` : ''}
      ${gsError ? `<div role="alert" class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">${escapeHtml(gsError)}</div>` : ''}

      <!-- 0. Complete ZIP Package & Installation Guide Banner -->
      <section class="rounded-2xl border-[1.5px] border-[#742B90] bg-gradient-to-br from-[#FAF6FB] via-white to-[#F4ECF7]/70 p-5 shadow-[0_6px_24px_-4px_rgba(116,43,144,0.12)] space-y-4">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div class="inline-flex items-center gap-1.5 rounded-md bg-[#742B90] px-2.5 py-1 text-[11px] font-bold text-white">
              ${iconSvg('layers', 'h-3.5 w-3.5')}
              <span>ALL-IN-ONE ZIP BUNDLE · แยกหน้าเมนู + เนื้อหา + คู่มือติดตั้งละเอียด</span>
            </div>
            <h2 class="mt-2 text-lg font-bold text-black">ดาวน์โหลดแพ็กเกจไฟล์ HTML ทั้งชุดพร้อมคู่มือติดตั้ง (.ZIP)</h2>
            <p class="mt-0.5 text-xs text-zinc-600">
              รวมไฟล์ <strong>เมนูนำทาง (แนวนอน &amp; แนวตั้ง)</strong> + <strong>ไฟล์เนื้อหาแยกหน้าครบทั้ง ${catalog.entries.length} หน้า</strong> + <strong>คู่มือการติดตั้งอย่างละเอียด (HTML &amp; TXT)</strong> + ไฟล์รวมและ Apps Script ไว้ในไฟล์เดียว
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              id="gs-download-zip-card-btn"
              ${gsZipBusy ? 'disabled' : ''}
              class="inline-flex items-center gap-1.5 rounded-xl bg-[#742B90] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#581E6E] disabled:opacity-60"
            >
              ${iconSvg('download', 'h-4 w-4')}
              <span>${gsZipBusy ? 'กำลังบีบอัดไฟล์ ZIP...' : `ดาวน์โหลด ${DEFAULT_GOOGLE_SITES_ZIP_FILENAME}`}</span>
            </button>
            <button type="button" id="gs-toggle-guide-preview-btn" class="inline-flex items-center gap-1.5 rounded-xl border border-[#742B90] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#742B90] hover:bg-[#F7F1FA]">
              ${iconSvg('book-open', 'h-4 w-4')}
              <span>${gsShowGuidePreview ? 'ซ่อนตัวอย่างคู่มือติดตั้ง' : 'อ่านคู่มือติดตั้งอย่างละเอียด'}</span>
            </button>
            <button type="button" id="gs-download-guide-html-btn" class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-xs font-semibold text-black hover:bg-zinc-50">
              ${iconSvg('file-text', 'h-3.5 w-3.5')}
              <span>โหลดคู่มือ (.html)</span>
            </button>
            <button type="button" id="gs-download-guide-txt-btn" class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-xs font-semibold text-black hover:bg-zinc-50">
              ${iconSvg('file-text', 'h-3.5 w-3.5')}
              <span>โหลดคู่มือ (.txt)</span>
            </button>
          </div>
        </div>

        <div class="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div class="rounded-xl border border-[#D5B9E1] bg-white p-3">
            <div class="font-bold text-[#742B90]">00 · คู่มือติดตั้งละเอียด (2 ไฟล์)</div>
            <p class="mt-1 text-[11px] text-zinc-600">ไฟล์คู่มือเปิดดูในเบราว์เซอร์ (พร้อมตารางจับคู่ 22 หน้า) และไฟล์ข้อความ .txt</p>
          </div>
          <div class="rounded-xl border border-[#D5B9E1] bg-white p-3">
            <div class="font-bold text-[#742B90]">01-เมนูนำทาง/ (2 ไฟล์)</div>
            <p class="mt-1 text-[11px] text-zinc-600">มีทั้ง <code>km-menu-horizontal.html</code> (แนวนอน) และ <code>km-menu-vertical.html</code> (แนวตั้ง)</p>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
            <div class="font-bold text-emerald-800">02-เนื้อหาแยกหน้า/ (${catalog.entries.length} ไฟล์)</div>
            <p class="mt-1 text-[11px] text-zinc-600">แยกไฟล์ .html ล็อกเนื้อหาเฉพาะหน้าครบทุกเมนู วางใน Google Sites ได้เลย</p>
          </div>
          <div class="rounded-xl border border-zinc-200 bg-white p-3">
            <div class="font-bold text-black">03-รวม &amp; 04-Apps Script (4 ไฟล์)</div>
            <p class="mt-1 text-[11px] text-zinc-600">ไฟล์รวมทั้งระบบ, <code>Code.gs</code>, <code>Index.html</code> และ <code>README-Apps-Script.txt</code></p>
          </div>
        </div>

        ${
          gsShowGuidePreview
            ? `<div class="rounded-xl border border-[#D5B9E1] bg-white p-3 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-bold text-[#742B90]">ตัวอย่างคู่มือการติดตั้ง (00-คู่มือการติดตั้ง-Google-Sites.html)</span>
                  <span class="text-[11px] text-zinc-500">รวมอยู่ภายในไฟล์ ZIP แล้ว</span>
                </div>
                <iframe
                  title="ตัวอย่างคู่มือการติดตั้ง Google Sites"
                  srcdoc="${escapeHtml(buildGoogleSitesInstallGuideHtml(state, catalog, getExportPackageOptions()))}"
                  class="h-[520px] w-full rounded-lg border border-zinc-200 bg-white"
                ></iframe>
              </div>`
            : ''
        }
      </section>

      <!-- 1. Visual Sitemap / Menu Structure Diagram -->
      ${diagramHtml}

      <!-- 2. Part 1: Separated Menu Embed Widget -->
      <section class="rounded-2xl border-[1.5px] border-[#B98CCA] bg-[#FAF6FB]/65 p-5 space-y-4">
        <div class="flex flex-col justify-between gap-3 border-b border-[#D5B9E1] pb-3 sm:flex-row sm:items-center">
          <div>
            <div class="text-xs font-bold text-[#742B90]">ส่วนที่ 1 · โค้ดแถบเมนูนำทางแยก (MENU EMBED CODE)</div>
            <h2 class="mt-0.5 text-lg font-bold text-black">สร้างโค้ดเมนูสำหรับวางบนหัวเว็บหรือแถบข้างของ Google Sites</h2>
            <p class="mt-0.5 text-xs text-zinc-600">ไฟล์เมนูขนาดกะทัดรัด (<span id="gs-menu-subtitle-size">${menuKb} KB</span>) มี CSS/JS ในตัว ใช้คู่กับการสร้างหน้าย่อยใน Google Sites ได้ทั้งแบบแนวนอนและแนวตั้ง</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" id="gs-copy-menu-btn" class="inline-flex items-center gap-1.5 rounded-lg bg-[#742B90] px-4 py-2 text-xs font-semibold text-white hover:bg-[#581E6E]">
              ${iconSvg('copy', 'h-3.5 w-3.5')}
              <span>คัดลอกโค้ดเมนู (<span id="gs-copy-menu-size">${menuKb} KB</span>)</span>
            </button>
            <button type="button" id="gs-download-menu-btn" class="inline-flex items-center gap-1.5 rounded-lg border border-[#742B90] bg-white px-3.5 py-2 text-xs font-semibold text-[#742B90] hover:bg-[#F7F1FA]">
              ${iconSvg('download', 'h-3.5 w-3.5')}
              <span>โหลด km-menu.html</span>
            </button>
          </div>
        </div>

        <div class="grid gap-4 lg:grid-cols-3">
          <div>
            <label for="gs-menu-layout" class="block text-xs font-semibold text-black">รูปแบบการแสดงผลเมนู</label>
            <select id="gs-menu-layout" class="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-black">
              <option value="horizontal" ${gsMenuLayout === 'horizontal' ? 'selected' : ''}>แถบเมนูแนวนอนแบบหมวดหมู่ (วางส่วนหัวหน้า)</option>
              <option value="vertical" ${gsMenuLayout === 'vertical' ? 'selected' : ''}>เมนูแนวตั้งกาง/พับหมวด (วางคอลัมน์ด้านซ้าย)</option>
            </select>
          </div>
          <div class="lg:col-span-2">
            <label for="gs-sites-base-url" class="block text-xs font-semibold text-black">ลิงก์ Google Sites หลักของคุณ (ไม่บังคับ — ใช้ผูกปุ่มเมนูไปแต่ละหน้าอัตโนมัติ)</label>
            <input
              id="gs-sites-base-url"
              type="url"
              value="${escapeHtml(gsSitesBaseUrl)}"
              placeholder="เช่น https://sites.google.com/nssc.ac.th/patchara-km (เว้นว่างได้)"
              class="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-xs text-black"
            />
            <p id="gs-sites-base-url-hint" class="mt-1 text-[11px] text-zinc-500">
              ${
                safeSitesPreviewUrl
                  ? `ระบบจะเชื่อมลิงก์เมนูแต่ละรายการไปที่ ${escapeHtml(safeSitesPreviewUrl.replace(/\/+$/, ''))}/[ชื่อสลักหน้า]`
                  : 'หากเว้นว่าง ระบบจะแสดงปุ่มเมนูพร้อมสลักหน้า (/home, /dashboard, ...) ให้คลิกดูโครงสร้างได้ทันที'
              }
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button type="button" id="gs-toggle-menu-preview-btn" class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-zinc-50">
            ${iconSvg('eye', 'h-3.5 w-3.5')}
            <span>${gsShowMenuPreview ? 'ซ่อนตัวอย่างเมนูสด' : 'แสดงตัวอย่างเมนูสด'}</span>
          </button>
          <button type="button" id="gs-toggle-menu-code-btn" class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-zinc-50">
            ${iconSvg('code', 'h-3.5 w-3.5')}
            <span>${gsMenuCodeOpen ? 'ซ่อนโค้ด HTML เมนู' : 'ดูโค้ด HTML เมนู'}</span>
          </button>
        </div>

        ${
          gsShowMenuPreview
            ? `<div class="rounded-xl border border-[#D5B9E1] bg-white p-3 space-y-2">
                <div class="text-[11px] font-bold text-[#742B90]">ตัวอย่างการแสดงผลเมนูเมื่อนำไปวางบน Google Sites (${gsMenuLayout === 'vertical' ? 'แนวตั้ง' : 'แนวนอน'})</div>
                <iframe
                  id="gs-menu-preview-iframe"
                  title="ตัวอย่างเมนูนำทาง Google Sites"
                  srcdoc="${escapeHtml(menuHtml)}"
                  class="w-full rounded-lg border border-zinc-200 bg-white ${gsMenuLayout === 'vertical' ? 'h-[420px]' : 'h-[290px]'}"
                ></iframe>
              </div>`
            : ''
        }

        ${
          gsMenuCodeOpen
            ? `<div class="rounded-xl border border-zinc-200 bg-white p-3 space-y-2">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-[#742B90]">โค้ด HTML + CSS + JS เฉพาะส่วนเมนูนำทาง</span>
                  <span id="gs-menu-code-size" class="font-mono text-[11px] text-zinc-500">${menuKb} KB</span>
                </div>
                <pre id="gs-menu-code-pre" class="max-h-72 overflow-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-[11px] leading-relaxed text-zinc-800">${escapeHtml(menuHtml)}</pre>
              </div>`
            : ''
        }
      </section>

      <!-- 3. Part 2: Complete Table of Contents (Menu <-> Content Embed Code) -->
      <section id="gs-toc-section" class="rounded-2xl border-[1.5px] border-[#B98CCA] bg-white p-5 shadow-[0_4px_20px_-2px_rgba(116,43,144,0.08)] space-y-4">
        <div class="flex flex-col justify-between gap-3 border-b border-zinc-200 pb-4 lg:flex-row lg:items-end">
          <div>
            <div class="text-xs font-bold text-[#047857]">ส่วนที่ 2 · สารบัญเมนูกับเนื้อหาที่จะฝังโค้ด (CONTENT EMBED DIRECTORY)</div>
            <h2 class="mt-0.5 text-lg font-bold text-black">สารบัญแยกหน้าเนื้อหาทั้ง ${catalog.entries.length} หน้า (คัดลอกวางได้เลย ไม่ต้องเขียนพารามิเตอร์)</h2>
            <p class="mt-0.5 text-xs text-zinc-600">ใน Google Sites ให้สร้างหน้าตามชื่อในตาราง → กด <strong>แทรก (Insert) → ฝัง (Embed) → ฝังโค้ด (Embed code)</strong> แล้ววางโค้ดของหน้านั้นได้ทันที</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <select id="gs-toc-group-filter" aria-label="กรองตามหมวดหมู่" class="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-black">
              <option value="all" ${gsTocFilterGroup === 'all' ? 'selected' : ''}>ทุกหมวด (${catalog.entries.length} หน้า)</option>
              ${catalog.groups
                .map(
                  (grp) =>
                    `<option value="${escapeHtml(grp.id)}" ${gsTocFilterGroup === grp.id ? 'selected' : ''}>${escapeHtml(grp.title)} (${grp.items.length})</option>`
                )
                .join('')}
            </select>
            <input
              id="gs-toc-search"
              type="search"
              value="${escapeHtml(gsTocSearch)}"
              placeholder="ค้นหาชื่อหน้าหรือหัวข้อ..."
              aria-label="ค้นหาหน้าในสารบัญ"
              class="w-48 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-black sm:w-56"
            />
          </div>
        </div>

        <div class="overflow-x-auto rounded-xl border border-zinc-200">
          <table class="w-full border-collapse text-left text-xs">
            <caption class="sr-only">สารบัญเมนูและโค้ดฝังเนื้อหาแยกหน้าสำหรับ Google Sites</caption>
            <thead>
              <tr class="border-b border-zinc-200 bg-[#FAF6FB] text-[#431853]">
                <th scope="col" class="px-3 py-2.5 font-bold text-center w-12">ที่</th>
                <th scope="col" class="px-3 py-2.5 font-bold">หมวด / ระดับเมนู</th>
                <th scope="col" class="px-3 py-2.5 font-bold">ชื่อเมนู &amp; หน้า Google Sites แนะนำ</th>
                <th scope="col" class="px-3 py-2.5 font-bold">สลัก URL / ชื่อไฟล์</th>
                <th scope="col" class="px-3 py-2.5 font-bold text-right">เครื่องมือฝังโค้ด (ไม่ต้องใส่พารามิเตอร์)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-zinc-200 bg-white">
              ${
                filteredEntries.length === 0
                  ? `<tr><td colspan="5" class="px-4 py-8 text-center text-zinc-500">ไม่พบรายการที่ตรงกับคำค้นหา</td></tr>`
                  : filteredEntries
                      .map((entry) => {
                        const isSelected = entry.key === gsSelectedEntryKey;
                        return `<tr class="${isSelected ? 'bg-[#F7F1FA]/80' : 'hover:bg-zinc-50'}">
                          <td class="px-3 py-2.5 text-center font-mono font-bold text-[#742B90]">${entry.index}</td>
                          <td class="px-3 py-2.5 align-top">
                            <span class="inline-block rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-700">${escapeHtml(entry.groupBadge)}</span>
                            <div class="mt-1 text-[11px] text-zinc-500 max-w-[200px]">${escapeHtml(entry.groupTitle)}</div>
                          </td>
                          <td class="px-3 py-2.5 align-top">
                            <div class="font-bold text-black">${escapeHtml(entry.title)}</div>
                            <div class="mt-0.5 text-[11px] text-zinc-600">${escapeHtml(entry.subtitle)}</div>
                          </td>
                          <td class="px-3 py-2.5 align-top font-mono text-[11px] text-zinc-700">
                            <div>/${escapeHtml(entry.suggestedSlug)}</div>
                            <div class="mt-0.5 text-zinc-400">${escapeHtml(entry.suggestedFileName)}</div>
                          </td>
                          <td class="px-3 py-2.5 align-top">
                            <div class="flex flex-wrap items-center justify-end gap-1.5">
                              <button
                                type="button"
                                data-gs-copy-entry="${escapeHtml(entry.key)}"
                                class="inline-flex items-center gap-1 rounded-lg bg-[#742B90] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#581E6E]"
                              >
                                ${iconSvg('copy', 'h-3 w-3')}
                                <span>คัดลอก Embed Code</span>
                              </button>
                              <button
                                type="button"
                                data-gs-download-entry="${escapeHtml(entry.key)}"
                                class="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-black hover:bg-zinc-50"
                              >
                                ${iconSvg('download', 'h-3 w-3')}
                                <span>โหลด .html</span>
                              </button>
                              <button
                                type="button"
                                data-gs-inspect-entry="${escapeHtml(entry.key)}"
                                class="inline-flex items-center gap-1 rounded-lg border ${
                                  isSelected ? 'border-[#742B90] bg-[#F7F1FA] text-[#742B90]' : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50'
                                } px-2.5 py-1.5 text-[11px] font-semibold"
                              >
                                ${iconSvg('eye', 'h-3 w-3')}
                                <span>ดูตัวอย่าง/โค้ด</span>
                              </button>
                            </div>
                          </td>
                        </tr>`;
                      })
                      .join('')
              }
            </tbody>
          </table>
        </div>

        <!-- Selected Entry Inspector -->
        ${
          selectedEntry
            ? `<div id="gs-entry-inspector" class="rounded-xl border border-[#D5B9E1] bg-[#FAF6FB] p-4 space-y-3">
                <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <div class="text-[11px] font-bold text-[#742B90]">รายการที่เลือกจากโครงสร้าง/สารบัญ (#${selectedEntry.index})</div>
                    <h3 class="mt-0.5 text-base font-bold text-black">${escapeHtml(selectedEntry.title)}</h3>
                    <p class="text-xs text-zinc-600">ไฟล์: <span class="font-mono">${escapeHtml(selectedEntry.suggestedFileName)}</span> · ขนาดพร้อมฝัง: <span class="font-mono font-semibold">${selectedEntryKb} KB</span> (ล็อกเนื้อหาเฉพาะหน้านี้ให้แล้วโดยอัตโนมัติ)</p>
                  </div>
                  <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <button type="button" id="gs-inspector-copy-btn" class="inline-flex items-center gap-1.5 rounded-lg bg-[#742B90] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#581E6E]">
                      ${iconSvg('copy', 'h-3.5 w-3.5')}
                      <span>คัดลอกโค้ดหน้านี้</span>
                    </button>
                    <button type="button" id="gs-inspector-toggle-preview-btn" class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-black hover:bg-zinc-50">
                      ${iconSvg('eye', 'h-3.5 w-3.5')}
                      <span>${gsShowSelectedPreview ? 'ซ่อนพรีวิวหน้านี้' : 'พรีวิวหน้านี้'}</span>
                    </button>
                    <button type="button" id="gs-inspector-toggle-code-btn" class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-black hover:bg-zinc-50">
                      ${iconSvg('code', 'h-3.5 w-3.5')}
                      <span>${gsShowSelectedCode ? 'ซ่อนโค้ด' : 'ดูโค้ด HTML'}</span>
                    </button>
                  </div>
                </div>

                ${
                  gsShowSelectedPreview
                    ? `<div class="rounded-xl border border-zinc-200 bg-white p-2">
                        <iframe
                          title="ตัวอย่างเนื้อหา ${escapeHtml(selectedEntry.title)}"
                          srcdoc="${escapeHtml(selectedEntryHtml)}"
                          class="h-[520px] w-full rounded-lg border border-zinc-200 bg-white"
                        ></iframe>
                      </div>`
                    : ''
                }

                ${
                  gsShowSelectedCode
                    ? `<pre class="max-h-80 overflow-auto rounded-lg border border-zinc-200 bg-white p-3 font-mono text-[11px] leading-relaxed text-zinc-800">${escapeHtml(selectedEntryHtml)}</pre>`
                    : ''
                }
              </div>`
            : ''
        }
      </section>

      <!-- 4. Advanced Settings & Apps Script Deployment (Collapsible) -->
      <section class="rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-sm font-bold text-black">ตั้งค่าเพิ่มเติม: Google Drive, รูปแบนเนอร์ และการอัปโหลดผ่าน Apps Script (Code.gs + Index.html)</h2>
            <p class="text-xs text-zinc-600">ใช้กรณีต้องการเปลี่ยน Folder ID, URL ภาพแบนเนอร์/โปรไฟล์ หรือ Deploy ขึ้น script.google.com</p>
          </div>
          <button type="button" id="gs-toggle-advanced-btn" class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-black hover:bg-zinc-100">
            ${iconSvg('chevron-down', 'h-3.5 w-3.5')}
            <span>${gsShowAdvancedAppsScript ? 'ซ่อนการตั้งค่าเพิ่มเติม' : 'เปิดตั้งค่า Drive / Apps Script'}</span>
          </button>
        </div>

        ${
          gsShowAdvancedAppsScript
            ? `<div class="space-y-4 border-t border-zinc-200 pt-4">
                <div class="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label for="gs-drive-folder-input" class="block text-xs font-semibold text-black">Google Drive Folder ID (คลังเอกสารและภาพกิจกรรม)</label>
                    <input id="gs-drive-folder-input" type="text" value="${escapeHtml(driveFolderIdInput)}" placeholder="เช่น 1NkaasNsllImra6G4wGQfewpKmbolPP1C" class="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-xs text-black" />
                  </div>
                  <div>
                    <label for="gs-script-url-input" class="block text-xs font-semibold text-black">Google Apps Script Web App URL (/exec) (ไม่บังคับ)</label>
                    <input id="gs-script-url-input" type="url" value="${escapeHtml(scriptUrlInput)}" placeholder="https://script.google.com/macros/s/.../exec" class="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-xs text-black" />
                    <p id="gs-script-url-hint" class="mt-1 text-[11px] ${scriptUrlInput.trim() && !scriptCheck.valid ? 'text-red-600' : 'text-zinc-500'}">
                      ${scriptUrlInput.trim() && !scriptCheck.valid ? escapeHtml(scriptCheck.error ?? '') : 'ใช้สำหรับโหลดอัลบั้มภาพจาก Google Drive หรือฝังหน้าเว็บผ่าน Apps Script'}
                    </p>
                  </div>
                  <div>
                    <label for="gs-banner-url-input" class="block text-xs font-semibold text-black">ลิงก์ภาพแบนเนอร์หัวเว็บ (HTTPS, ไม่บังคับ)</label>
                    <input id="gs-banner-url-input" type="url" value="${escapeHtml(gsBannerOverride)}" placeholder="เว้นว่างเพื่อใช้แบนเนอร์ปัจจุบันของระบบ" class="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-xs text-black" />
                  </div>
                  <div>
                    <label for="gs-avatar-url-input" class="block text-xs font-semibold text-black">ลิงก์รูปโปรไฟล์ครู (HTTPS, ไม่บังคับ)</label>
                    <input id="gs-avatar-url-input" type="url" value="${escapeHtml(gsAvatarOverride)}" placeholder="เว้นว่างเพื่อใช้รูปโปรไฟล์ปัจจุบันของระบบ" class="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-xs text-black" />
                  </div>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="gs-save-cfg-btn" class="inline-flex items-center gap-1.5 rounded-lg bg-[#742B90] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#581E6E]">
                    ${iconSvg('save', 'h-3.5 w-3.5')}
                    <span>บันทึกการตั้งค่า</span>
                  </button>
                  <button type="button" id="gs-copy-codegs-btn" class="inline-flex items-center gap-1.5 rounded-lg border border-[#742B90] bg-white px-3.5 py-2 text-xs font-semibold text-[#742B90] hover:bg-[#F7F1FA]">
                    ${iconSvg('copy', 'h-3.5 w-3.5')}
                    <span>คัดลอกโค้ด Code.gs</span>
                  </button>
                  <button type="button" id="gs-copy-indexhtml-btn" class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-black hover:bg-zinc-50">
                    ${iconSvg('copy', 'h-3.5 w-3.5')}
                    <span>คัดลอก Index.html (Apps Script)</span>
                  </button>
                  <button type="button" id="gs-download-indexhtml-btn" class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-black hover:bg-zinc-50">
                    ${iconSvg('download', 'h-3.5 w-3.5')}
                    <span>โหลด Index.html</span>
                  </button>
                </div>
              </div>`
            : ''
        }
      </section>
    </div>`;

    const handleZipDownload = async () => {
      if (gsZipBusy) return;
      gsZipBusy = true;
      gsError = '';
      gsNotice = 'กำลังสร้างไฟล์ ZIP แพ็กเกจ Google Sites ทั้งชุด กรุณารอสักครู่...';
      render();
      try {
        const result = await buildGoogleSitesZipBlob(actions.getState(), getExportPackageOptions());
        downloadBlobFile(result.fileName, result.archive);
        gsError = '';
        gsNotice = `ดาวน์โหลด ${result.fileName} สำเร็จ (รวม ${result.fileCount} ไฟล์: เมนู 2 แบบ + เนื้อหาแยก ${result.pageCount} หน้า + คู่มือติดตั้งละเอียด + Apps Script)`;
        actions.showToast(`ดาวน์โหลด ${result.fileName} (${result.fileCount} ไฟล์) แล้ว`);
      } catch (err) {
        gsNotice = '';
        gsError = `สร้างไฟล์ ZIP ไม่สำเร็จ: ${err instanceof Error ? err.message : 'เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ'}`;
        actions.showToast('สร้างไฟล์ ZIP ไม่สำเร็จ');
      } finally {
        gsZipBusy = false;
        render();
      }
    };

    container.querySelector('#gs-download-zip-btn')?.addEventListener('click', () => {
      void handleZipDownload();
    });
    container.querySelector('#gs-download-zip-card-btn')?.addEventListener('click', () => {
      void handleZipDownload();
    });

    container.querySelector('#gs-toggle-guide-preview-btn')?.addEventListener('click', () => {
      gsShowGuidePreview = !gsShowGuidePreview;
      render();
    });

    container.querySelector('#gs-download-guide-html-btn')?.addEventListener('click', () => {
      const latest = actions.getState();
      const latestCatalog = buildGoogleSitesStructureCatalog(latest);
      const html = buildGoogleSitesInstallGuideHtml(latest, latestCatalog, getExportPackageOptions());
      downloadTextFile('00-คู่มือการติดตั้ง-Google-Sites.html', html, 'text/html;charset=utf-8');
      gsError = '';
      gsNotice = 'ดาวน์โหลดคู่มือติดตั้ง 00-คู่มือการติดตั้ง-Google-Sites.html เรียบร้อยแล้ว';
      actions.showToast('ดาวน์โหลดคู่มือติดตั้ง HTML แล้ว');
      render();
    });

    container.querySelector('#gs-download-guide-txt-btn')?.addEventListener('click', () => {
      const latest = actions.getState();
      const latestCatalog = buildGoogleSitesStructureCatalog(latest);
      const txt = buildGoogleSitesInstallGuideText(latest, latestCatalog, getExportPackageOptions());
      downloadTextFile('00-วิธีการติดตั้ง-Google-Sites.txt', txt, 'text/plain;charset=utf-8');
      gsError = '';
      gsNotice = 'ดาวน์โหลดคู่มือติดตั้ง 00-วิธีการติดตั้ง-Google-Sites.txt เรียบร้อยแล้ว';
      actions.showToast('ดาวน์โหลดคู่มือติดตั้ง TXT แล้ว');
      render();
    });

    container.querySelector('#gs-download-html-btn')?.addEventListener('click', () => {
      const html = buildHtmlOutput({ embedMode: 'google-sites' });
      downloadTextFile('km-google-sites.html', html);
      gsError = '';
      gsNotice = 'ดาวน์โหลดไฟล์ km-google-sites.html (รวมทั้งระบบในไฟล์เดียว) เรียบร้อยแล้ว';
      actions.showToast('ดาวน์โหลดไฟล์ km-google-sites.html แล้ว');
      render();
    });

    container.querySelector('#gs-menu-layout')?.addEventListener('change', (e) => {
      gsMenuLayout = e.target.value === 'vertical' ? 'vertical' : 'horizontal';
      render();
    });

    container.querySelector('#gs-sites-base-url')?.addEventListener('input', (e) => {
      gsSitesBaseUrl = e.target.value;
      const nextPreviewUrl = gsSitesBaseUrl.trim() ? safeUrl(gsSitesBaseUrl.trim(), '') : '';
      const hintEl = container.querySelector('#gs-sites-base-url-hint');
      if (hintEl) {
        hintEl.textContent = nextPreviewUrl
          ? `ระบบจะเชื่อมลิงก์เมนูแต่ละรายการไปที่ ${nextPreviewUrl.replace(/\/+$/, '')}/[ชื่อสลักหน้า]`
          : 'หากเว้นว่าง ระบบจะแสดงปุ่มเมนูพร้อมสลักหน้า (/home, /dashboard, ...) ให้คลิกดูโครงสร้างได้ทันที';
      }
      const nextMenuHtml = buildMenuHtml();
      const nextMenuKb = `${Math.round(new Blob([nextMenuHtml]).size / 1024)} KB`;
      const subtitleSizeEl = container.querySelector('#gs-menu-subtitle-size');
      if (subtitleSizeEl) subtitleSizeEl.textContent = nextMenuKb;
      const copySizeEl = container.querySelector('#gs-copy-menu-size');
      if (copySizeEl) copySizeEl.textContent = nextMenuKb;
      const codeSizeEl = container.querySelector('#gs-menu-code-size');
      if (codeSizeEl) codeSizeEl.textContent = nextMenuKb;
      const preEl = container.querySelector('#gs-menu-code-pre');
      if (preEl) preEl.textContent = nextMenuHtml;
      const previewIframe = container.querySelector('#gs-menu-preview-iframe');
      if (previewIframe) previewIframe.srcdoc = nextMenuHtml;
    });

    container.querySelector('#gs-copy-menu-btn')?.addEventListener('click', () => {
      const html = buildMenuHtml();
      void copyTextSafely(
        html,
        'คัดลอกโค้ดเมนูนำทางแล้ว นำไปวางใน Google Sites → แทรก → ฝัง → ฝังโค้ด ได้ทันที',
        'คัดลอกโค้ดเมนูนำทางแล้ว'
      );
    });

    container.querySelector('#gs-download-menu-btn')?.addEventListener('click', () => {
      const html = buildMenuHtml();
      downloadTextFile('km-menu-widget.html', html);
      gsError = '';
      gsNotice = 'ดาวน์โหลดไฟล์เมนู km-menu-widget.html เรียบร้อยแล้ว';
      actions.showToast('ดาวน์โหลดไฟล์ km-menu-widget.html แล้ว');
      render();
    });

    container.querySelector('#gs-toggle-menu-preview-btn')?.addEventListener('click', () => {
      gsShowMenuPreview = !gsShowMenuPreview;
      render();
    });

    container.querySelector('#gs-toggle-menu-code-btn')?.addEventListener('click', () => {
      gsMenuCodeOpen = !gsMenuCodeOpen;
      render();
    });

    container.querySelector('#gs-toc-group-filter')?.addEventListener('change', (e) => {
      gsTocFilterGroup = e.target.value || 'all';
      render();
    });

    container.querySelector('#gs-toc-search')?.addEventListener('input', (e) => {
      gsTocSearch = e.target.value || '';
      const activeId = document.activeElement?.id;
      const selStart = e.target.selectionStart;
      render();
      if (activeId === 'gs-toc-search') {
        const nextInput = container.querySelector('#gs-toc-search');
        if (nextInput) {
          nextInput.focus();
          if (typeof selStart === 'number') {
            nextInput.setSelectionRange(selStart, selStart);
          }
        }
      }
    });

    container.querySelectorAll('[data-gs-pick-entry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-gs-pick-entry');
        if (!key) return;
        gsSelectedEntryKey = key;
        gsShowSelectedPreview = true;
        render();
        container.querySelector('#gs-entry-inspector')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    container.querySelectorAll('[data-gs-copy-entry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-gs-copy-entry');
        const entry = catalog.entries.find((e) => e.key === key);
        if (!entry) return;
        gsSelectedEntryKey = entry.key;
        const html = buildHtmlOutput(entry.exportOptions);
        void copyTextSafely(
          html,
          `คัดลอก Embed Code หน้า "${entry.title}" เรียบร้อยแล้ว (วางใน Google Sites → แทรก → ฝัง → ฝังโค้ด ได้ทันทีโดยไม่ต้องใส่พารามิเตอร์)`,
          `คัดลอกโค้ด "${entry.title}" แล้ว`
        );
      });
    });

    container.querySelectorAll('[data-gs-download-entry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-gs-download-entry');
        const entry = catalog.entries.find((e) => e.key === key);
        if (!entry) return;
        gsSelectedEntryKey = entry.key;
        const html = buildHtmlOutput(entry.exportOptions);
        downloadTextFile(entry.suggestedFileName, html);
        gsError = '';
        gsNotice = `ดาวน์โหลดไฟล์ ${entry.suggestedFileName} (${entry.title}) เรียบร้อยแล้ว`;
        actions.showToast(`ดาวน์โหลด ${entry.suggestedFileName} แล้ว`);
        render();
      });
    });

    container.querySelectorAll('[data-gs-inspect-entry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-gs-inspect-entry');
        if (!key) return;
        gsSelectedEntryKey = key;
        gsShowSelectedPreview = true;
        render();
        container.querySelector('#gs-entry-inspector')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    container.querySelector('#gs-inspector-copy-btn')?.addEventListener('click', () => {
      if (!selectedEntry) return;
      const html = buildHtmlOutput(selectedEntry.exportOptions);
      void copyTextSafely(
        html,
        `คัดลอก Embed Code หน้า "${selectedEntry.title}" แล้ว`,
        `คัดลอกโค้ด "${selectedEntry.title}" แล้ว`
      );
    });

    container.querySelector('#gs-inspector-toggle-preview-btn')?.addEventListener('click', () => {
      gsShowSelectedPreview = !gsShowSelectedPreview;
      render();
    });

    container.querySelector('#gs-inspector-toggle-code-btn')?.addEventListener('click', () => {
      gsShowSelectedCode = !gsShowSelectedCode;
      render();
    });

    container.querySelector('#gs-toggle-advanced-btn')?.addEventListener('click', () => {
      gsShowAdvancedAppsScript = !gsShowAdvancedAppsScript;
      render();
    });

    const folderEl = container.querySelector('#gs-drive-folder-input');
    const urlEl = container.querySelector('#gs-script-url-input');
    const bannerEl = container.querySelector('#gs-banner-url-input');
    const avatarEl = container.querySelector('#gs-avatar-url-input');

    folderEl?.addEventListener('input', () => {
      driveFolderIdInput = folderEl.value.trim();
    });
    urlEl?.addEventListener('input', () => {
      scriptUrlInput = urlEl.value;
      const check = validateAppsScriptUrl(scriptUrlInput);
      const scriptHintEl = container.querySelector('#gs-script-url-hint');
      if (scriptHintEl) {
        const hasErr = Boolean(scriptUrlInput.trim() && !check.valid);
        scriptHintEl.className = `mt-1 text-[11px] ${hasErr ? 'text-red-600' : 'text-zinc-500'}`;
        scriptHintEl.textContent = hasErr
          ? (check.error ?? '')
          : 'ใช้สำหรับโหลดอัลบั้มภาพจาก Google Drive หรือฝังหน้าเว็บผ่าน Apps Script';
      }
    });
    bannerEl?.addEventListener('input', () => {
      gsBannerOverride = bannerEl.value;
    });
    avatarEl?.addEventListener('input', () => {
      gsAvatarOverride = avatarEl.value;
    });

    container.querySelector('#gs-save-cfg-btn')?.addEventListener('click', () => {
      const cleanScriptUrl = scriptUrlInput.trim();
      if (cleanScriptUrl && !validateAppsScriptUrl(cleanScriptUrl).valid) {
        gsError = validateAppsScriptUrl(cleanScriptUrl).error || 'URL ของ Apps Script ไม่ถูกต้อง';
        gsNotice = '';
        render();
        return;
      }
      gsError = '';
      gsNotice = 'บันทึกการตั้งค่าสำหรับส่งออก HTML และ Google Sites เรียบร้อยแล้ว';
      actions.updateSyncMeta(driveFolderIdInput.trim(), cleanScriptUrl);
    });

    container.querySelector('#gs-copy-codegs-btn')?.addEventListener('click', () => {
      const latestAppsScriptCode = generateAppsScriptCode(
        driveFolderIdInput || actions.getState().sync.driveFolderId
      );
      void copyTextSafely(
        latestAppsScriptCode,
        'คัดลอกโค้ด Code.gs (พร้อมรองรับ Google Sites XFrameOptionsMode.ALLOWALL) เรียบร้อยแล้ว',
        'คัดลอกโค้ด Code.gs แล้ว'
      );
    });

    container.querySelector('#gs-copy-indexhtml-btn')?.addEventListener('click', () => {
      const html = buildHtmlOutput({ embedMode: 'apps-script' });
      void copyTextSafely(
        html,
        'คัดลอกโค้ด Index.html สำหรับวางใน Google Apps Script เรียบร้อยแล้ว',
        'คัดลอกโค้ด Index.html แล้ว'
      );
    });

    container.querySelector('#gs-download-indexhtml-btn')?.addEventListener('click', () => {
      const html = buildHtmlOutput({ embedMode: 'apps-script' });
      downloadTextFile('Index.html', html);
      gsError = '';
      gsNotice = 'ดาวน์โหลดไฟล์ Index.html สำหรับ Google Apps Script เรียบร้อยแล้ว';
      actions.showToast('ดาวน์โหลดไฟล์ Index.html แล้ว');
      render();
    });
  };

  render();
}
