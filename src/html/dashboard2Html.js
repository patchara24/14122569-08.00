import { REAL_PDF_DOCUMENTS } from '../data/realCurriculumData.js';
import {
  computeDashboard2Metrics,
  filterEvidenceBankRows,
  flattenEvidenceBankRows,
  getFlowHighlightedTopicIds,
  INTEGRATED_FLOW_STEPS,
  PDCA_FOOTER_CYCLES,
} from '../utils/dashboard2Metrics.js';
import { escapeHtml, renderPageHeroHeaderHtml, safeUrl } from './dom.js';
import { getTopicEmoji, iconSvg } from './icons.js';

const CARD_ACCENT_PALETTES = [
  { border: 'border-sky-300 hover:border-sky-500', bg: 'bg-sky-50/75' },
  { border: 'border-pink-300 hover:border-pink-500', bg: 'bg-pink-50/75' },
  { border: 'border-emerald-300 hover:border-emerald-500', bg: 'bg-emerald-50/75' },
  { border: 'border-amber-300 hover:border-amber-500', bg: 'bg-amber-50/75' },
  { border: 'border-rose-300 hover:border-rose-500', bg: 'bg-rose-50/75' },
  { border: 'border-cyan-300 hover:border-cyan-500', bg: 'bg-cyan-50/75' },
  { border: 'border-orange-300 hover:border-orange-500', bg: 'bg-orange-50/75' },
  { border: 'border-lime-300 hover:border-lime-500', bg: 'bg-lime-50/75' },
  { border: 'border-purple-300 hover:border-purple-500', bg: 'bg-purple-50/75' },
  { border: 'border-indigo-300 hover:border-indigo-500', bg: 'bg-indigo-50/75' },
  { border: 'border-fuchsia-300 hover:border-fuchsia-500', bg: 'bg-fuchsia-50/75' },
  { border: 'border-violet-300 hover:border-violet-500', bg: 'bg-violet-50/75' },
];

function topicEmoji(topic) {
  return getTopicEmoji(topic.id, topic.menuTitle) ?? '📄';
}

export function mountDashboard2View(container, actions) {
  let subView = 'overview';
  let activeFlowStep = 0;
  let portfolioFilterStatus = 'all';
  let evidenceSearch = '';
  let evidenceTypeFilter = 'all';

  const renderEvidenceTableMarkup = () => {
    const state = actions.getState();
    const allRows = flattenEvidenceBankRows(state.topics ?? []);
    const filtered = filterEvidenceBankRows(allRows, evidenceSearch, evidenceTypeFilter);

    const headerSummary = `<span id="d2-ev-count-label" class="text-xs font-semibold text-zinc-600 tabular-nums">แสดง ${filtered.length} / ${allRows.length} รายการ</span>`;

    if (filtered.length === 0) {
      return `${headerSummary}
        <div class="mt-3 rounded-xl border border-[#E7D8EF] bg-[#FAF6FB] py-10 text-center text-sm text-zinc-500">
          ไม่พบหลักฐานที่ตรงกับคำค้นหา
        </div>`;
    }

    const rowsHtml = filtered
      .map((r, idx) => {
        const href = safeUrl(r.ev.linkUrl);
        return `<tr class="hover:bg-[#FAF6FB]">
          <td class="px-3.5 py-2.5 font-mono text-zinc-500 tabular-nums">${idx + 1}</td>
          <td class="px-3.5 py-2.5">
            <div class="font-bold text-zinc-900">${escapeHtml(r.ev.title)}</div>
            ${r.ev.note ? `<div class="text-[11px] text-zinc-500">${escapeHtml(r.ev.note)}</div>` : ''}
          </td>
          <td class="px-3.5 py-2.5">
            <button type="button" data-open-topic="${escapeHtml(r.topic.id)}" class="cursor-pointer text-left font-semibold text-[#742B90] hover:underline">
              ${escapeHtml(r.topic.menuTitle)}
            </button>
          </td>
          <td class="px-3.5 py-2.5 whitespace-nowrap">${escapeHtml(r.ev.fileType)}</td>
          <td class="px-3.5 py-2.5 font-mono whitespace-nowrap tabular-nums">${escapeHtml(r.ev.recordedDate)}</td>
          <td class="px-3.5 py-2.5 text-right whitespace-nowrap">
            ${
              href
                ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-semibold text-[#742B90] hover:underline">
                    <span>เปิด</span>
                    ${iconSvg('external-link', 'h-3 w-3')}
                  </a>`
                : '—'
            }
          </td>
        </tr>`;
      })
      .join('');

    return `<div class="mb-2 flex items-center justify-end">${headerSummary}</div>
      <div class="km-table-wrap">
        <table class="km-table min-w-[680px]">
          <caption class="sr-only">คลังหลักฐานและเอกสารอ้างอิงทั้งหมด</caption>
          <thead>
            <tr>
              <th scope="col">ที่</th>
              <th scope="col">รายการหลักฐาน</th>
              <th scope="col">หมวดแฟ้มงาน</th>
              <th scope="col">ประเภท</th>
              <th scope="col">วันที่</th>
              <th scope="col" class="text-right">เชื่อมโยง</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>`;
  };

  const renderOverviewSubView = () => {
    const state = actions.getState();
    const metrics = computeDashboard2Metrics(state);
    const allTopics = state.topics ?? [];
    const flowHighlightIds = getFlowHighlightedTopicIds(activeFlowStep);
    const totalPdfPages = REAL_PDF_DOCUMENTS.reduce((s, d) => s + d.pageCount, 0);
    const standingLabel = state.profile.academicStanding.trim();
    const teacherContextLabel = standingLabel
      ? `บริบทและข้อมูลครู (${standingLabel})`
      : 'บริบทและข้อมูลครูผู้สอน';
    const paImpactLabel = standingLabel
      ? `เชื่อมโยงเกณฑ์ PA ว9/2564 (${standingLabel})`
      : 'เชื่อมโยงเกณฑ์ PA ว9/2564';

    const flowBannerHtml = `<section class="km-card">
      <div class="km-card-head">
        <div class="flex items-center gap-2">
          ${iconSvg('layers', 'h-4 w-4 shrink-0 text-[#FDE68A]')}
          <h2 class="km-h2-white">กระบวนการพัฒนางานแบบบูรณาการ (Integrated Flow)</h2>
        </div>
        ${
          activeFlowStep > 0
            ? `<button type="button" data-d2-flow="0" class="km-btn-hero-ghost">
                แสดงครบทุกหัวข้อ
              </button>`
            : `<span class="text-xs font-medium text-purple-100">คลิกขั้นตอนเพื่อกรองหัวข้องานที่เกี่ยวข้อง</span>`
        }
      </div>
      <div class="km-card-body">
        <div class="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          ${INTEGRATED_FLOW_STEPS.map((st) => {
            const isAct = activeFlowStep === st.num;
            return `<button
              type="button"
              data-d2-flow="${st.num}"
              aria-pressed="${isAct}"
              class="relative flex cursor-pointer flex-col items-center rounded-xl border p-2.5 text-center transition ${st.cardTone} ${
                isAct ? 'ring-2 ring-[#742B90] shadow-sm' : 'hover:shadow-xs'
              }"
            >
              <span class="flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold text-white tabular-nums ${st.badgeTone}">${st.num}</span>
              <span class="mt-1.5 block text-xs font-bold leading-snug text-zinc-900">${escapeHtml(st.title)}</span>
              <span class="mt-0.5 block text-[11px] leading-snug text-zinc-600">${escapeHtml(st.desc)}</span>
            </button>`;
          }).join('')}
        </div>
      </div>
    </section>`;

    const inputItems = [
      { label: 'โครงการสอน ส22107 · ส23105', topicId: 'syllabus-s22107-s23105' },
      { label: 'โครงสร้างหลักสูตรแกนกลางฯ 2551', topicId: 'd4-curriculum' },
      { label: teacherContextLabel, nav: 'profile-personal' },
      { label: 'ข้อตกลง PA ว9/2564', topicId: 'd3-pa' },
      { label: 'สื่อ ใบงาน และบทบาทสมมติ', topicId: 'd1-media' },
    ];

    const evSummaryItems = [
      { label: 'แผนฯ ส22107 (8) & ส23105 (10)', topicId: 'd1-lesson-plan' },
      { label: 'สื่อ / ใบงาน 1.1–5.4 & Jigsaw', topicId: 'd1-media' },
      { label: 'ภาระงาน 7 ชิ้น (ส22107/ส23105)', topicId: 'd2-student-works' },
      { label: 'วิจัยในชั้นเรียน (CAR)', topicId: 'd1-research' },
      { label: 'กิจกรรม & สมรรถนะ 5 ข้อ', topicId: 'd2-competency' },
      { label: 'คลังเอกสารต้นฉบับ (4 PDF)', topicId: 'd3-tsar' },
      { label: 'ผลตรวจแผนฯ 29/30 (22 ต.ค. 69)', topicId: 'd1-supervision' },
    ];

    const cards12Html = allTopics
      .map((t, idx) => {
        const pal = CARD_ACCENT_PALETTES[idx % CARD_ACCENT_PALETTES.length];
        const em = topicEmoji(t);
        const dimmed = flowHighlightIds !== null && !flowHighlightIds.includes(t.id);
        const statusDot =
          t.status === 'ครบถ้วน'
            ? 'bg-emerald-500'
            : t.status === 'กำลังดำเนินการ'
              ? 'bg-amber-500'
              : 'bg-zinc-400';
        return `<button
          type="button"
          data-open-topic="${escapeHtml(t.id)}"
          data-d2-topic-card="${escapeHtml(t.id)}"
          title="${escapeHtml(t.menuTitle)}"
          class="group relative flex cursor-pointer flex-col items-center justify-between rounded-xl border p-2.5 text-center transition ${pal.border} ${pal.bg} ${
            dimmed ? 'opacity-35' : 'shadow-2xs'
          }"
        >
          <span class="flex w-full items-center justify-end">
            <span class="h-2 w-2 rounded-full ${statusDot}" title="${escapeHtml(t.status)}"></span>
          </span>
          <span class="my-1 block text-xl leading-none" aria-hidden="true">${escapeHtml(em)}</span>
          <span class="line-clamp-2 block text-[11px] font-bold leading-tight text-[#2A0F35] group-hover:text-[#742B90]">
            ${escapeHtml(t.menuTitle)}
          </span>
          <span class="mt-1 block text-[10px] font-medium text-zinc-600 tabular-nums">
            ${t.evidenceRows?.length ?? 0} หลักฐาน
          </span>
        </button>`;
      })
      .join('');

    const pdfQuickHtml = `<section class="km-card">
      <div class="km-card-head-soft">
        <div class="flex items-center gap-2">
          ${iconSvg('file-text', 'h-4 w-4 text-[#742B90]')}
          <h2 class="km-h2">เอกสารต้นฉบับ PDF ประจำภาคเรียนที่ 2/2569 (${REAL_PDF_DOCUMENTS.length} ไฟล์ · ${totalPdfPages} หน้า)</h2>
        </div>
        <button type="button" data-open-topic="d3-tsar" class="km-btn-secondary">
          เปิดอ่านทั้งหมด →
        </button>
      </div>
      <div class="km-card-body">
        <div class="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          ${REAL_PDF_DOCUMENTS.map((pd) => {
            const href = safeUrl(pd.url);
            return `<a
              href="${escapeHtml(href)}"
              target="_blank"
              rel="noopener noreferrer"
              class="km-subcard block text-left transition hover:border-[#742B90] hover:bg-white"
            >
              <div class="flex items-center justify-between text-[11px] font-bold text-[#742B90]">
                <span>${escapeHtml(pd.subjectCode)}</span>
                <span class="tabular-nums">${pd.pageCount} หน้า</span>
              </div>
              <div class="mt-1 line-clamp-2 text-xs font-bold text-[#2A0F35]">${escapeHtml(pd.title)}</div>
            </a>`;
          }).join('')}
        </div>
      </div>
    </section>`;

    const ringCirc = 2 * Math.PI * 36;
    const ringDash = (metrics.completionPercent / 100) * ringCirc;

    const importantDocs = [
      { id: 'syllabus-s22107-s23105', code: 'PDF', label: 'โครงการสอน 2 วิชา', sub: 'ส22107 · ส23105' },
      { id: 'd1-lesson-plan', code: '18 แผน', label: 'แผนฯ 2 รายวิชา', sub: 'ส22107 · ส23105' },
      { id: 'd1-supervision', code: '29/30', label: 'ผลตรวจแผนฯ', sub: 'ระดับดีมาก' },
      { id: 'd3-tsar', code: '4 PDF', label: 'คลังเอกสารต้นฉบับ', sub: 'รวม 163 หน้า' },
    ];

    return `<div class="space-y-5">
      ${flowBannerHtml}

      <section aria-label="ปัจจัยนำเข้า แฟ้มงานครู และคลังหลักฐาน" class="grid gap-4 xl:grid-cols-12">
        <div class="km-card min-w-0 xl:col-span-3">
          <div class="km-card-head">
            <h2 class="km-h2-white flex items-center gap-1.5">
              ${iconSvg('book-open', 'h-4 w-4 shrink-0 text-[#FDE68A]')}
              <span>INPUT : ปัจจัยนำเข้า</span>
            </h2>
          </div>
          <div class="km-card-body space-y-1.5">
            ${inputItems
              .map((inIt) => {
                const attr = inIt.topicId
                  ? `data-open-topic="${escapeHtml(inIt.topicId)}"`
                  : `data-nav="${escapeHtml(inIt.nav ?? 'profile-personal')}"`;
                return `<button type="button" ${attr} class="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-[#E7D8EF] bg-[#FAF6FB]/65 px-2.5 py-2 text-left text-xs font-medium text-zinc-800 hover:border-[#742B90] hover:bg-[#FAF6FB]">
                  <span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span>
                  <span class="truncate">${escapeHtml(inIt.label)}</span>
                </button>`;
              })
              .join('')}
          </div>
        </div>

        <div class="km-card min-w-0 xl:col-span-6">
          <div class="km-card-head">
            <h2 class="km-h2-white flex items-center gap-1.5">
              ${iconSvg('folder-open', 'h-4 w-4 shrink-0 text-[#FDE68A]')}
              <span>แฟ้มงานครู ${allTopics.length} หัวข้อ</span>
            </h2>
            <button type="button" data-d2-subview="portfolio" class="km-btn-hero-ghost">
              ดูแบบรายการทั้งหมด →
            </button>
          </div>
          <div class="km-card-body">
            <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">${cards12Html}</div>
          </div>
        </div>

        <div class="km-card min-w-0 xl:col-span-3">
          <div class="km-card-head">
            <h2 class="km-h2-white flex items-center gap-1.5 truncate">
              ${iconSvg('file-text', 'h-4 w-4 shrink-0 text-[#FDE68A]')}
              <span>EVIDENCE : หลักฐาน</span>
            </h2>
            <span class="rounded-md bg-white/20 px-2 py-0.5 text-[11px] font-bold text-[#FDE68A] tabular-nums">${metrics.totalEvidenceRows}</span>
          </div>
          <div class="km-card-body space-y-1.5">
            ${evSummaryItems
              .map((evc) => {
                return `<button type="button" data-open-topic="${escapeHtml(evc.topicId)}" class="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-[#E7D8EF] bg-[#FAF6FB]/65 px-2.5 py-1.5 text-left text-xs font-medium text-zinc-800 hover:border-[#742B90] hover:bg-[#FAF6FB]">
                  <span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span>
                  <span class="flex-1 truncate">${escapeHtml(evc.label)}</span>
                </button>`;
              })
              .join('')}
            <button type="button" data-d2-subview="evidence" class="km-btn-secondary mt-1.5 w-full">
              ${iconSvg('search', 'h-3.5 w-3.5')}
              <span>เปิดคลังหลักฐานทั้งหมด (${metrics.totalEvidenceRows})</span>
            </button>
          </div>
        </div>
      </section>

      ${pdfQuickHtml}

      <section aria-label="ผลผลิต ผลลัพธ์ และความเชื่อมโยง" class="grid gap-4 md:grid-cols-3">
        <div class="km-card min-w-0">
          <div class="km-card-head">
            <h2 class="km-h2-white flex items-center gap-1.5">
              ${iconSvg('file-text', 'h-4 w-4 shrink-0 text-[#FDE68A]')}
              <span>OUTPUT : ผลผลิตจริง</span>
            </h2>
          </div>
          <div class="km-card-body">
            <ul class="space-y-1.5 text-xs text-zinc-800">
              <li><button type="button" data-open-topic="d1-lesson-plan" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>แผนฯ ส22107 (8 หน่วย) &amp; ส23105 (10 แผนฯ)</span></button></li>
              <li><button type="button" data-open-topic="d1-media" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>ใบงาน 1.1–5.4 &amp; Co-5STEPs Jigsaw</span></button></li>
              <li><button type="button" data-open-topic="d2-student-works" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>ภาระงาน ส22107 (4) &amp; ส23105 (3)</span></button></li>
              <li><button type="button" data-open-topic="d3-tsar" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>คลังเอกสาร PDF ต้นฉบับ (4 ไฟล์ · 163 หน้า)</span></button></li>
            </ul>
          </div>
        </div>

        <div class="km-card min-w-0">
          <div class="km-card-head">
            <h2 class="km-h2-white flex items-center gap-1.5">
              ${iconSvg('shield-check', 'h-4 w-4 shrink-0 text-[#FDE68A]')}
              <span>OUTCOME : ผลลัพธ์</span>
            </h2>
          </div>
          <div class="km-card-body">
            <ul class="space-y-1.5 text-xs text-zinc-800">
              <li><button type="button" data-open-topic="d1-supervision" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>ผลตรวจแผนฯ ส22107 &amp; ส23105: 29/30 (ดีมาก)</span></button></li>
              <li><button type="button" data-open-topic="d2-competency" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>พัฒนาสมรรถนะ 5 ข้อในคาบ 2/2569</span></button></li>
              <li><button type="button" data-open-topic="d2-character" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>คุณลักษณะ 9 ข้อ (เกณฑ์ประเมิน 10 คะแนน)</span></button></li>
              <li><button type="button" data-open-topic="d1-research" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>เตรียมการวิจัยในชั้นเรียน (CAR 2/2569)</span></button></li>
            </ul>
          </div>
        </div>

        <div class="km-card min-w-0">
          <div class="km-card-head">
            <h2 class="km-h2-white flex items-center gap-1.5">
              ${iconSvg('award', 'h-4 w-4 shrink-0 text-[#FDE68A]')}
              <span>IMPACT : ความเชื่อมโยง</span>
            </h2>
          </div>
          <div class="km-card-body">
            <ul class="space-y-1.5 text-xs text-zinc-800">
              <li><button type="button" data-open-topic="syllabus-s22107-s23105" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>วัดผล K:P:A = 60:20:20 ครบ 2 วิชา</span></button></li>
              <li><button type="button" data-open-topic="d4-curriculum" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>เทียบเคียงหลักสูตรฯ 2551 &amp; สู่สากล</span></button></li>
              <li><button type="button" data-open-topic="d3-plc" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>PLC กลุ่มสาระฯ วันศุกร์ คาบ 5</span></button></li>
              <li><button type="button" data-open-topic="d3-pa" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">${iconSvg('check', 'h-3.5 w-3.5')}</span><span>${escapeHtml(paImpactLabel)}</span></button></li>
            </ul>
          </div>
        </div>
      </section>

      <section class="km-card">
        <div class="km-card-head">
          <div class="flex items-center gap-2">
            ${iconSvg('layout-dashboard', 'h-4 w-4 shrink-0 text-[#FDE68A]')}
            <h2 class="km-h2-white">Dashboard ผลงานครู</h2>
          </div>
        </div>
        <div class="km-card-body grid gap-4 lg:grid-cols-2">
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <div class="relative flex h-24 w-24 shrink-0 items-center justify-center">
                <svg viewBox="0 0 88 88" class="h-24 w-24 -rotate-90" aria-hidden="true">
                  <circle cx="44" cy="44" r="36" fill="none" stroke="#EDE9FE" stroke-width="10" />
                  <circle cx="44" cy="44" r="36" fill="none" stroke="#16A34A" stroke-width="10" stroke-linecap="round" stroke-dasharray="${ringDash.toFixed(1)} ${ringCirc.toFixed(1)}" />
                </svg>
                <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span class="text-[9px] font-semibold leading-tight text-zinc-600">ความก้าวหน้า</span>
                  <span class="font-display text-lg font-bold leading-none text-[#16A34A] tabular-nums">${metrics.completionPercent}%</span>
                </div>
              </div>
              <div class="min-w-0 flex-1 space-y-1.5 text-xs">
                <button type="button" data-d2-portfolio-status="ครบถ้วน" class="flex w-full cursor-pointer items-center justify-between rounded-lg bg-emerald-50 px-2.5 py-1.5 text-left hover:bg-emerald-100">
                  <span class="font-medium text-emerald-900">ดำเนินการแล้ว</span>
                  <span class="font-bold text-emerald-700 tabular-nums">${metrics.completedMenus} หมวด</span>
                </button>
                <button type="button" data-d2-portfolio-status="กำลังดำเนินการ" class="flex w-full cursor-pointer items-center justify-between rounded-lg bg-amber-50 px-2.5 py-1.5 text-left hover:bg-amber-100">
                  <span class="font-medium text-amber-900">กำลังดำเนินการ</span>
                  <span class="font-bold text-amber-700 tabular-nums">${metrics.inProgressMenus} หมวด</span>
                </button>
              </div>
            </div>

            <div class="border-t border-[#E7D8EF] pt-3">
              <h3 class="km-h3 mb-2">สรุปข้อมูลจริง (Verified Metrics)</h3>
              <div class="grid grid-cols-3 gap-2">
                ${metrics.outcomeCards
                  .map(
                    (oc) => `<button type="button" data-open-topic="${escapeHtml(oc.topicId)}" class="cursor-pointer rounded-xl border p-2 text-center transition hover:shadow-xs ${oc.tone}">
                      <span class="block text-base leading-none" aria-hidden="true">${oc.emoji}</span>
                      <span class="mt-1 block text-[10px] font-bold leading-tight">${escapeHtml(oc.title)}</span>
                      <span class="mt-0.5 block font-display text-xs font-bold tabular-nums ${oc.valColor}">${escapeHtml(oc.value)}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div class="space-y-4">
            <div>
              <h3 class="km-h3 mb-2.5">ความครบถ้วนตามกลุ่มงาน</h3>
              <div class="space-y-2.5">
                ${metrics.paDomains
                  .map(
                    (pa) => `<button type="button" data-open-topic="${escapeHtml(pa.firstTopicId)}" class="group block w-full cursor-pointer text-left">
                      <span class="flex items-center justify-between gap-2 text-xs font-semibold text-zinc-800">
                        <span class="truncate group-hover:text-[#742B90]">${escapeHtml(pa.label)}</span>
                        <span class="shrink-0 font-mono font-bold text-[#742B90] tabular-nums">${pa.percent}%</span>
                      </span>
                      <span class="mt-1 block h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
                        <span class="block h-full rounded-full bg-gradient-to-r ${pa.color}" style="width:${pa.percent}%"></span>
                      </span>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="border-t border-[#E7D8EF] pt-3">
              <h3 class="km-h3 mb-2.5">เอกสารสำคัญในภาคเรียน 2/2569</h3>
              <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
                ${importantDocs
                  .map(
                    (rep) => `<button type="button" data-open-topic="${escapeHtml(rep.id)}" class="flex cursor-pointer flex-col items-center rounded-xl border border-[#E7D8EF] bg-[#FAF6FB] p-2 text-center transition hover:border-[#742B90] hover:bg-white">
                      <span class="rounded-md bg-[#742B90] px-2 py-0.5 font-mono text-[10px] font-bold text-[#FDE68A]">${escapeHtml(rep.code)}</span>
                      <span class="mt-1.5 text-[11px] font-bold leading-tight text-[#2A0F35]">${escapeHtml(rep.label)}</span>
                      <span class="text-[10px] text-zinc-500">${escapeHtml(rep.sub)}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="km-card">
        <div class="km-card-head-soft">
          <h2 class="km-h2 flex items-center gap-2">
            ${iconSvg('calendar', 'h-4 w-4 text-[#742B90]')}
            <span>สรุปภาระงานและตารางสอน · ภาคเรียนที่ 2/2569 (${metrics.totalTeachingHours} ชม./สัปดาห์)</span>
          </h2>
          <div class="flex gap-2">
            <button type="button" data-nav="home-schedule" class="km-btn-secondary">เปิดตารางสอน</button>
            <button type="button" data-nav="home-workload" class="km-btn-secondary">เปิดภาระงาน</button>
          </div>
        </div>
        <div class="km-card-body">
          <div class="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            ${(state.workload ?? [])
              .map(
                (w) => `<button type="button" data-nav="home-workload" class="km-subcard cursor-pointer text-left transition hover:border-[#814297]">
                  <span class="flex items-center justify-between gap-2">
                    <span class="truncate text-[11px] font-bold text-[#742B90]">${escapeHtml(w.category)}</span>
                    <span class="shrink-0 rounded-md bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#2A0F35] tabular-nums">${w.hoursPerWeek} ชม.</span>
                  </span>
                  <span class="mt-1 line-clamp-2 block text-[11px] font-medium text-zinc-700">${escapeHtml(w.taskTitle)}</span>
                </button>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="km-card">
        <div class="km-card-head">
          <div class="flex items-center gap-2">
            ${iconSvg('refresh-cw', 'h-4 w-4 shrink-0 text-[#FDE68A]')}
            <h2 class="km-h2-white">วงจรพัฒนาต่อเนื่อง (Integrated PDCA)</h2>
          </div>
        </div>
        <div class="km-card-body">
          <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            ${PDCA_FOOTER_CYCLES.map((cy) => {
              const isAct = activeFlowStep === cy.step;
              return `<button
                type="button"
                data-d2-pdca="${cy.step}"
                aria-pressed="${isAct}"
                class="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-left transition ${cy.border} ${
                  isAct ? 'ring-2 ring-[#742B90]' : 'hover:shadow-xs'
                }"
              >
                <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${cy.badge}">${cy.letter}</span>
                <span class="text-xs font-bold leading-tight text-zinc-900">${escapeHtml(cy.title)}</span>
              </button>`;
            }).join('')}
          </div>
        </div>
      </section>
    </div>`;
  };

  const renderPortfolioSubView = () => {
    const state = actions.getState();
    const standingLabel = state.profile.academicStanding.trim();
    const portfolioKicker = standingLabel
      ? `E-PORTFOLIO · ระบบแฟ้มงานครู (${standingLabel})`
      : 'E-PORTFOLIO · ระบบแฟ้มงานครู';
    const topics = (state.topics ?? []).filter((t) => {
      if (portfolioFilterStatus === 'all') return true;
      return t.status === portfolioFilterStatus;
    });

    const filterStatuses = ['all', 'ครบถ้วน', 'กำลังดำเนินการ', 'รอตรวจสอบ'];

    return `<section class="km-card">
      <div class="km-card-head-soft">
        <div>
          <div class="text-xs font-bold text-[#742B90]">${escapeHtml(portfolioKicker)}</div>
          <h2 class="km-h2 mt-0.5">หัวข้องานทั้งหมด (${topics.length} รายการ)</h2>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          ${filterStatuses
            .map((st) => {
              const lbl = st === 'all' ? 'ทั้งหมด' : st;
              const isSel = portfolioFilterStatus === st;
              return `<button type="button" data-d2-portfolio-status="${escapeHtml(st)}" class="${
                isSel ? 'km-btn-primary' : 'km-btn-secondary'
              }">${escapeHtml(lbl)}</button>`;
            })
            .join('')}
          <button type="button" data-d2-subview="overview" class="km-btn-secondary">
            ${iconSvg('arrow-left', 'h-3.5 w-3.5')}
            <span>กลับภาพรวม</span>
          </button>
        </div>
      </div>

      <div class="km-card-body">
        ${
          topics.length === 0
            ? `<div class="py-12 text-center text-sm text-zinc-500">ไม่พบหมวดงานในสถานะที่เลือก</div>`
            : `<div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                ${topics
                  .map((t) => {
                    const stBadge =
                      t.status === 'ครบถ้วน'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : t.status === 'กำลังดำเนินการ'
                          ? 'border-amber-200 bg-amber-50 text-amber-700'
                          : 'border-zinc-200 bg-zinc-100 text-zinc-700';
                    return `<article class="h-full">
                      <button type="button" data-open-topic="${escapeHtml(t.id)}" class="flex h-full w-full cursor-pointer flex-col justify-between rounded-xl border border-[#D5B9E1] bg-[#FAF6FB]/60 p-4 text-left transition hover:border-[#742B90] hover:bg-white hover:shadow-xs">
                        <span class="block w-full">
                          <span class="flex items-center justify-between gap-2">
                            <span class="text-xl leading-none" aria-hidden="true">${escapeHtml(topicEmoji(t))}</span>
                            <span class="rounded-md border px-2 py-0.5 text-[11px] font-bold ${stBadge}">${escapeHtml(t.status)}</span>
                          </span>
                          <span class="mt-2.5 block text-sm font-bold text-[#2A0F35]">${escapeHtml(t.menuTitle)}</span>
                          <span class="mt-1 line-clamp-2 block text-xs text-zinc-600">${escapeHtml(t.description)}</span>
                        </span>
                        <span class="mt-3 flex w-full items-center justify-between border-t border-[#E7D8EF] pt-2.5 text-[11px] font-semibold text-[#742B90]">
                          <span class="truncate tabular-nums">${t.evidenceRows?.length ?? 0} หลักฐาน · ${escapeHtml(t.indicatorCode)}</span>
                          <span class="shrink-0">เปิดดู →</span>
                        </span>
                      </button>
                    </article>`;
                  })
                  .join('')}
              </div>`
        }
      </div>
    </section>`;
  };

  const renderEvidenceSubView = () => {
    const state = actions.getState();
    const allRows = flattenEvidenceBankRows(state.topics ?? []);
    const fileTypes = ['all'];
    for (const r of allRows) {
      if (r.ev.fileType && !fileTypes.includes(r.ev.fileType)) {
        fileTypes.push(r.ev.fileType);
      }
    }

    return `<section class="km-card">
      <div class="km-card-head-soft">
        <div>
          <div class="text-xs font-bold text-[#742B90]">EVIDENCE BANK · หลักฐานเชิงประจักษ์</div>
          <h2 class="km-h2 mt-0.5">คลังหลักฐานและเอกสารอ้างอิง (${allRows.length} รายการ)</h2>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <input
            id="d2-ev-search-input"
            type="search"
            aria-label="ค้นหาชื่อเอกสารหรือหมวดหมู่ในคลังหลักฐาน"
            value="${escapeHtml(evidenceSearch)}"
            placeholder="ค้นหาชื่อเอกสาร หรือหมวด..."
            class="km-input !mt-0 !w-auto min-w-[190px] !py-1.5 !text-xs"
          />
          <select
            id="d2-ev-type-select"
            aria-label="กรองตามประเภทไฟล์"
            class="km-input !mt-0 !w-auto !py-1.5 !text-xs"
          >
            ${fileTypes
              .map(
                (ft) =>
                  `<option value="${escapeHtml(ft)}" ${evidenceTypeFilter === ft ? 'selected' : ''}>${escapeHtml(
                    ft === 'all' ? 'ทุกประเภทไฟล์' : ft
                  )}</option>`
              )
              .join('')}
          </select>
          <button type="button" data-d2-subview="overview" class="km-btn-secondary">
            ${iconSvg('arrow-left', 'h-3.5 w-3.5')}
            <span>กลับภาพรวม</span>
          </button>
        </div>
      </div>

      <div id="d2-ev-results-host" class="km-card-body">${renderEvidenceTableMarkup()}</div>
    </section>`;
  };

  const render = () => {
    const state = actions.getState();
    const metrics = computeDashboard2Metrics(state);

    const bannerHtml = renderPageHeroHeaderHtml({
      tag: 'section',
      bannerUrl: state.profile.bannerUrl,
      eyebrowHtml: `${escapeHtml(state.profile.schoolName)} · ${escapeHtml(state.profile.affiliation)}`,
      titleHtml: 'แผนผังระบบแฟ้มงานครูและ Dashboard ผลงานรายบุคคล',
      subtitleHtml:
        'Integrated Teacher Portfolio System · ส22107 เศรษฐศาสตร์ 2 · ส23105 ศาสนาฯ 6 · ภาคเรียนที่ 2/2569',
      actionsHtml: `<button type="button" data-d2-subview="overview" class="${
        subView === 'overview' ? 'km-btn-hero-gold' : 'km-btn-hero-ghost'
      }">ภาพรวม (Integrated Flow)</button>
        <button type="button" data-d2-subview="portfolio" class="${
          subView === 'portfolio' ? 'km-btn-hero-gold' : 'km-btn-hero-ghost'
        }">แฟ้มงานทั้งหมด (${metrics.totalMenus})</button>
        <button type="button" data-d2-subview="evidence" class="${
          subView === 'evidence' ? 'km-btn-hero-gold' : 'km-btn-hero-ghost'
        }">คลังหลักฐาน (${metrics.totalEvidenceRows})</button>`,
    });

    let bodyHtml = '';
    if (subView === 'portfolio') {
      bodyHtml = renderPortfolioSubView();
    } else if (subView === 'evidence') {
      bodyHtml = renderEvidenceSubView();
    } else {
      bodyHtml = renderOverviewSubView();
    }

    container.innerHTML = `<div class="km-page pb-2">${bannerHtml}${bodyHtml}</div>`;

    container.querySelectorAll('[data-d2-subview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.d2Subview;
        if (!next) return;
        subView = next;
        if (next === 'portfolio' && btn.dataset.d2PortfolioStatus === undefined) {
          portfolioFilterStatus = 'all';
        }
        render();
      });
    });

    container.querySelectorAll('[data-d2-flow]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = Number(btn.dataset.d2Flow ?? '0');
        activeFlowStep = activeFlowStep === next ? 0 : next;
        render();
      });
    });

    container.querySelectorAll('[data-d2-pdca]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const step = Number(btn.dataset.d2Pdca ?? '0');
        activeFlowStep = activeFlowStep === step ? 0 : step;
        subView = 'overview';
        render();
      });
    });

    container.querySelectorAll('[data-d2-portfolio-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const st = btn.dataset.d2PortfolioStatus;
        if (!st) return;
        portfolioFilterStatus = st;
        subView = 'portfolio';
        render();
      });
    });

    const evSearchInput = container.querySelector('#d2-ev-search-input');
    const evTypeSelect = container.querySelector('#d2-ev-type-select');
    const evResultsHost = container.querySelector('#d2-ev-results-host');

    const updateEvidenceResults = () => {
      if (evResultsHost) {
        evResultsHost.innerHTML = renderEvidenceTableMarkup();
      }
    };

    evSearchInput?.addEventListener('input', () => {
      evidenceSearch = evSearchInput.value;
      updateEvidenceResults();
    });

    evTypeSelect?.addEventListener('change', () => {
      evidenceTypeFilter = evTypeSelect.value;
      updateEvidenceResults();
    });
  };

  render();
}
