export function buildPureHtmlViewsRuntimeJs() {
  return `
    var PDCA_STAGES = [
      { code: 'P', nameEn: 'Plan', titleTh: 'วิเคราะห์ ออกแบบ', subtitleTh: 'โครงการสอน · แผนการสอน · PA', accentHex: '#2563EB' },
      { code: 'D', nameEn: 'Do', titleTh: 'ดำเนินการ', subtitleTh: 'จัดการเรียนรู้ · สื่อ · ดูแลผู้เรียน', accentHex: '#742B90' },
      { code: 'C', nameEn: 'Check', titleTh: 'ประเมินผล', subtitleTh: 'นิเทศ · ผลการใช้หลักสูตร · T-SAR', accentHex: '#D97706' },
      { code: 'A', nameEn: 'Act', titleTh: 'ปรับปรุงพัฒนา', subtitleTh: 'วิจัย CAR · PLC · พัฒนาต่อเนื่อง', accentHex: '#16A34A' },
      { code: 'E', nameEn: 'Evidence', titleTh: 'หลักฐานเชิงประจักษ์', subtitleTh: 'ชิ้นงาน · ไฟล์ PDF · Google Drive', accentHex: '#531D69' }
    ];

    var DASHBOARD_MODULE_SPECS = [
      { order: 1, topicId: 'd1-lesson-plan', title: 'จัดการเรียนรู้', subtitle: 'แผนการสอน ส22107 (8) & ส23105 (10) · 18 แผน', icon: 'lesson-plan', pdca: ['P', 'D'] },
      { order: 2, topicId: 'd1-research', title: 'วิจัยในชั้นเรียน', subtitle: 'แก้ปัญหาและพัฒนาการเรียนรู้ (CAR)', icon: 'classroom-research', pdca: ['C', 'A'] },
      { order: 3, topicId: 'd1-media', title: 'สื่อ นวัตกรรมและเทคโนโลยี', subtitle: 'ใบงาน 1.1–5.4, Co-5STEPs Jigsaw & แอปฯ', icon: 'teaching-media', pdca: ['D', 'E'] },
      { order: 4, topicId: 'd2-student-works', title: 'ผลงานและผลลัพธ์นักเรียน', subtitle: 'ภาระงาน 7 ชิ้นงาน / ความสำเร็จผู้เรียน', icon: 'student-works', pdca: ['D', 'E'] },
      { order: 5, topicId: 'd2-character', title: 'คุณลักษณะอันพึงประสงค์', subtitle: 'ปลูกฝังคุณธรรม วินัย 9 ประการ', icon: 'desirable-traits', pdca: ['D', 'C'] },
      { order: 6, topicId: 'd2-competency', title: 'ระบบดูแลช่วยเหลือนักเรียน', subtitle: 'โฮมรูมที่ปรึกษา · ชุมนุม · ลูกเสือ ม.2', icon: 'student-support-sys', pdca: ['D', 'A'] },
      { order: 7, topicId: 'syllabus-s22107-s23105', title: 'โครงการสอนและสมรรถนะผู้เรียน', subtitle: 'โครงการสอน ส22107 & ส23105 · สมรรถนะ 5 ด้าน', icon: 'student-competency', pdca: ['P', 'D'] },
      { order: 8, topicId: 'd4-curriculum', title: 'รายงานผลการใช้หลักสูตร', subtitle: 'กรอบหลักสูตร 2551 และมาตรฐานสากล', icon: 'curriculum-report', pdca: ['P', 'C'] },
      { order: 9, topicId: 'd3-tsar', title: 'T-SAR (ประเมินตนเอง)', subtitle: 'รายงานผลการดำเนินงานและคลัง PDF', icon: 'menu-tsar', pdca: ['C', 'E'] },
      { order: 10, topicId: 'd1-supervision', title: 'นิเทศการสอนและตรวจแผนฯ', subtitle: 'ผลตรวจแผนฯ 29/30 (ระดับดีมาก)', icon: 'supervision', pdca: ['C', 'A'] },
      { order: 11, topicId: 'd3-plc', title: 'PLC (ชุมชนการเรียนรู้)', subtitle: 'แลกเปลี่ยนเรียนรู้กลุ่มสาระฯ สังคมศึกษาฯ', icon: 'menu-plc', pdca: ['A', 'E'] },
      { order: 12, topicId: 'd3-pa', title: 'PA (ข้อตกลงพัฒนางาน)', subtitle: 'ข้อตกลง ว9/2564 · เป้าหมายและประเด็นท้าทาย', icon: 'menu-pa', pdca: ['P', 'E'] }
    ];

    var INTEGRATED_FLOW_STEPS = [
      { num: 1, title: 'วิเคราะห์ (Analyze)', desc: 'โครงสร้างหลักสูตร/โครงการสอน', topics: ['syllabus-s22107-s23105', 'd4-curriculum', 'd1-research'], cardTone: 'border-sky-300 bg-sky-50/70', badgeTone: 'bg-sky-600' },
      { num: 2, title: 'ออกแบบ (Design)', desc: 'แผนฯ ส22107 (8) & ส23105 (10)', topics: ['d1-lesson-plan', 'd1-media'], cardTone: 'border-pink-300 bg-pink-50/70', badgeTone: 'bg-pink-600' },
      { num: 3, title: 'ดำเนินการ (Implement)', desc: 'ตารางสอน 17 คาบ & พัฒนาผู้เรียน', topics: ['d2-competency', 'd2-character'], cardTone: 'border-amber-300 bg-amber-50/70', badgeTone: 'bg-amber-600' },
      { num: 4, title: 'ประเมินผล (Evaluate)', desc: 'ตรวจแผนฯ 29/30 & ชิ้นงาน 7 ชิ้น', topics: ['d1-supervision', 'd2-student-works'], cardTone: 'border-emerald-300 bg-emerald-50/70', badgeTone: 'bg-emerald-600' },
      { num: 5, title: 'ปรับปรุง/ขยายผล (Improve/Share)', desc: 'PLC ศุกร์ คาบ 5 · PA · คลัง PDF', topics: ['d3-plc', 'd3-pa', 'd3-tsar'], cardTone: 'border-cyan-300 bg-cyan-50/70', badgeTone: 'bg-cyan-600' }
    ];

    var PDCA_FOOTER_CYCLES = [
      { letter: 'P', title: 'วางแผน (Plan)', step: 2, badge: 'bg-sky-600', border: 'border-sky-200 bg-sky-50/70' },
      { letter: 'D', title: 'ดำเนินการ (Do)', step: 3, badge: 'bg-rose-600', border: 'border-rose-200 bg-rose-50/70' },
      { letter: 'C', title: 'ติดตาม/ประเมิน (Check)', step: 4, badge: 'bg-emerald-600', border: 'border-emerald-200 bg-emerald-50/70' },
      { letter: 'A', title: 'ปรับปรุง/พัฒนา (Act)', step: 5, badge: 'bg-purple-600', border: 'border-purple-200 bg-purple-50/70' }
    ];

    var CARD_ACCENT_PALETTES = [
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
      { border: 'border-violet-300 hover:border-violet-500', bg: 'bg-violet-50/75' }
    ];

    var ALBUM_CACHE_KEY = 'ns_teacher_kms_albums_cache_v1';
    var ACTIVITY_ROOT_FOLDER_ID = '1NkaasNsllImra6G4wGQfewpKmbolPP1C';
    var activityAlbums = [];
    var activityAlbumsLoaded = false;
    var activityConfig2FolderUrl = '';
    var isSyncingAlbums = false;
    var albumRegistryListenerBound = false;
    var activeDashboardPhase = 'all';
    var d2SubView = 'overview';
    var d2FlowStep = 0;
    var d2PortfolioStatus = 'all';
    var d2EvSearch = '';
    var d2EvType = 'all';
    var homeSchFilter = 'all';
    var detailSchFilter = 'all';
    var editingSlot = null;
    var editingProfilePersonal = false;
    var editingCareerId = null;
    var editingSubjectId = null;

    function getDriveFolderUrl(fid) {
      var clean = String(fid || ACTIVITY_ROOT_FOLDER_ID).trim() || ACTIVITY_ROOT_FOLDER_ID;
      return 'https://drive.google.com/drive/folders/' + encodeURIComponent(clean);
    }

    function getDriveImageUrl(fileId) {
      var trimmed = String(fileId || '').trim();
      if (!trimmed) return '';
      if (/^https?:\\/\\//i.test(trimmed)) return safeUrl(trimmed);
      return 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(trimmed) + '&sz=w800';
    }

    function loadCachedActivityAlbums() {
      try {
        var raw = localStorage.getItem(ALBUM_CACHE_KEY);
        if (!raw) return [];
        var arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length > 0) return normalizeActivityAlbums(arr, []);
      } catch (e) {}
      return [];
    }

    function saveCachedActivityAlbums(albums) {
      try {
        localStorage.setItem(ALBUM_CACHE_KEY, JSON.stringify(albums));
      } catch (e) {}
    }

    function normalizeActivityAlbums(rawAlbums, prevAlbums, rootFolderId) {
      if (!Array.isArray(rawAlbums)) return [];
      var prevMap = {};
      (prevAlbums || []).forEach(function (a) { prevMap[a.id] = a.cover; });
      return rawAlbums.map(function (entry, idx) {
        var alb = entry && typeof entry === 'object' ? entry : {};
        var folderId = String(alb.id || alb.folderId || ('album-' + idx)).trim();
        var rawImages = alb.images || alb.photos || alb.files || (alb.coverId ? [alb.coverId] : (alb.coverUrl ? [alb.coverUrl] : []));
        var images = Array.isArray(rawImages) ? rawImages.map(function (img) {
          if (typeof img === 'string') return img.trim();
          if (img && typeof img === 'object') {
            return String(img.id || img.fileId || img.thumbUrl || img.thumbnailUrl || img.fullUrl || img.url || img.driveUrl || '').trim();
          }
          return '';
        }).filter(Boolean) : [];
        var prevCover = prevMap[folderId];
        var cover = (prevCover && images.indexOf(prevCover) >= 0) ? prevCover : (images.length > 0 ? images[Math.floor(Math.random() * images.length)] : '');
        var count = typeof alb.count === 'number' ? alb.count : images.length;
        var rawTarget = alb.id || alb.folderId;
        var fallbackUrl = rawTarget ? getDriveFolderUrl(String(rawTarget)) : getDriveFolderUrl(rootFolderId);
        var url = safeUrl(String(alb.url || alb.link || fallbackUrl)) || fallbackUrl;
        return {
          id: folderId,
          name: String(alb.name || alb.title || alb.folderName || 'อัลบั้มกิจกรรม').trim(),
          url: url,
          images: images,
          count: count,
          cover: cover
        };
      }).filter(function (a) { return Boolean(a.name); });
    }

    function extractDriveFolderIdFromUrl(url) {
      var raw = String(url || '').trim();
      if (!raw) return '';
      var m = raw.match(/\\/folders\\/([a-zA-Z0-9_-]+)/);
      return m ? m[1] : '';
    }

    function mapConfig2ActivityFolder(photoFolders, rootFolderId, prevAlbums) {
      var cleanRoot = String(rootFolderId || ACTIVITY_ROOT_FOLDER_ID).trim() || ACTIVITY_ROOT_FOLDER_ID;
      var finder = typeof findBestSyncedCategory === 'function' ? findBestSyncedCategory : null;
      var matched = finder ? finder(photoFolders, {
        menuTitle: 'ภาพกิจกรรม',
        folderTitle: 'ภาพกิจกรรม',
        folderId: cleanRoot
      }) : null;
      if (!matched) {
        return {
          matchedFolder: null,
          folderId: cleanRoot,
          folderUrl: getDriveFolderUrl(cleanRoot),
          folderName: 'ภาพกิจกรรม',
          hasSubfolderAlbums: false,
          albums: []
        };
      }
      var resolvedId = extractDriveFolderIdFromUrl(matched.folderUrl) || cleanRoot;
      var resolvedUrl = safeUrl(matched.folderUrl || getDriveFolderUrl(resolvedId)) || getDriveFolderUrl(resolvedId);
      var resolvedName = String(matched.folderName || matched.categoryName || 'ภาพกิจกรรม').trim();
      var nested = Array.isArray(matched.subfolders) ? matched.subfolders : (Array.isArray(matched.albums) ? matched.albums : null);
      if (nested && nested.length > 0) {
        return {
          matchedFolder: matched,
          folderId: resolvedId,
          folderUrl: resolvedUrl,
          folderName: resolvedName,
          hasSubfolderAlbums: true,
          albums: normalizeActivityAlbums(nested, prevAlbums || [], resolvedId)
        };
      }
      var directPhotos = Array.isArray(matched.photos) ? matched.photos : [];
      if (directPhotos.length > 0) {
        return {
          matchedFolder: matched,
          folderId: resolvedId,
          folderUrl: resolvedUrl,
          folderName: resolvedName,
          hasSubfolderAlbums: false,
          albums: normalizeActivityAlbums([{
            id: resolvedId,
            name: resolvedName,
            url: resolvedUrl,
            photos: directPhotos,
            count: Number(matched.photoCount !== undefined ? matched.photoCount : directPhotos.length)
          }], prevAlbums || [], resolvedId)
        };
      }
      return {
        matchedFolder: matched,
        folderId: resolvedId,
        folderUrl: resolvedUrl,
        folderName: resolvedName,
        hasSubfolderAlbums: false,
        albums: []
      };
    }

    activityAlbums = loadCachedActivityAlbums();
    if (activityAlbums.length === 0 && Array.isArray(SEED_BUNDLE.activityAlbums) && SEED_BUNDLE.activityAlbums.length > 0) {
      activityAlbums = normalizeActivityAlbums(SEED_BUNDLE.activityAlbums, [], ACTIVITY_ROOT_FOLDER_ID);
    }
    if (activityAlbums.length > 0) activityAlbumsLoaded = true;

    function matchesScheduleFilter(slot, filter) {
      if (filter === 'all') return true;
      var code = String(slot.subjectCode || '');
      if (filter === 'ส22107') return code.indexOf('ส22107') >= 0;
      if (filter === 'ส23105') return code.indexOf('ส23105') >= 0;
      return code.indexOf('ส22107') < 0 && code.indexOf('ส23105') < 0;
    }

    function calcEvidenceRatioPercent(topics) {
      var total = 0;
      var completed = 0;
      (topics || []).forEach(function (t) {
        (t.evidenceRows || []).forEach(function (r) {
          total += 1;
          if (r.status === 'ครบถ้วน') completed += 1;
        });
      });
      var percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { completedEvidence: completed, totalEvidence: total, percent: percent };
    }

    function computeDashboardSummary() {
      var topics = state.topics || [];
      var topicMap = {};
      topics.forEach(function (t) { topicMap[t.id] = t; });
      var modules = DASHBOARD_MODULE_SPECS.map(function (spec) {
        var matched = topicMap[spec.topicId];
        var rows = (matched && matched.evidenceRows) || [];
        var comp = rows.filter(function (r) { return r.status === 'ครบถ้วน'; }).length;
        return Object.assign({}, spec, {
          status: (matched && matched.status) || 'รอตรวจสอบ',
          evidenceCount: rows.length,
          completedEvidenceCount: comp,
          attachmentCount: ((matched && matched.attachments) || []).length,
          domainId: (matched && matched.domainId) || ''
        });
      });
      var completedModules = modules.filter(function (m) { return m.status === 'ครบถ้วน'; }).length;
      var inProgressModules = modules.filter(function (m) { return m.status === 'กำลังดำเนินการ'; }).length;
      var pendingModules = modules.filter(function (m) { return m.status === 'รอตรวจสอบ'; }).length;
      var evStats = calcEvidenceRatioPercent(topics);
      var paDefs = [
        { id: 'pa-learning', domainId: 'cat-curriculum', label: 'ด้านการจัดการเรียนรู้', subtitle: 'หลักสูตร · โครงการสอน · แผนฯ 18 แผน · นิเทศ', barColorHex: '#16A34A' },
        { id: 'pa-support', domainId: 'cat-learners', label: 'ด้านการส่งเสริมและสนับสนุน', subtitle: 'สื่อ/ใบงาน · ภาระงาน · คุณลักษณะ · ดูแลผู้เรียน', barColorHex: '#2563EB' },
        { id: 'pa-professional', domainId: 'cat-professional', label: 'ด้านการพัฒนาตนเองและวิชาชีพ', subtitle: 'PLC · วิจัย CAR · PA ว9/2564 · T-SAR', barColorHex: '#742B90' }
      ];
      var paDimensions = paDefs.map(function (def) {
        var domTopics = topics.filter(function (t) { return t.domainId === def.domainId; });
        var st = calcEvidenceRatioPercent(domTopics);
        return {
          id: def.id,
          label: def.label,
          subtitle: def.subtitle,
          percent: st.percent,
          completedTopics: domTopics.filter(function (t) { return t.status === 'ครบถ้วน'; }).length,
          totalTopics: domTopics.length,
          completedEvidence: st.completedEvidence,
          totalEvidence: st.totalEvidence,
          firstTopicId: (domTopics[0] && domTopics[0].id) || 'd1-lesson-plan',
          barColorHex: def.barColorHex
        };
      });
      var teachingHours = (state.workload || []).reduce(function (s, w) { return s + (Number(w.hoursPerWeek) || 0); }, 0);
      var sup = (CURR && CURR.supervision) || { totalScore: 29, maxTotalScore: 30, qualityLevel: 'ดีมาก' };
      var pdf0 = (state.pdfDocuments && state.pdfDocuments[0]) || { url: '' };
      var pdf3 = (state.pdfDocuments && state.pdfDocuments[3]) || { url: '' };
      return {
        modules: modules,
        totalModules: modules.length,
        completedModules: completedModules,
        inProgressModules: inProgressModules,
        pendingModules: pendingModules,
        totalEvidence: evStats.totalEvidence,
        completedEvidence: evStats.completedEvidence,
        overallProgressPercent: evStats.percent,
        paDimensions: paDimensions,
        outcomes: [
          { id: 'out-supervision', label: 'ผลตรวจแผนฯ', value: sup.totalScore + '/' + sup.maxTotalScore, caption: 'ส22107 & ส23105 · ระดับ' + sup.qualityLevel, targetTopicId: 'd1-supervision' },
          { id: 'out-workload', label: 'ภาระงานสอน', value: teachingHours + ' ชม.', caption: '17 คาบ + กิจกรรม', targetTopicId: 'd2-competency' },
          { id: 'out-character', label: 'คุณลักษณะฯ', value: '9 ประการ', caption: 'สมรรถนะ 5 ด้าน', targetTopicId: 'd2-character' }
        ],
        reportShortcuts: [
          { id: 'rep-tsar', shortLabel: 'T-SAR', subLabel: 'ประเมินตนเอง / PDF', kind: 'topic', topicId: 'd3-tsar' },
          { id: 'rep-pa', shortLabel: 'PA', subLabel: 'ผลการพัฒนางาน', kind: 'topic', topicId: 'd3-pa' },
          { id: 'rep-plc', shortLabel: 'PLC', subLabel: 'รายงานกลุ่มสาระฯ', kind: 'topic', topicId: 'd3-plc' },
          { id: 'rep-supervision', shortLabel: 'นิเทศการสอน', subLabel: 'ผลตรวจ 29/30', kind: 'topic', topicId: 'd1-supervision' },
          { id: 'rep-plan-pdf', shortLabel: 'แผนฯ ส22107', subLabel: 'ไฟล์ PDF 89 หน้า', kind: 'pdf', pdfUrl: pdf0.url, topicId: 'd1-lesson-plan' },
          { id: 'rep-plan-s23105-pdf', shortLabel: 'แผนฯ ส23105', subLabel: 'ไฟล์ PDF 62 หน้า', kind: 'pdf', pdfUrl: pdf3.url, topicId: 'd1-lesson-plan' }
        ],
        totalTeachingHours: teachingHours
      };
    }

    function computeDashboard2Metrics() {
      var topics = state.topics || [];
      var totalMenus = topics.length;
      var completedMenus = topics.filter(function (t) { return t.status === 'ครบถ้วน'; }).length;
      var inProgressMenus = topics.filter(function (t) { return t.status === 'กำลังดำเนินการ'; }).length;
      var pendingMenus = topics.filter(function (t) { return t.status === 'รอตรวจสอบ'; }).length;
      var totalEvidenceRows = topics.reduce(function (s, t) { return s + (t.evidenceRows || []).length; }, 0);
      var totalAttachments = topics.reduce(function (s, t) { return s + (t.attachments || []).length; }, 0);
      var totalTeachingHours = (state.workload || []).reduce(function (s, w) { return s + (Number(w.hoursPerWeek) || 0); }, 0);
      var completionPercent = totalMenus === 0 ? 0 : Math.round((completedMenus / totalMenus) * 100);
      function scoreGroup(ids) {
        var grp = topics.filter(function (t) { return ids.indexOf(t.id) >= 0; });
        if (grp.length === 0) return 0;
        var sum = grp.reduce(function (acc, t) {
          if (t.status === 'ครบถ้วน') return acc + 100;
          if (t.status === 'กำลังดำเนินการ') return acc + 75;
          return acc + 25;
        }, 0);
        return Math.round(sum / grp.length);
      }
      function findMetric(tid, fb) {
        var f = topics.find(function (t) { return t.id === tid; });
        return (f && f.studentMetrics && f.studentMetrics[0] && f.studentMetrics[0].value) || fb;
      }
      return {
        totalMenus: totalMenus,
        completedMenus: completedMenus,
        inProgressMenus: inProgressMenus,
        pendingMenus: pendingMenus,
        totalEvidenceRows: totalEvidenceRows,
        totalAttachments: totalAttachments,
        totalTeachingHours: totalTeachingHours,
        completionPercent: completionPercent,
        paDomains: [
          { label: '1. หลักสูตร & แผนการสอน (ส22107/ส23105)', percent: scoreGroup(['syllabus-s22107-s23105', 'd1-lesson-plan', 'd1-supervision', 'd4-curriculum']), color: 'from-[#0284C7] to-[#38BDF8]', firstTopicId: 'syllabus-s22107-s23105' },
          { label: '2. ชิ้นงาน สื่อ ใบงาน & พัฒนาผู้เรียน', percent: scoreGroup(['d2-student-works', 'd1-media', 'd2-character', 'd2-competency']), color: 'from-[#742B90] to-[#A855F7]', firstTopicId: 'd2-student-works' },
          { label: '3. PLC · วิจัย CAR · PA · คลังเอกสาร PDF', percent: scoreGroup(['d3-plc', 'd1-research', 'd3-pa', 'd3-tsar']), color: 'from-[#DB2777] to-[#F472B6]', firstTopicId: 'd3-plc' }
        ],
        outcomeCards: [
          { title: 'ผลตรวจแผนฯ 2 วิชา', value: findMetric('d1-supervision', '29 / 30'), sub: 'ดีมาก (เฉลี่ย 2.90)', topicId: 'd1-supervision', tone: 'border-sky-200 bg-sky-50/75 text-sky-900', valColor: 'text-sky-700', emoji: '👩‍🏫' },
          { title: 'แผนการสอน 2 วิชา', value: findMetric('d1-lesson-plan', '18 แผน (2 วิชา)'), sub: 'ส22107 (8) · ส23105 (10)', topicId: 'd1-lesson-plan', tone: 'border-amber-200 bg-amber-50/75 text-amber-900', valColor: 'text-amber-700', emoji: '📚' },
          { title: 'ภาระงาน 2 วิชา', value: findMetric('d2-student-works', '7 ชิ้นงาน'), sub: 'ส22107 (4) · ส23105 (3)', topicId: 'd2-student-works', tone: 'border-emerald-200 bg-emerald-50/75 text-emerald-900', valColor: 'text-emerald-700', emoji: '🏆' }
        ]
      };
    }

    function updateAlbumHeaderControls() {
      var badge = document.getElementById('home-albums-count-badge');
      if (badge) badge.textContent = activityAlbums.length > 0 ? (activityAlbums.length + ' อัลบั้ม') : 'Google Drive';
      var icon = document.getElementById('home-sync-albums-icon');
      if (icon) {
        if (isSyncingAlbums) icon.classList.add('animate-spin');
        else icon.classList.remove('animate-spin');
      }
    }

    function renderActivityAlbumsGrid() {
      var grid = document.getElementById('activityGalleryGrid');
      if (!grid) return;
      updateAlbumHeaderControls();
      var rawScriptUrl = (state.sync && state.sync.appsScriptUrl) ? String(state.sync.appsScriptUrl).trim() : '';
      var hasBridge = !!(window.google && window.google.script && window.google.script.run && window.google.script.run.getKmActivityAlbumsFromDrive);
      var hasRegistryApi = Boolean((DRIVE_FOLDERS_CFG && DRIVE_FOLDERS_CFG.apiUrl) || (Boolean(rawScriptUrl) && !/\\/dev(?:[?#].*)?$/i.test(rawScriptUrl)) || hasBridge);
      var rootFolderUrl = activityConfig2FolderUrl || getDriveFolderUrl((state.sync && state.sync.driveFolderId) || ACTIVITY_ROOT_FOLDER_ID);
      var driveOpenBtn = document.getElementById('home-open-drive-btn');
      if (driveOpenBtn && rootFolderUrl) driveOpenBtn.setAttribute('href', rootFolderUrl);

      if (activityAlbums.length === 0) {
        var syncingNow = isSyncingAlbums || (!activityAlbumsLoaded && hasRegistryApi);
        grid.innerHTML = '<div class="col-span-full flex flex-col items-center gap-2.5">' +
          '<a href="' + esc(rootFolderUrl) + '" target="_blank" rel="noopener noreferrer" class="group w-full max-w-md rounded-2xl border border-[#D5B9E1] overflow-hidden hover:shadow-md hover:border-[#742B90] transition cursor-pointer bg-white flex flex-col">' +
            '<figure class="m-0 flex flex-1 flex-col">' +
              '<div class="relative h-32 bg-gradient-to-br from-[#5B2072] via-[#742B90] to-[#4338CA] overflow-hidden flex flex-col items-center justify-center text-white p-3">' +
                svgIcon(syncingNow ? 'refresh-cw' : 'folder-open', 'w-9 h-9 text-[#FDE68A] drop-shadow transition duration-300 ' + (syncingNow ? 'animate-spin' : 'group-hover:scale-110')) +
                '<span class="mt-2 text-xs font-bold text-center">' + (syncingNow ? 'กำลังซิงค์ข้อมูล Config2 หมวดหมู่ ภาพกิจกรรม...' : 'คลิกเปิดดูโฟลเดอร์ภาพกิจกรรมใน Google Drive') + '</span>' +
              '</div>' +
              '<figcaption class="p-3 text-center bg-white flex-1 flex flex-col justify-center">' +
                '<span class="block text-xs font-bold text-[#2A0F35] group-hover:text-[#742B90] break-words leading-snug">' +
                  (syncingNow ? 'กำลังเชื่อมต่อคลังภาพหลักฐาน (Config2)...' : 'ภาพกิจกรรม (Google Drive)') +
                '</span>' +
              '</figcaption>' +
            '</figure>' +
          '</a>' +
        '</div>';
        return;
      }

      grid.innerHTML = activityAlbums.map(function (alb, idx) {
        var coverSrc = getDriveImageUrl(alb.cover);
        var photoCount = alb.count || (alb.images && alb.images.length) || 0;
        var fallbackBox = '<div class="' + (coverSrc ? 'hidden' : 'flex') + ' w-full h-full flex-col items-center justify-center text-white p-3 text-center bg-gradient-to-br from-[#5B2072] via-[#742B90] to-[#4338CA] group-hover:scale-105 transition duration-300">' +
          svgIcon('image', 'w-7 h-7 text-[#FDE68A] mb-1.5 shrink-0') +
          '<span class="text-[11px] font-bold leading-snug break-words line-clamp-3">' + esc(alb.name) + '</span>' +
        '</div>';
        return '<article class="group rounded-2xl border border-[#D5B9E1] overflow-hidden hover:shadow-md hover:border-[#742B90] transition bg-white flex flex-col">' +
          '<a href="' + esc(alb.url) + '" target="_blank" rel="noopener noreferrer" class="flex flex-1 flex-col cursor-pointer">' +
            '<figure class="m-0 flex flex-1 flex-col">' +
              '<div class="relative h-32 sm:h-36 bg-[#2A0F35] overflow-hidden flex items-center justify-center shrink-0">' +
                (coverSrc ? '<img src="' + esc(coverSrc) + '" alt="' + esc(alb.name) + '" loading="lazy" referrerpolicy="no-referrer" data-album-cover-img="true" data-album-idx="' + idx + '" data-retry-count="0" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />' : '') +
                fallbackBox +
                (photoCount > 0 ? '<span class="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-xs text-[#FDE68A] text-[10px] font-bold shadow flex items-center gap-1 tabular-nums">' + svgIcon('camera', 'w-3 h-3') + '<span>' + photoCount + ' รูป</span></span>' : '') +
              '</div>' +
              '<figcaption class="p-2.5 sm:p-3 text-center bg-white flex-1 flex flex-col justify-center border-t border-[#E7D8EF]">' +
                '<span class="block text-xs font-bold text-[#2A0F35] group-hover:text-[#742B90] break-words whitespace-normal leading-snug">' + esc(alb.name) + '</span>' +
              '</figcaption>' +
            '</figure>' +
          '</a>' +
        '</article>';
      }).join('');

      grid.querySelectorAll('[data-album-cover-img]').forEach(function (imgEl) {
        imgEl.addEventListener('error', function () {
          var albIdx = Number(imgEl.getAttribute('data-album-idx'));
          var retryCount = Number(imgEl.getAttribute('data-retry-count') || '0');
          var alb = !isNaN(albIdx) ? activityAlbums[albIdx] : null;
          var images = (alb && Array.isArray(alb.images)) ? alb.images : [];
          if (alb && images.length > 1 && retryCount < Math.min(images.length - 1, 3)) {
            var currentIdx = images.indexOf(alb.cover);
            var nextCand = images[(Math.max(0, currentIdx) + retryCount + 1) % images.length];
            var nextSrc = getDriveImageUrl(nextCand);
            if (nextSrc && nextSrc !== imgEl.getAttribute('src')) {
              imgEl.setAttribute('data-retry-count', String(retryCount + 1));
              imgEl.setAttribute('src', nextSrc);
              return;
            }
          }
          imgEl.style.display = 'none';
          var fb = imgEl.nextElementSibling;
          if (fb) { fb.classList.remove('hidden'); fb.classList.add('flex'); }
        });
      });
    }

    function extractAlbumsPayload(data) {
      if (Array.isArray(data)) return data;
      if (data && typeof data === 'object') {
        var cand = data.albums || data.folders || data.activityAlbums;
        if (Array.isArray(cand)) return cand;
      }
      return null;
    }

    function fetchAlbumsJsonp(url) {
      return new Promise(function (resolve, reject) {
        var cbName = '__kmAlbCb_' + Date.now() + '_' + Math.floor(Math.random() * 9999);
        var script = document.createElement('script');
        var timer = window.setTimeout(function () {
          try { delete window[cbName]; } catch (e) { window[cbName] = undefined; }
          if (script.parentNode) script.parentNode.removeChild(script);
          reject(new Error('timeout'));
        }, 12000);
        window[cbName] = function (data) {
          window.clearTimeout(timer);
          try { delete window[cbName]; } catch (e) { window[cbName] = undefined; }
          if (script.parentNode) script.parentNode.removeChild(script);
          resolve(data);
        };
        script.onerror = function () {
          window.clearTimeout(timer);
          try { delete window[cbName]; } catch (e) { window[cbName] = undefined; }
          if (script.parentNode) script.parentNode.removeChild(script);
          reject(new Error('jsonp_error'));
        };
        script.src = url + (url.indexOf('?') >= 0 ? '&' : '?') + 'callback=' + encodeURIComponent(cbName);
        document.head.appendChild(script);
      });
    }

    function pickFreshRandomCovers(list) {
      return (list || []).map(function (alb) {
        if (!alb.images || alb.images.length === 0) return alb;
        var next = alb.images[Math.floor(Math.random() * alb.images.length)];
        if (alb.images.length > 1 && next === alb.cover) {
          var others = alb.images.filter(function (i) { return i !== alb.cover; });
          if (others.length > 0) next = others[Math.floor(Math.random() * others.length)];
        }
        return Object.assign({}, alb, { cover: next });
      });
    }

    function fetchActivityAlbumsFromCloud(manual) {
      var folderId = (state.sync && state.sync.driveFolderId) || ACTIVITY_ROOT_FOLDER_ID;
      var scriptUrl = (state.sync && state.sync.appsScriptUrl) ? String(state.sync.appsScriptUrl).trim() : '';
      var apiCfgUrl = (DRIVE_FOLDERS_CFG && DRIVE_FOLDERS_CFG.apiUrl) ? String(DRIVE_FOLDERS_CFG.apiUrl).trim() : '';
      var gasRun = window.google && window.google.script && window.google.script.run;
      var hasBridge = !!(gasRun && typeof gasRun.getKmActivityAlbumsFromDrive === 'function');
      if (!apiCfgUrl && !scriptUrl && !hasBridge) {
        activityAlbumsLoaded = true;
        renderActivityAlbumsGrid();
        if (manual) showToast('ยังไม่ได้ตั้งค่าลิงก์ซิงค์ Google Drive (Config2)');
        return;
      }
      if (isSyncingAlbums) return;
      isSyncingAlbums = true;
      updateAlbumHeaderControls();
      if (manual) showToast('กำลังซิงค์อัลบั้มภาพกิจกรรมจาก Config2...');

      var finishAlbums = function (nextList, messageIfEmpty) {
        activityAlbumsLoaded = true;
        isSyncingAlbums = false;
        if (Array.isArray(nextList) && nextList.length > 0) {
          activityAlbums = manual ? pickFreshRandomCovers(nextList) : nextList;
          saveCachedActivityAlbums(activityAlbums);
          if (manual) showToast('ซิงค์ภาพกิจกรรมสำเร็จ (' + activityAlbums.length + ' อัลบั้ม)');
        } else if (manual && messageIfEmpty) {
          showToast(messageIfEmpty);
        }
        renderActivityAlbumsGrid();
      };

      var trySubalbumEndpoints = function (targetFolderId, mapped) {
        if (hasBridge) {
          gasRun.withSuccessHandler(function (res) {
            var ext = extractAlbumsPayload(res);
            if (Array.isArray(ext) && ext.length > 0) {
              finishAlbums(normalizeActivityAlbums(ext, manual ? [] : activityAlbums, targetFolderId));
            } else if (mapped && mapped.albums.length > 0) {
              finishAlbums(mapped.albums);
            } else if (Array.isArray(SEED_BUNDLE.activityAlbums) && SEED_BUNDLE.activityAlbums.length > 0) {
              finishAlbums(normalizeActivityAlbums(SEED_BUNDLE.activityAlbums, manual ? [] : activityAlbums, targetFolderId));
            } else if (mapped && mapped.matchedFolder) {
              finishAlbums(normalizeActivityAlbums([{ id: targetFolderId, name: mapped.folderName, url: mapped.folderUrl, images: [], count: 0 }], [], targetFolderId));
            } else {
              finishAlbums(null, 'ยังไม่พบข้อมูลอัลบั้มในหมวดหมู่ ภาพกิจกรรม');
            }
          }).withFailureHandler(function () {
            finishAlbums(mapped && mapped.albums.length > 0 ? mapped.albums : null, 'ยังไม่สามารถดึงข้อมูลอัลบั้มจาก Google Drive ได้ในขณะนี้');
          }).getKmActivityAlbumsFromDrive(targetFolderId);
          return;
        }

        var gasUrl = (scriptUrl && !/\\/dev(?:[?#].*)?$/i.test(scriptUrl)) ? scriptUrl : '';
        if (gasUrl) {
          var albumApiUrl = gasUrl + (gasUrl.indexOf('?') >= 0 ? '&' : '?') + 'action=getAlbums&folderId=' + encodeURIComponent(targetFolderId) + '&_t=' + Date.now();
          fetch(albumApiUrl, { method: 'GET', redirect: 'follow', cache: 'no-store' })
            .then(function (r) { return r.text(); })
            .then(function (txt) {
              try {
                var parsed = JSON.parse(txt);
                var ext = extractAlbumsPayload(parsed);
                if (ext && ext.length > 0) return ext;
              } catch (e) {}
              return fetchAlbumsJsonp(albumApiUrl).then(extractAlbumsPayload);
            })
            .then(function (ext) {
              if (Array.isArray(ext) && ext.length > 0) {
                finishAlbums(normalizeActivityAlbums(ext, manual ? [] : activityAlbums, targetFolderId));
              } else if (mapped && mapped.albums.length > 0) {
                finishAlbums(mapped.albums);
              } else if (Array.isArray(SEED_BUNDLE.activityAlbums) && SEED_BUNDLE.activityAlbums.length > 0) {
                finishAlbums(normalizeActivityAlbums(SEED_BUNDLE.activityAlbums, manual ? [] : activityAlbums, targetFolderId));
              } else if (mapped && mapped.matchedFolder) {
                finishAlbums(normalizeActivityAlbums([{ id: targetFolderId, name: mapped.folderName, url: mapped.folderUrl, images: [], count: 0 }], [], targetFolderId));
              } else {
                finishAlbums(null, 'ยังไม่พบข้อมูลอัลบั้มในหมวดหมู่ ภาพกิจกรรม');
              }
            })
            .catch(function () {
              if (mapped && mapped.albums.length > 0) finishAlbums(mapped.albums);
              else if (Array.isArray(SEED_BUNDLE.activityAlbums) && SEED_BUNDLE.activityAlbums.length > 0) {
                finishAlbums(normalizeActivityAlbums(SEED_BUNDLE.activityAlbums, manual ? [] : activityAlbums, targetFolderId));
              } else if (mapped && mapped.matchedFolder) {
                finishAlbums(normalizeActivityAlbums([{ id: targetFolderId, name: mapped.folderName, url: mapped.folderUrl, images: [], count: 0 }], [], targetFolderId));
              } else {
                finishAlbums(null, 'ยังไม่สามารถดึงข้อมูลอัลบั้มจาก Google Drive ได้ในขณะนี้');
              }
            });
          return;
        }

        if (mapped && mapped.albums.length > 0) {
          finishAlbums(mapped.albums);
        } else if (Array.isArray(SEED_BUNDLE.activityAlbums) && SEED_BUNDLE.activityAlbums.length > 0) {
          finishAlbums(normalizeActivityAlbums(SEED_BUNDLE.activityAlbums, manual ? [] : activityAlbums, targetFolderId));
        } else if (mapped && mapped.matchedFolder) {
          finishAlbums(normalizeActivityAlbums([{ id: targetFolderId, name: mapped.folderName, url: mapped.folderUrl, images: [], count: 0 }], [], targetFolderId));
        } else {
          finishAlbums(null, 'ยังไม่พบข้อมูลอัลบั้มในหมวดหมู่ ภาพกิจกรรม');
        }
      };

      if (typeof syncDriveRegistryData === 'function') {
        syncDriveRegistryData(Boolean(manual), function (registry) {
          var mapped = mapConfig2ActivityFolder(registry && registry.photoFolders, folderId, manual ? [] : activityAlbums);
          if (mapped.folderUrl) activityConfig2FolderUrl = mapped.folderUrl;
          if (mapped.hasSubfolderAlbums && mapped.albums.length > 0) {
            finishAlbums(mapped.albums);
            return;
          }
          trySubalbumEndpoints(mapped.folderId || folderId, mapped);
        }, function () {
          trySubalbumEndpoints(folderId, null);
        });
      } else {
        trySubalbumEndpoints(folderId, null);
      }
    }

    function randomizeActivityCovers() {
      if (activityAlbums.length === 0) {
        fetchActivityAlbumsFromCloud(true);
        return;
      }
      activityAlbums = pickFreshRandomCovers(activityAlbums);
      saveCachedActivityAlbums(activityAlbums);
      renderActivityAlbumsGrid();
      showToast('สุ่มภาพหน้าปกอัลบั้มเรียบร้อยแล้ว');
    }

    function renderHomeView(host) {
      var summary = computeDashboardSummary();
      var workloadItems = state.workload || [];
      var sortedCats = (state.categories || []).slice().sort(function (a, b) { return (a.sortOrder || 0) - (b.sortOrder || 0); });
      var schedule = state.schedule || [];
      var p = state.profile || {};
      var subjectGroupShort = String(p.subjectGroup || '').replace(/^กลุ่มสาระการเรียนรู้/, '').trim() || (p.subjectGroup || '');
      var teachingPeriodCount = schedule.filter(function (s) { return !s.isActivity && String(s.room || '').trim() !== ''; }).length || 17;
      var s22Count = schedule.filter(function (s) { return String(s.subjectCode || '').indexOf('ส22107') >= 0; }).length;
      var s23Count = schedule.filter(function (s) { return String(s.subjectCode || '').indexOf('ส23105') >= 0; }).length;
      var otherSchCount = schedule.length - s22Count - s23Count;
      var bannerUrl = safeUrl(state.homeBannerUrl || state.headerBannerUrl);
      var pdfDocs = state.pdfDocuments || (CURR && CURR.pdfDocuments) || [];

      var homePeriods = [
        { num: 0, time: '07:40-08:35' }, { num: 1, time: '08:35-09:30' }, { num: 2, time: '09:30-10:25' },
        { num: 3, time: '10:25-11:20' }, { num: 4, time: '11:20-12:15' }, { num: 5, time: '12:15-13:10' },
        { num: 6, time: '13:10-14:05' }, { num: 7, time: '14:05-15:00' }, { num: 8, time: '15:00-15:55' }
      ];
      var homeDays = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์'];

      var schFilters = [
        { id: 'all', label: 'ทั้งหมด (' + schedule.length + ')' },
        { id: 'ส22107', label: 'ส22107 ม.2 (' + s22Count + ')' },
        { id: 'ส23105', label: 'ส23105 ม.3 (' + s23Count + ')' },
        { id: 'other', label: 'ส20232 / กิจกรรม (' + otherSchCount + ')' }
      ];

      var briefScheduleHtml = schedule.length === 0
        ? '<div class="py-8 text-center text-xs text-zinc-500">ยังไม่มีข้อมูลตารางสอน</div>'
        : '<div class="rounded-lg border border-zinc-200 bg-white p-2.5 text-zinc-900">' +
            '<div class="mb-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">' +
              schFilters.map(function (f) {
                var act = homeSchFilter === f.id;
                return '<button type="button" data-home-sch-filter="' + esc(f.id) + '" class="rounded-md border px-2.5 py-1 font-semibold transition ' +
                  (act ? 'border-[#742B90] bg-[#742B90] text-white' : 'border-[#D5B9E1] bg-[#FAF6FB] text-[#431853] hover:bg-[#F4ECF7]') + '">' + esc(f.label) + '</button>';
              }).join('') +
            '</div>' +
            '<div class="mb-2 flex items-start justify-between gap-2">' +
              '<div class="flex items-start gap-2">' +
                schoolLogoHtml('mt-0.5 h-8 w-8 shrink-0 object-contain') +
                '<div class="text-[9.5px] leading-[1.35] text-zinc-800">' +
                  '<div class="text-[11px] font-bold text-black">' + esc(p.schoolName) + '</div>' +
                  '<div>ครูผู้สอน: ' + esc(p.fullName) + '</div>' +
                  '<div>กลุ่มสาระฯ: ' + esc(subjectGroupShort) + '</div>' +
                  '<div>จำนวนคาบสอน: ' + teachingPeriodCount + ' คาบ</div>' +
                '</div>' +
              '</div>' +
              '<div class="shrink-0 pt-0.5 text-right text-[10.5px] font-bold text-black">ตารางสอน ภาคเรียนที่ 2 ปีการศึกษา 2569</div>' +
            '</div>' +
            '<table class="w-full min-w-[540px] table-fixed border-collapse border border-zinc-500 text-center text-[9.5px] leading-tight text-zinc-900">' +
              '<caption class="sr-only">ตารางสอน ภาคเรียนที่ 2 ปีการศึกษา 2569</caption>' +
              '<thead><tr><th scope="col" class="w-[46px] border border-zinc-500 px-1 py-1.5 font-bold align-top">วัน</th>' +
                homePeriods.map(function (hp) {
                  return '<th scope="col" class="border border-zinc-500 px-0.5 py-1 font-bold tabular-nums"><span class="block">' + hp.num + '</span><span class="mt-0.5 block whitespace-nowrap text-[8px] font-semibold tracking-tight">' + hp.time + '</span></th>';
                }).join('') +
              '</tr></thead>' +
              '<tbody>' +
                homeDays.map(function (day) {
                  var cells = homePeriods.map(function (hp) {
                    var slot = schedule.find(function (s) { return s.day === day && Number(s.period) === hp.num; });
                    if (!slot) return '<td class="h-11 border border-zinc-500 px-0.5 py-1"></td>';
                    var matched = matchesScheduleFilter(slot, homeSchFilter);
                    var hl = homeSchFilter === 'all' ? '' : (matched ? 'bg-[#F4ECF7] font-semibold ring-1 ring-inset ring-[#742B90]' : 'opacity-30');
                    if (!String(slot.room || '').trim()) {
                      return '<td class="h-11 border border-zinc-500 px-0.5 py-1 align-middle font-bold text-black ' + hl + '">' + esc(slot.subjectCode) + '</td>';
                    }
                    return '<td class="h-11 border border-zinc-500 px-0.5 py-1 align-middle ' + hl + '"><div class="font-medium">' + esc(slot.subjectCode) + '</div><div>' + esc(slot.classroom) + '</div><div>' + esc(slot.room) + '</div></td>';
                  }).join('');
                  return '<tr><th scope="row" class="h-11 border border-zinc-500 px-1 py-1 font-semibold text-black whitespace-nowrap">' + esc(day) + '</th>' + cells + '</tr>';
                }).join('') +
              '</tbody>' +
            '</table>' +
            '<div class="mt-1.5 text-[9px] leading-snug text-zinc-700">หมายเหตุ: ตารางเรียน ทดลองใช้งาน ระหว่างวันที่ 26 - 30 ตุลาคม 2569 (ปรับปรุงแก้ไข ณ วันที่ 24 ต.ค. 69)</div>' +
          '</div>';

      var workloadListHtml = workloadItems.length === 0
        ? '<div class="py-6 text-center text-xs text-zinc-500">ยังไม่มีข้อมูลภาระงานในขณะนี้</div>'
        : workloadItems.map(function (item) {
            return '<button type="button" data-nav="home-workload" class="flex w-full items-start justify-between gap-3 rounded-xl border border-[#E7D8EF] bg-[#FAF6FB]/60 p-2.5 text-left transition hover:border-[#B98CCA]">' +
              '<span class="min-w-0 flex-1 block">' +
                '<span class="flex items-center gap-1.5 text-[11px] font-semibold text-[#742B90]"><span class="inline-block h-2 w-2 shrink-0 rounded-full bg-[#9A5DAE]"></span><span class="truncate">' + esc(item.category) + '</span></span>' +
                '<span class="mt-0.5 block text-xs font-bold text-[#2A0F35] hover:text-[#742B90]">' + esc(item.taskTitle) + '</span>' +
                '<span class="mt-0.5 block line-clamp-2 text-[11px] text-zinc-600">' + esc(item.detail) + '</span>' +
              '</span>' +
              '<span class="shrink-0 rounded-lg bg-[#F4ECF7] px-2 py-1 font-mono text-[11px] font-bold text-[#742B90] tabular-nums">' + esc(item.hoursPerWeek) + ' ชม.</span>' +
            '</button>';
          }).join('');

      var domainSectionHtml = '<section class="space-y-4">' +
        sortedCats.map(function (cat, idx) {
          var domTopics = (state.topics || []).filter(function (t) { return t.domainId === cat.id; });
          var iconName = getCategoryIcon(cat.id, idx);
          return '<div class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white shadow-sm">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#742B90] to-[#9A5DAE] px-4 py-3 text-white">' +
              '<h2 class="m-0 flex min-w-0 items-center gap-2 text-sm font-bold">' + svgIcon(iconName, 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<span class="truncate">' + esc(cat.title) + '</span></h2>' +
              '<div class="flex items-center gap-2 text-[11px] font-bold">' +
                '<span class="rounded-md border border-white/25 bg-white/15 px-2 py-0.5 text-[#FDE68A]">' + esc(cat.indicatorsLabel) + '</span>' +
                '<span class="rounded-md bg-white px-2 py-0.5 text-[#431853] tabular-nums">' + domTopics.length + ' เมนู</span>' +
              '</div>' +
            '</div>' +
            '<div class="grid gap-2.5 p-3 sm:grid-cols-2 lg:grid-cols-4">' +
              (domTopics.length === 0
                ? '<div class="col-span-full py-4 text-center text-xs text-zinc-500">ยังไม่มีเมนูย่อยในหมวดนี้</div>'
                : domTopics.map(function (t) {
                    var em = getTopicEmoji(t.id, t.menuTitle);
                    var fi = getTopicIcon(t.id, t.menuTitle);
                    return '<button type="button" data-open-topic="' + esc(t.id) + '" class="group flex items-center gap-3 rounded-xl border border-[#D5B9E1] bg-[#FAF6FB]/80 px-3 py-2.5 text-left transition hover:border-[#814297] hover:bg-[#F4ECF7]">' +
                      '<span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#B98CCA]/60 bg-white text-base leading-none text-[#742B90] shadow-xs">' +
                        (em ? '<span aria-hidden="true">' + em + '</span>' : svgIcon(fi, 'h-4 w-4')) +
                      '</span>' +
                      '<span class="min-w-0 flex-1 block">' +
                        '<span class="block truncate text-xs font-bold text-[#2A0F35] group-hover:text-[#742B90]">' + esc(t.menuTitle) + '</span>' +
                        '<span class="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">' +
                          '<span class="truncate">' + esc(t.indicatorCode || t.status) + '</span><span aria-hidden="true">·</span>' +
                          '<span class="shrink-0 tabular-nums">' + (t.evidenceRows || []).length + ' รายการ</span>' +
                        '</span>' +
                      '</span>' +
                      svgIcon('arrow-right', 'h-3.5 w-3.5 shrink-0 text-[#814297] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100') +
                    '</button>';
                  }).join('')) +
            '</div>' +
          '</div>';
        }).join('') +
      '</section>';

      var pdfStripHtml = pdfDocs.length === 0 ? '' :
        '<section class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white shadow-sm">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7D8EF] bg-[#FAF6FB] px-4 py-3">' +
            '<h2 class="m-0 flex items-center gap-2 text-sm font-bold text-[#431853]">' + svgIcon('file-text', 'h-4 w-4 text-[#742B90]') + '<span>เอกสารต้นฉบับจริง (ไฟล์ PDF ต้นฉบับ · ภาคเรียนที่ 2/2569)</span></h2>' +
            '<button type="button" data-open-topic="d3-tsar" class="inline-flex items-center gap-1 rounded-lg border border-[#D5B9E1] bg-white px-3 py-1 text-xs font-semibold text-[#742B90] hover:bg-[#F4ECF7]"><span>เปิดคลังเอกสาร PDF ทั้งหมด</span>' + svgIcon('arrow-right', 'h-3.5 w-3.5') + '</button>' +
          '</div>' +
          '<div class="grid gap-3 p-3 sm:grid-cols-2 lg:grid-cols-4">' +
            pdfDocs.map(function (doc) {
              var isLessonPlan = doc.id === 'pdf-plan-s22107' || doc.id === 'pdf-plan-s23105';
              var detailAttr = isLessonPlan
                ? ('data-open-lesson-subject="' + (doc.id === 'pdf-plan-s23105' ? 'S23105' : 'S22107') + '"')
                : ('data-open-syllabus="' + (doc.id === 'pdf-syllabus-s23105' ? 'S23105' : 'S22107') + '"');
              return '<article class="flex flex-col justify-between rounded-xl border border-[#E7D8EF] bg-[#FAF6FB]/60 p-3.5">' +
                '<div>' +
                  '<div class="flex items-center justify-between gap-2 text-[11px] font-bold text-[#742B90]"><span>' + esc(doc.subjectCode) + '</span><span class="rounded border border-[#D5B9E1] bg-white px-1.5 py-0.5 tabular-nums">' + esc(doc.pageCount) + ' หน้า</span></div>' +
                  '<h3 class="mt-1 text-xs font-bold leading-snug text-[#2A0F35]">' + esc(doc.title) + '</h3>' +
                  '<p class="mt-1 text-[11px] leading-relaxed text-zinc-600">' + esc(doc.summary) + '</p>' +
                '</div>' +
                '<div class="mt-3 flex items-center justify-between border-t border-[#E7D8EF] pt-2.5 text-[11px] font-semibold">' +
                  '<a href="' + esc(safeUrl(doc.url)) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[#742B90] hover:underline"><span>เปิดอ่าน PDF</span>' + svgIcon('external-link', 'h-3 w-3') + '</a>' +
                  '<button type="button" ' + detailAttr + ' class="text-zinc-600 hover:text-[#742B90] hover:underline">ดูรายละเอียดในเว็บ</button>' +
                '</div>' +
              '</article>';
            }).join('') +
          '</div>' +
        '</section>';

      var rootDriveUrl = activityConfig2FolderUrl || getDriveFolderUrl((state.sync && state.sync.driveFolderId) || ACTIVITY_ROOT_FOLDER_ID);

      host.innerHTML = '<div class="space-y-6">' +
        '<h1 class="sr-only">หน้าแรก · ระบบจัดการความรู้ (KM) ' + esc(p.fullName) + ' · ' + esc(p.schoolName) + '</h1>' +
        '<section class="overflow-hidden rounded-2xl border-[1.5px] border-[#B98CCA] bg-white shadow-[0_4px_20px_-2px_rgba(116,43,144,0.08)]">' +
          '<div class="relative aspect-[2170/725] w-full overflow-hidden bg-[#5B2072]">' +
            (bannerUrl
              ? '<img src="' + esc(bannerUrl) + '" alt="" aria-hidden="true" class="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-md" />' +
                '<img src="' + esc(bannerUrl) + '" alt="แบนเนอร์ระบบจัดการความรู้ Teacher KMS ' + esc(p.fullName) + ' โรงเรียนนครสวรรค์" class="relative z-10 h-full w-full object-cover object-center" />'
              : '<div class="flex h-full items-center justify-center text-white font-display text-xl font-bold px-6 text-center">ระบบจัดการความรู้ Teacher KMS · ' + esc(p.fullName) + '</div>') +
          '</div>' +
          '<div class="grid grid-cols-1 gap-2 border-t border-[#D5B9E1] bg-[#FAF6FB] p-2 sm:grid-cols-2 lg:grid-cols-4">' +
            '<button type="button" data-nav="profile-personal" class="group flex items-center gap-2.5 rounded-xl border border-purple-200 bg-purple-50/90 px-3 py-2 text-left transition hover:border-purple-300 hover:bg-purple-100/80">' +
              '<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#742B90] to-[#A855F7] text-white shadow-xs transition-transform group-hover:scale-105">' + svgIcon('user', 'h-4 w-4') + '</span>' +
              '<span class="min-w-0 flex-1 block"><span class="block truncate text-xs font-bold leading-tight text-[#3B0764]">' + esc(p.fullName) + '</span><span class="mt-0.5 block truncate text-[11px] font-medium leading-tight text-purple-800/85">ครูผู้สอน · ' + esc(subjectGroupShort) + '</span></span>' +
            '</button>' +
            '<button type="button" data-nav="home-schedule" class="group flex items-center gap-2.5 rounded-xl border border-sky-200 bg-sky-50/90 px-3 py-2 text-left transition hover:border-sky-300 hover:bg-sky-100/80">' +
              '<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-xs transition-transform group-hover:scale-105">' + svgIcon('calendar', 'h-4 w-4') + '</span>' +
              '<span class="min-w-0 flex-1 block"><span class="block truncate text-xs font-bold leading-tight text-sky-950 tabular-nums">ตารางสอน 2/2569 (' + teachingPeriodCount + ' คาบ)</span><span class="mt-0.5 block truncate text-[11px] font-medium leading-tight text-sky-800/85 tabular-nums">รวม ' + schedule.length + ' รายการ · ' + summary.totalTeachingHours + ' ชม./สัปดาห์</span></span>' +
            '</button>' +
            '<button type="button" data-open-syllabus="S22107" class="group flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3 py-2 text-left transition hover:border-emerald-300 hover:bg-emerald-100/80">' +
              '<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xs transition-transform group-hover:scale-105">' + svgIcon('book-open', 'h-4 w-4') + '</span>' +
              '<span class="min-w-0 flex-1 block"><span class="block truncate text-xs font-bold leading-tight text-emerald-950">รายวิชา ส22107</span><span class="mt-0.5 block truncate text-[11px] font-medium leading-tight text-emerald-800/85 tabular-nums">เศรษฐศาสตร์ 2 (ม.2 · ' + s22Count + ' คาบ)</span></span>' +
            '</button>' +
            '<button type="button" data-open-syllabus="S23105" class="group flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 px-3 py-2 text-left transition hover:border-amber-300 hover:bg-amber-100/80">' +
              '<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-xs transition-transform group-hover:scale-105">' + svgIcon('award', 'h-4 w-4') + '</span>' +
              '<span class="min-w-0 flex-1 block"><span class="block truncate text-xs font-bold leading-tight text-amber-950">รายวิชา ส23105</span><span class="mt-0.5 block truncate text-[11px] font-medium leading-tight text-amber-900/85 tabular-nums">ศาสนา ศีลธรรมฯ 6 (ม.3 · ' + s23Count + ' คาบ)</span></span>' +
            '</button>' +
          '</div>' +
        '</section>' +

        '<section class="grid gap-6 lg:grid-cols-12">' +
          '<div class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white shadow-sm lg:col-span-7">' +
            '<div class="flex items-center justify-between gap-2 bg-gradient-to-r from-[#742B90] to-[#9A5DAE] px-4 py-3 text-white">' +
              '<h2 class="m-0 flex items-center gap-2 text-sm font-bold">' + svgIcon('calendar', 'h-4 w-4 text-[#FDE68A]') + '<span>ตารางสอน ภาคเรียนที่ 2 ปีการศึกษา 2569</span></h2>' +
              '<button type="button" data-nav="home-schedule" class="shrink-0 whitespace-nowrap rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-white/25">ดูทั้งหมด</button>' +
            '</div>' +
            '<div class="overflow-x-auto p-3">' + briefScheduleHtml + '</div>' +
          '</div>' +
          '<div class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white shadow-sm lg:col-span-5">' +
            '<div class="flex items-center justify-between gap-2 bg-gradient-to-r from-[#742B90] to-[#9A5DAE] px-4 py-3 text-white">' +
              '<h2 class="m-0 flex items-center gap-2 text-sm font-bold">' + svgIcon('clipboard-list', 'h-4 w-4 text-[#FDE68A]') + '<span>ภาระงานครูประจำสัปดาห์ (' + summary.totalTeachingHours + ' ชม./สัปดาห์)</span></h2>' +
              '<button type="button" data-nav="home-workload" class="shrink-0 whitespace-nowrap rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-white/25">ดูทั้งหมด</button>' +
            '</div>' +
            '<div class="space-y-2.5 p-3">' + workloadListHtml + '</div>' +
          '</div>' +
        '</section>' +

        domainSectionHtml +
        pdfStripHtml +

        '<section class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white shadow-sm">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#742B90] to-[#9A5DAE] px-4 py-3 text-white">' +
            '<h2 class="m-0 flex items-center gap-2 text-sm font-bold">' +
              svgIcon('camera', 'h-4 w-4 text-[#FDE68A]') +
              '<span>ภาพกิจกรรมและหลักฐานประกอบการเรียนรู้</span>' +
              '<span id="home-albums-count-badge" class="rounded-md border border-white/30 bg-white/15 px-2 py-0.5 text-[11px] font-bold text-[#FDE68A] tabular-nums">' +
                (activityAlbums.length > 0 ? (activityAlbums.length + ' อัลบั้ม') : 'Google Drive') +
              '</span>' +
            '</h2>' +
            '<div class="flex flex-wrap items-center gap-1.5">' +
              '<button type="button" id="home-randomize-albums-btn" class="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-white/25">' + svgIcon('sparkles', 'h-3.5 w-3.5 text-[#FDE68A]') + '<span>สุ่มหน้าปก</span></button>' +
              '<button type="button" id="home-sync-albums-btn" class="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-white/25">' + svgIcon('refresh-cw', 'h-3.5 w-3.5 text-[#FDE68A]' + (isSyncingAlbums ? ' animate-spin' : '')) + '<span>ซิงค์ Drive</span></button>' +
              '<a id="home-open-drive-btn" href="' + esc(rootDriveUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 rounded-lg bg-white/20 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-white/30"><span>เปิด Google Drive</span>' + svgIcon('external-link', 'h-3.5 w-3.5') + '</a>' +
            '</div>' +
          '</div>' +
          '<div id="activityGalleryGrid" class="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 md:grid-cols-4"></div>' +
        '</section>' +
      '</div>';

      host.querySelectorAll('[data-open-syllabus]').forEach(function (btn) {
        btn.onclick = function () {
          var tab = btn.getAttribute('data-open-syllabus');
          if (tab === 'S22107' || tab === 'S23105') {
            activeSyllabusTab = tab;
            openTopic('syllabus-s22107-s23105', false);
          }
        };
      });
      host.querySelectorAll('[data-open-lesson-subject]').forEach(function (btn) {
        btn.onclick = function () {
          var sub = btn.getAttribute('data-open-lesson-subject');
          if (sub === 'S22107' || sub === 'S23105') {
            activeLessonSubject = sub;
            activeLessonUnitNumber = 1;
            openTopic('d1-lesson-plan', false);
          }
        };
      });
      host.querySelectorAll('[data-home-sch-filter]').forEach(function (btn) {
        btn.onclick = function () {
          homeSchFilter = btn.getAttribute('data-home-sch-filter') || 'all';
          renderHomeView(host);
        };
      });
      var syncSvg = host.querySelector('#home-sync-albums-btn svg');
      if (syncSvg) syncSvg.id = 'home-sync-albums-icon';
      var randBtn = host.querySelector('#home-randomize-albums-btn');
      if (randBtn) randBtn.onclick = randomizeActivityCovers;
      var syncBtn = host.querySelector('#home-sync-albums-btn');
      if (syncBtn) syncBtn.onclick = function () { fetchActivityAlbumsFromCloud(true); };

      if (!albumRegistryListenerBound) {
        albumRegistryListenerBound = true;
        window.addEventListener('km-drive-registry-updated', function (e) {
          if (!document.getElementById('activityGalleryGrid')) return;
          var photoFolds = e && e.detail && e.detail.photoFolders;
          if (!Array.isArray(photoFolds)) return;
          var fid = (state.sync && state.sync.driveFolderId) || ACTIVITY_ROOT_FOLDER_ID;
          var mapped = mapConfig2ActivityFolder(photoFolds, fid, activityAlbums);
          if (mapped.folderUrl) activityConfig2FolderUrl = mapped.folderUrl;
          if (mapped.hasSubfolderAlbums && mapped.albums.length > 0) {
            activityAlbums = mapped.albums;
            activityAlbumsLoaded = true;
            saveCachedActivityAlbums(activityAlbums);
            renderActivityAlbumsGrid();
          }
        });
      }
      renderActivityAlbumsGrid();
      fetchActivityAlbumsFromCloud(false);
    }

    function renderGaugeSvg(percent) {
      var clamped = Math.max(0, Math.min(100, percent));
      var r = 54, cx = 70, cy = 66;
      var halfC = Math.PI * r;
      var offset = halfC * (1 - clamped / 100);
      return '<svg viewBox="0 0 140 82" class="mx-auto h-24 w-40 shrink-0" role="img" aria-label="ความก้าวหน้าหลักฐานภาพรวม ' + clamped + '%">' +
        '<path d="M ' + (cx - r) + ' ' + cy + ' A ' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + '" fill="none" stroke="#E7D8EF" stroke-width="12" stroke-linecap="round" />' +
        '<path d="M ' + (cx - r) + ' ' + cy + ' A ' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + '" fill="none" stroke="#742B90" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + halfC.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '" />' +
        '<text x="' + cx + '" y="' + (cy - 18) + '" text-anchor="middle" fill="#6B7280" font-size="9.5" font-weight="600">ความก้าวหน้า</text>' +
        '<text x="' + cx + '" y="' + (cy + 3) + '" text-anchor="middle" fill="#2A0F35" font-size="22" font-weight="700" class="tabular-nums">' + clamped + '%</text>' +
      '</svg>';
    }

    function polarToCartesian(cx, cy, radius, angleDeg) {
      var rad = (angleDeg * Math.PI) / 180;
      return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
    }

    function describeArc(cx, cy, radius, startAngle, endAngle) {
      var s = polarToCartesian(cx, cy, radius, startAngle);
      var e = polarToCartesian(cx, cy, radius, endAngle);
      var large = (endAngle - startAngle) <= 180 ? '0' : '1';
      return 'M ' + s.x.toFixed(2) + ' ' + s.y.toFixed(2) + ' A ' + radius + ' ' + radius + ' 0 ' + large + ' 1 ' + e.x.toFixed(2) + ' ' + e.y.toFixed(2);
    }

    function renderPdcaCycleDiagram(activePhase) {
      var cx = 120, cy = 120, ringR = 90;
      var rings = PDCA_STAGES.map(function (st, idx) {
        var sa = -88 + idx * 72;
        var ea = sa + 68;
        var lp = polarToCartesian(cx, cy, ringR, (sa + ea) / 2);
        var hl = activePhase === 'all' || activePhase === st.code;
        return '<g role="button" tabindex="0" data-pdca-stage="' + esc(st.code) + '" aria-label="กรองขั้นตอน ' + esc(st.code) + ' ' + esc(st.nameEn) + '" class="cursor-pointer transition-opacity focus:outline-none" opacity="' + (hl ? '1' : '0.3') + '">' +
          '<path d="' + describeArc(cx, cy, ringR, sa, ea) + '" fill="none" stroke="' + esc(st.accentHex) + '" stroke-width="24" stroke-linecap="butt" />' +
          '<text x="' + lp.x.toFixed(2) + '" y="' + lp.y.toFixed(2) + '" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-size="12" font-weight="700">' + esc(st.code) + '</text>' +
        '</g>';
      }).join('');

      var rows = PDCA_STAGES.map(function (st) {
        var isAct = activePhase === st.code;
        return '<button type="button" data-pdca-stage="' + esc(st.code) + '" aria-pressed="' + isAct + '" class="flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors ' +
          (isAct ? 'border-[#742B90] bg-[#F6EFF9] ring-1 ring-[#742B90]/30' : 'border-[#E7D8EF] bg-white hover:border-[#B98CCA] hover:bg-[#FAF6FB]') + '">' +
          '<span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white" style="background-color: ' + esc(st.accentHex) + '">' + esc(st.code) + '</span>' +
          '<span class="min-w-0 flex-1"><span class="flex flex-wrap items-baseline justify-between gap-x-2">' +
            '<span class="text-xs font-bold text-[#2A0F35]">' + esc(st.nameEn) + ' · ' + esc(st.titleTh) + '</span>' +
            '<span class="text-[11px] text-zinc-600">' + esc(st.subtitleTh) + '</span>' +
          '</span></span>' +
        '</button>';
      }).join('');

      return '<div class="grid items-center gap-4 border-b border-[#E7D8EF] bg-[#FAF6FB]/60 p-4 md:grid-cols-12">' +
        '<div class="flex justify-center md:col-span-5">' +
          '<svg viewBox="0 0 240 240" class="h-48 w-48 shrink-0" role="img" aria-label="วงจร PDCA+E ระบบแฟ้มงานครู 12 หมวด">' +
            '<circle cx="120" cy="120" r="105" fill="#FFFFFF" stroke="#E7D8EF" stroke-width="1.5" />' +
            rings +
            '<circle cx="120" cy="120" r="64" fill="#5B2072" />' +
            '<text x="120" y="102" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="700">ระบบแฟ้มงานครู</text>' +
            '<text x="120" y="122" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="700">12 หมวด</text>' +
            '<text x="120" y="139" text-anchor="middle" fill="#E9D5FF" font-size="9" font-weight="600">Integrated Model</text>' +
            '<text x="120" y="153" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="700">(PDCA+E)</text>' +
          '</svg>' +
        '</div>' +
        '<div class="space-y-1.5 md:col-span-7">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 pb-0.5">' +
            '<span class="text-xs font-bold text-[#742B90]">วงจรพัฒนาคุณภาพ PDCA+E</span>' +
            (activePhase !== 'all'
              ? '<button type="button" data-pdca-stage="all" class="whitespace-nowrap rounded-md border border-[#D5B9E1] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#742B90] hover:bg-[#F6EFF9]">ล้างตัวกรอง</button>'
              : '<span class="text-[11px] text-zinc-500">คลิกขั้นตอนเพื่อดูหมวดงานที่เกี่ยวข้อง</span>') +
          '</div>' +
          '<div class="space-y-1.5">' + rows + '</div>' +
        '</div>' +
      '</div>';
    }

    function renderDashboardView(host) {
      var summary = computeDashboardSummary();
      var visibleMods = activeDashboardPhase === 'all' ? summary.modules : summary.modules.filter(function (m) { return m.pdca.indexOf(activeDashboardPhase) >= 0; });
      var p = state.profile || {};
      var driveUrl = getDriveFolderUrl((state.sync && state.sync.driveFolderId) || ACTIVITY_ROOT_FOLDER_ID);
      var av = safeUrl(p.avatarUrl);
      var posLine = p.academicStanding ? ('ตำแหน่ง ' + p.position + ' (' + p.academicStanding + ')') : ('ตำแหน่ง ' + p.position);
      var tabs = [{ id: 'all', label: 'ทั้งหมด (' + summary.totalModules + ')' }].concat(PDCA_STAGES.map(function (s) { return { id: s.code, label: s.code + ' · ' + s.nameEn }; }));

      var modulesHtml = visibleMods.map(function (mod) {
        var isComp = mod.status === 'ครบถ้วน';
        var stLabel = isComp ? 'ดำเนินการแล้ว' : mod.status;
        var stCls = isComp ? 'text-emerald-700' : (mod.status === 'กำลังดำเนินการ' ? 'text-amber-700' : 'text-zinc-600');
        return '<button type="button" data-open-topic="' + esc(mod.topicId) + '" class="group flex flex-col justify-between rounded-xl border border-[#D5B9E1] bg-white p-3.5 text-left transition-colors hover:border-[#742B90] hover:bg-[#FAF6FB]">' +
          '<span class="flex w-full items-start justify-between gap-2.5">' +
            '<span class="flex min-w-0 items-start gap-2.5">' +
              '<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F6EFF9] text-[#742B90]">' + svgIcon(mod.icon, 'h-4 w-4') + '</span>' +
              '<span class="min-w-0 block">' +
                '<span class="block text-xs font-bold leading-snug text-[#2A0F35] group-hover:text-[#742B90]"><span class="mr-1 font-mono text-[#742B90] tabular-nums">' + (mod.order < 10 ? '0' + mod.order : mod.order) + '.</span>' + esc(mod.title) + '</span>' +
                '<span class="mt-0.5 block text-[11px] leading-snug text-zinc-600">' + esc(mod.subtitle) + '</span>' +
              '</span>' +
            '</span>' +
            svgIcon('arrow-right', 'mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#742B90]') +
          '</span>' +
          '<span class="mt-2.5 flex w-full items-center justify-between border-t border-[#F1E6F7] pt-2 text-[11px] text-zinc-600">' +
            '<span class="font-medium">' + esc(mod.pdca.join(' · ')) + '</span>' +
            '<span class="flex items-center gap-1.5 tabular-nums"><span class="font-semibold ' + stCls + '">' + esc(stLabel) + '</span><span aria-hidden="true">·</span><span>' + mod.evidenceCount + ' รายการ</span></span>' +
          '</span>' +
        '</button>';
      }).join('');

      var systemicSteps = [
        { step: '01', title: 'ผู้เรียนมีคุณภาพ', desc: 'พัฒนาสมรรถนะ 5 ด้าน และคุณลักษณะอันพึงประสงค์ 9 ประการ', icon: 'users' },
        { step: '02', title: 'ครูพัฒนาวิชาชีพ', desc: 'PLC กลุ่มสาระฯ · วิจัย CAR · นิเทศการสอน 29/30', icon: 'award' },
        { step: '03', title: 'สถานศึกษายกระดับคุณภาพ', desc: p.schoolName + ' · มาตรฐานสากลและเศรษฐกิจพอเพียง', icon: 'book-open' },
        { step: '04', title: 'เกิดหลักฐานเชิงประจักษ์ (Evidence)', desc: 'คลังเอกสาร PDF และ Google Drive พร้อมการประเมิน ว9/2564', icon: 'shield-check' }
      ];

      host.innerHTML = '<div class="space-y-5">' +
        '<section class="overflow-hidden rounded-2xl border-[1.5px] border-[#B98CCA] bg-white shadow-[0_4px_20px_-2px_rgba(116,43,144,0.08)]">' +
          '<div class="bg-gradient-to-r from-[#531D69] via-[#742B90] to-[#9A5DAE] px-5 py-4 text-white">' +
            '<div class="flex flex-col justify-between gap-3 md:flex-row md:items-center">' +
              '<div class="flex items-center gap-3">' +
                schoolLogoHtml('h-11 w-11 shrink-0 rounded-full bg-white p-0.5 shadow-sm') +
                '<div>' +
                  '<div class="text-xs font-medium text-purple-100">' + esc(p.schoolName) + ' · ' + esc(p.affiliation) + '</div>' +
                  '<h1 class="font-display text-lg font-bold tracking-tight text-white sm:text-2xl">ระบบแฟ้มงานครูและ Dashboard ผลงานรายบุคคล</h1>' +
                  '<p class="text-xs text-[#FDE68A]">Integrated Teacher Portfolio : เชื่อมโยงงาน 12 หมวด สู่การพัฒนาคุณภาพผู้เรียนอย่างเป็นระบบ</p>' +
                '</div>' +
              '</div>' +
              '<div class="flex flex-wrap items-center gap-2 shrink-0">' +
                '<button type="button" data-nav="profile-personal" class="whitespace-nowrap rounded-lg border border-white/25 bg-white/15 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/25">ประวัติครูผู้สอน</button>' +
                '<a href="' + esc(driveUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#FBBF24] px-3.5 py-2 text-xs font-bold text-[#2A0F35] transition hover:bg-[#F59E0B]">' + svgIcon('folder-open', 'h-3.5 w-3.5') + '<span>Google Drive</span></a>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-col justify-between gap-4 border-t border-[#E7D8EF] bg-[#FAF6FB] px-5 py-3.5 sm:flex-row sm:items-center">' +
            '<div class="flex items-center gap-3.5">' +
              (av ? '<img src="' + esc(av) + '" alt="' + esc(p.fullName) + '" referrerpolicy="no-referrer" class="h-14 w-14 shrink-0 rounded-xl border border-[#B98CCA] object-cover object-top bg-white" />' : '<div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#B98CCA] bg-white text-[#742B90]">' + svgIcon('user', 'h-6 w-6') + '</div>') +
              '<div>' +
                '<div class="font-display text-base font-bold text-[#2A0F35]">' + esc(p.fullName) + '</div>' +
                '<div class="text-xs font-medium text-zinc-700">' + esc(posLine) + ' · ' + esc(p.subjectGroup) + '</div>' +
                '<div class="mt-0.5 text-[11px] text-zinc-500">ภาคเรียนที่ 2 ปีการศึกษา 2569 · เกณฑ์การประเมิน ว9/2564 (PA)</div>' +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-4 text-xs tabular-nums">' +
              '<div class="border-l border-[#D5B9E1] pl-3"><div class="text-[11px] text-zinc-500">หมวดงานในระบบ</div><div class="font-bold text-[#742B90]">' + summary.totalModules + ' หมวดงาน</div></div>' +
              '<div class="border-l border-[#D5B9E1] pl-3"><div class="text-[11px] text-zinc-500">ความก้าวหน้าหลักฐาน</div><div class="font-bold text-[#742B90]">' + summary.completedEvidence + '/' + summary.totalEvidence + ' รายการ (' + summary.overallProgressPercent + '%)</div></div>' +
              '<div class="border-l border-[#D5B9E1] pl-3"><div class="text-[11px] text-zinc-500">ผลตรวจแผนฯ 2 วิชา</div><div class="font-bold text-emerald-700">29 / 30 (ดีมาก)</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<div class="grid gap-5 lg:grid-cols-12">' +
          '<section class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white lg:col-span-8">' +
            '<div class="flex flex-col justify-between gap-3 bg-gradient-to-r from-[#742B90] to-[#9A5DAE] px-4 py-3 text-white sm:flex-row sm:items-center">' +
              '<div class="flex items-center gap-2">' + svgIcon('layers', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<h2 class="font-display text-sm font-bold">ภาพรวมระบบ (Integrated Model) : 12 หมวดงานสู่ผลลัพธ์ผู้เรียน</h2></div>' +
              '<span class="text-xs font-medium text-purple-100 tabular-nums">แสดง ' + visibleMods.length + ' / ' + summary.totalModules + ' หมวด</span>' +
            '</div>' +
            renderPdcaCycleDiagram(activeDashboardPhase) +
            '<div class="p-4">' +
              '<div class="mb-3 flex flex-wrap items-center justify-between gap-2">' +
                '<span class="text-xs font-bold text-[#2A0F35]">แฟ้มงานครูทั้ง 12 หมวด (คลิกเพื่อเปิดรายละเอียดและหลักฐาน)</span>' +
                '<div class="flex flex-wrap items-center gap-1 rounded-lg bg-[#F6EFF9] p-1">' +
                  tabs.map(function (tab) {
                    var isAct = activeDashboardPhase === tab.id;
                    return '<button type="button" data-pdca-filter="' + esc(tab.id) + '" aria-pressed="' + isAct + '" class="whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ' +
                      (isAct ? 'bg-[#742B90] text-white shadow-xs' : 'text-zinc-700 hover:bg-white hover:text-[#742B90]') + '">' + esc(tab.label) + '</button>';
                  }).join('') +
                '</div>' +
              '</div>' +
              '<div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">' + modulesHtml + '</div>' +
            '</div>' +
          '</section>' +

          '<aside class="space-y-4 lg:col-span-4">' +
            '<section class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white">' +
              '<div class="flex items-center gap-2 bg-gradient-to-r from-[#742B90] to-[#9A5DAE] px-4 py-2.5 text-white">' + svgIcon('layout-dashboard', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<h2 class="font-display text-sm font-bold">Dashboard สรุปผลการดำเนินงาน</h2></div>' +
              '<div class="grid items-center gap-3 p-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">' +
                '<div>' + renderGaugeSvg(summary.overallProgressPercent) + '<div class="mt-1 text-center text-[11px] text-zinc-500 tabular-nums">หลักฐานครบถ้วน ' + summary.completedEvidence + '/' + summary.totalEvidence + ' รายการ</div></div>' +
                '<div class="divide-y divide-[#F1E6F7] text-xs tabular-nums">' +
                  '<div class="flex items-center justify-between py-1.5"><span class="font-medium text-emerald-700">ดำเนินการแล้ว</span><span class="font-bold text-[#2A0F35]">' + summary.completedModules + ' หมวด</span></div>' +
                  '<div class="flex items-center justify-between py-1.5"><span class="font-medium text-amber-700">กำลังดำเนินการ</span><span class="font-bold text-[#2A0F35]">' + summary.inProgressModules + ' หมวด</span></div>' +
                  '<div class="flex items-center justify-between py-1.5"><span class="font-medium text-zinc-600">รอตรวจสอบ</span><span class="font-bold text-[#2A0F35]">' + summary.pendingModules + ' หมวด</span></div>' +
                  '<div class="flex items-center justify-between pt-2 font-bold text-[#742B90]"><span>รวมทั้งหมด</span><span>' + summary.totalModules + ' หมวด</span></div>' +
                '</div>' +
              '</div>' +
            '</section>' +

            '<section class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white">' +
              '<div class="flex items-center gap-2 bg-gradient-to-r from-[#742B90] to-[#9A5DAE] px-4 py-2.5 text-white">' + svgIcon('award', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<h2 class="font-display text-sm font-bold">ตัวชี้วัดตาม PA (3 ด้าน)</h2></div>' +
              '<div class="space-y-2.5 p-3.5">' +
                summary.paDimensions.map(function (dim) {
                  return '<button type="button" data-open-topic="' + esc(dim.firstTopicId) + '" class="block w-full rounded-xl border border-[#E7D8EF] bg-[#FAF6FB]/50 p-3 text-left transition-colors hover:border-[#742B90] hover:bg-[#F6EFF9]">' +
                    '<span class="flex items-center justify-between gap-2"><span class="text-xs font-bold text-[#2A0F35]">' + esc(dim.label) + '</span><span class="font-mono text-xs font-bold text-[#742B90] tabular-nums">' + dim.percent + '%</span></span>' +
                    '<span class="mt-1.5 block h-2 w-full overflow-hidden rounded-full bg-[#E7D8EF]"><span class="block h-full rounded-full" style="width: ' + dim.percent + '%; background-color: ' + esc(dim.barColorHex) + '"></span></span>' +
                    '<span class="mt-1.5 flex items-baseline justify-between gap-2 text-[11px] leading-snug text-zinc-600 tabular-nums"><span>' + esc(dim.subtitle) + '</span><span class="shrink-0 font-medium">' + dim.completedEvidence + '/' + dim.totalEvidence + '</span></span>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</section>' +

            '<section class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white">' +
              '<div class="flex items-center gap-2 bg-gradient-to-r from-[#742B90] to-[#9A5DAE] px-4 py-2.5 text-white">' + svgIcon('student-works', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<h2 class="font-display text-sm font-bold">ผลลัพธ์ผู้เรียนและงานสอน (Outcome)</h2></div>' +
              '<div class="grid grid-cols-1 gap-2.5 p-3.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">' +
                summary.outcomes.map(function (o) {
                  return '<button type="button" data-open-topic="' + esc(o.targetTopicId) + '" class="rounded-xl border border-[#E7D8EF] bg-[#FAF6FB]/60 p-3 text-left transition-colors hover:border-[#742B90] hover:bg-[#F6EFF9]">' +
                    '<span class="block text-[11px] font-semibold text-zinc-600">' + esc(o.label) + '</span>' +
                    '<span class="mt-1 block font-display text-lg font-bold text-[#742B90] tabular-nums">' + esc(o.value) + '</span>' +
                    '<span class="mt-0.5 block text-[11px] leading-snug text-zinc-600">' + esc(o.caption) + '</span>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</section>' +

            '<section class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white">' +
              '<div class="flex items-center gap-2 bg-gradient-to-r from-[#742B90] to-[#9A5DAE] px-4 py-2.5 text-white">' + svgIcon('file-text', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<h2 class="font-display text-sm font-bold">รายงานและเอกสารสำคัญ</h2></div>' +
              '<div class="grid grid-cols-2 gap-2 p-3.5 sm:grid-cols-3">' +
                summary.reportShortcuts.map(function (rep) {
                  if (rep.kind === 'pdf' && rep.pdfUrl) {
                    return '<a href="' + esc(safeUrl(rep.pdfUrl)) + '" target="_blank" rel="noopener noreferrer" class="flex flex-col items-center justify-center rounded-xl border border-[#D5B9E1] bg-white p-2.5 text-center transition-colors hover:border-[#742B90] hover:bg-[#F6EFF9]">' +
                      '<span class="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-600">' + svgIcon('file-text', 'h-4 w-4') + '</span>' +
                      '<span class="mt-1.5 text-xs font-bold text-[#2A0F35]">' + esc(rep.shortLabel) + '</span>' +
                      '<span class="mt-0.5 text-[10px] leading-tight text-zinc-500">' + esc(rep.subLabel) + '</span>' +
                    '</a>';
                  }
                  return '<button type="button" data-open-topic="' + esc(rep.topicId) + '" class="flex flex-col items-center justify-center rounded-xl border border-[#D5B9E1] bg-white p-2.5 text-center transition-colors hover:border-[#742B90] hover:bg-[#F6EFF9]">' +
                    '<span class="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F6EFF9] text-[#742B90]">' + svgIcon('file-check-2', 'h-4 w-4') + '</span>' +
                    '<span class="mt-1.5 text-xs font-bold text-[#2A0F35]">' + esc(rep.shortLabel) + '</span>' +
                    '<span class="mt-0.5 text-[10px] leading-tight text-zinc-500">' + esc(rep.subLabel) + '</span>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</section>' +
          '</aside>' +
        '</div>' +

        '<section class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-[#FAF6FB]">' +
          '<div class="flex items-center gap-2 bg-gradient-to-r from-[#742B90] to-[#9A5DAE] px-4 py-2.5 text-white">' + svgIcon('sparkles', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<h2 class="font-display text-sm font-bold">ผลที่เกิดขึ้นอย่างเป็นระบบ</h2></div>' +
          '<div class="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2 lg:grid-cols-4">' +
            systemicSteps.map(function (st) {
              return '<div class="flex items-start gap-3 rounded-xl border border-[#D5B9E1] bg-white p-3.5">' +
                '<span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F6EFF9] text-[#742B90]">' + svgIcon(st.icon, 'h-4 w-4') + '</span>' +
                '<div class="min-w-0"><div class="text-xs font-bold text-[#2A0F35]"><span class="mr-1 font-mono text-[#742B90] tabular-nums">' + st.step + '.</span>' + esc(st.title) + '</div><p class="mt-0.5 text-[11px] leading-relaxed text-zinc-600">' + esc(st.desc) + '</p></div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</section>' +
      '</div>';

      host.querySelectorAll('[data-pdca-filter]').forEach(function (btn) {
        btn.onclick = function () {
          activeDashboardPhase = btn.getAttribute('data-pdca-filter') || 'all';
          renderDashboardView(host);
        };
      });
      host.querySelectorAll('[data-pdca-stage]').forEach(function (el) {
        el.onclick = function () {
          var next = el.getAttribute('data-pdca-stage') || 'all';
          activeDashboardPhase = next === 'all' ? 'all' : (activeDashboardPhase === next ? 'all' : next);
          renderDashboardView(host);
        };
      });
    }

    function flattenEvidenceRows() {
      var rows = [];
      (state.topics || []).forEach(function (t) {
        (t.evidenceRows || []).forEach(function (ev) { rows.push({ topic: t, ev: ev }); });
      });
      return rows;
    }

    function renderD2EvidenceTableHtml() {
      var allRows = flattenEvidenceRows();
      var q = d2EvSearch.trim().toLowerCase();
      var filtered = allRows.filter(function (r) {
        var mt = d2EvType === 'all' || r.ev.fileType === d2EvType;
        var mq = !q || String(r.ev.title || '').toLowerCase().indexOf(q) >= 0 || String(r.topic.menuTitle || '').toLowerCase().indexOf(q) >= 0 || String(r.ev.note || '').toLowerCase().indexOf(q) >= 0;
        return mt && mq;
      });
      var summary = '<span id="d2-ev-count-label" class="text-xs font-semibold text-zinc-600 tabular-nums">แสดง ' + filtered.length + ' / ' + allRows.length + ' รายการ</span>';
      if (filtered.length === 0) {
        return summary + '<div class="mt-3 rounded-xl border border-[#E7D8EF] bg-[#FAF6FB] py-10 text-center text-sm text-zinc-500">ไม่พบหลักฐานที่ตรงกับคำค้นหา</div>';
      }
      var rowsHtml = filtered.map(function (r, idx) {
        var href = safeUrl(r.ev.linkUrl);
        return '<tr class="hover:bg-[#FAF6FB]">' +
          '<td class="px-3.5 py-2.5 font-mono text-zinc-500 tabular-nums">' + (idx + 1) + '</td>' +
          '<td class="px-3.5 py-2.5"><div class="font-bold text-zinc-900">' + esc(r.ev.title) + '</div>' + (r.ev.note ? '<div class="text-[11px] text-zinc-500">' + esc(r.ev.note) + '</div>' : '') + '</td>' +
          '<td class="px-3.5 py-2.5"><button type="button" data-open-topic="' + esc(r.topic.id) + '" class="cursor-pointer text-left font-semibold text-[#742B90] hover:underline">' + esc(r.topic.menuTitle) + '</button></td>' +
          '<td class="px-3.5 py-2.5 whitespace-nowrap">' + esc(r.ev.fileType) + '</td>' +
          '<td class="px-3.5 py-2.5 font-mono whitespace-nowrap tabular-nums">' + esc(r.ev.recordedDate) + '</td>' +
          '<td class="px-3.5 py-2.5 text-right whitespace-nowrap">' +
            (href ? '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-semibold text-[#742B90] hover:underline"><span>เปิด</span>' + svgIcon('external-link', 'h-3 w-3') + '</a>' : '—') +
          '</td>' +
        '</tr>';
      }).join('');
      return '<div class="mb-2 flex items-center justify-end">' + summary + '</div>' +
        '<div class="overflow-x-auto rounded-xl border border-[#E7D8EF]"><table class="w-full min-w-[680px] text-left text-xs">' +
          '<caption class="sr-only">รายการหลักฐานและเอกสารอ้างอิง</caption>' +
          '<thead><tr class="bg-[#742B90] text-white"><th scope="col" class="px-3.5 py-2.5">ที่</th><th scope="col" class="px-3.5 py-2.5">รายการหลักฐาน</th><th scope="col" class="px-3.5 py-2.5">หมวดแฟ้มงาน</th><th scope="col" class="px-3.5 py-2.5">ประเภท</th><th scope="col" class="px-3.5 py-2.5">วันที่</th><th scope="col" class="px-3.5 py-2.5 text-right">เชื่อมโยง</th></tr></thead>' +
          '<tbody class="divide-y divide-[#E7D8EF] bg-white">' + rowsHtml + '</tbody>' +
        '</table></div>';
    }

    function renderDashboard2View(host) {
      var metrics = computeDashboard2Metrics();
      var p = state.profile || {};
      var allTopics = state.topics || [];
      var standingLabel = String(p.academicStanding || '').trim();
      var teacherCtxLabel = standingLabel ? ('บริบทและข้อมูลครู (' + standingLabel + ')') : 'บริบทและข้อมูลครูผู้สอน';
      var paImpactLabel = standingLabel ? ('เชื่อมโยงเกณฑ์ PA ว9/2564 (' + standingLabel + ')') : 'เชื่อมโยงเกณฑ์ PA ว9/2564';

      var bannerHtml = '<section class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-gradient-to-r from-[#FDFBFE] via-[#FAF5FC] to-[#F3E9FA] px-4 py-3.5 shadow-xs space-y-3">' +
        '<div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">' +
          '<div class="flex items-center gap-3">' +
            schoolLogoHtml('h-11 w-11 rounded-xl p-1 ring-1 ring-[#D5B9E1]') +
            '<div class="min-w-0"><div class="font-display text-sm font-bold text-[#2A0F35] sm:text-base">' + esc(p.schoolName) + '</div><div class="truncate text-[11px] font-medium text-[#742B90]">' + esc(p.affiliation) + '</div></div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-start gap-1.5 lg:justify-end shrink-0">' +
            '<button type="button" data-d2-subview="overview" class="cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition ' + (d2SubView === 'overview' ? 'bg-[#742B90] text-white shadow-xs' : 'border border-[#D5B9E1] bg-white text-[#2A0F35] hover:bg-[#F4ECF7]') + '">ภาพรวม (Integrated Flow)</button>' +
            '<button type="button" data-d2-subview="portfolio" class="cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition ' + (d2SubView === 'portfolio' ? 'bg-[#742B90] text-white shadow-xs' : 'border border-[#D5B9E1] bg-white text-[#2A0F35] hover:bg-[#F4ECF7]') + '">แฟ้มงานทั้งหมด (' + metrics.totalMenus + ')</button>' +
            '<button type="button" data-d2-subview="evidence" class="cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition ' + (d2SubView === 'evidence' ? 'bg-[#742B90] text-white shadow-xs' : 'border border-[#D5B9E1] bg-white text-[#2A0F35] hover:bg-[#F4ECF7]') + '">คลังหลักฐาน (' + metrics.totalEvidenceRows + ')</button>' +
          '</div>' +
        '</div>' +
        '<div class="border-t border-[#E7D8EF] pt-3 text-center">' +
          '<div class="inline-block rounded-2xl bg-gradient-to-r from-[#5B2072] via-[#742B90] to-[#9333EA] px-5 py-1.5 text-white shadow-sm sm:px-7"><h1 class="font-display text-sm font-bold tracking-tight sm:text-lg">แผนผังระบบแฟ้มงานครูและ Dashboard ผลงานรายบุคคล</h1></div>' +
          '<div class="mt-2"><span class="inline-block rounded-md border border-[#D5B9E1] bg-white/95 px-3.5 py-0.5 text-[11px] font-semibold text-[#431853]">Integrated Teacher Portfolio System · ส22107 เศรษฐศาสตร์ 2 · ส23105 ศาสนาฯ 6 · ภาคเรียนที่ 2/2569</span></div>' +
        '</div>' +
      '</section>';

      var bodyHtml = '';
      if (d2SubView === 'portfolio') {
        var fTopics = allTopics.filter(function (t) { return d2PortfolioStatus === 'all' || t.status === d2PortfolioStatus; });
        var stList = ['all', 'ครบถ้วน', 'กำลังดำเนินการ', 'รอตรวจสอบ'];
        bodyHtml = '<div class="space-y-4 rounded-2xl border border-[#D5B9E1] bg-white p-4 shadow-xs sm:p-6">' +
          '<div class="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7D8EF] pb-4">' +
            '<div><div class="text-xs font-bold text-[#742B90]">E-PORTFOLIO · ระบบแฟ้มงานครู</div><h2 class="mt-0.5 text-xl font-bold text-[#2A0F35]">หัวข้องานทั้งหมด (' + fTopics.length + ' รายการ)</h2></div>' +
            '<div class="flex flex-wrap items-center gap-1.5">' +
              stList.map(function (st) {
                var act = d2PortfolioStatus === st;
                return '<button type="button" data-d2-portfolio-status="' + esc(st) + '" class="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold ' + (act ? 'bg-[#742B90] text-white' : 'border border-[#D5B9E1] bg-[#FAF6FB] text-[#2A0F35] hover:bg-[#F4ECF7]') + '">' + esc(st === 'all' ? 'ทั้งหมด' : st) + '</button>';
              }).join('') +
              '<button type="button" data-d2-subview="overview" class="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#D5B9E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#742B90] hover:bg-[#FAF6FB]">' + svgIcon('arrow-left', 'h-3.5 w-3.5') + '<span>กลับภาพรวม</span></button>' +
            '</div>' +
          '</div>' +
          (fTopics.length === 0
            ? '<div class="py-12 text-center text-sm text-zinc-500">ไม่พบหมวดงานในสถานะที่เลือก</div>'
            : '<div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">' + fTopics.map(function (t) {
                var sb = t.status === 'ครบถ้วน' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : (t.status === 'กำลังดำเนินการ' ? 'border-amber-200 bg-amber-50 text-amber-700' : 'border-zinc-200 bg-zinc-100 text-zinc-700');
                return '<button type="button" data-open-topic="' + esc(t.id) + '" class="flex cursor-pointer flex-col justify-between rounded-xl border border-[#D5B9E1] bg-[#FAF6FB]/60 p-4 text-left transition hover:border-[#742B90] hover:bg-white hover:shadow-xs">' +
                  '<span class="block w-full"><span class="flex items-center justify-between gap-2"><span class="text-xl leading-none" aria-hidden="true">' + esc(getTopicEmoji(t.id, t.menuTitle) || '📄') + '</span><span class="rounded-md border px-2 py-0.5 text-[11px] font-bold ' + sb + '">' + esc(t.status) + '</span></span>' +
                  '<span class="mt-2.5 block text-sm font-bold text-[#2A0F35]">' + esc(t.menuTitle) + '</span><span class="mt-1 block line-clamp-2 text-xs text-zinc-600">' + esc(t.description) + '</span></span>' +
                  '<span class="mt-3 flex w-full items-center justify-between border-t border-[#E7D8EF] pt-2.5 text-[11px] font-semibold text-[#742B90]"><span class="truncate tabular-nums">' + (t.evidenceRows || []).length + ' หลักฐาน · ' + esc(t.indicatorCode) + '</span><span class="shrink-0">เปิดดู →</span></span>' +
                '</button>';
              }).join('') + '</div>') +
        '</div>';
      } else if (d2SubView === 'evidence') {
        var allR = flattenEvidenceRows();
        var fTypes = ['all'];
        allR.forEach(function (r) { if (r.ev.fileType && fTypes.indexOf(r.ev.fileType) < 0) fTypes.push(r.ev.fileType); });
        bodyHtml = '<div class="space-y-4 rounded-2xl border border-[#D5B9E1] bg-white p-4 shadow-xs sm:p-6">' +
          '<div class="flex flex-col justify-between gap-3 border-b border-[#E7D8EF] pb-4 sm:flex-row sm:items-end">' +
            '<div><div class="text-xs font-bold text-[#742B90]">EVIDENCE BANK · หลักฐานเชิงประจักษ์</div><h2 class="mt-0.5 text-xl font-bold text-[#2A0F35]">คลังหลักฐานและเอกสารอ้างอิง (' + allR.length + ' รายการ)</h2></div>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<input id="d2-ev-search-input" type="search" aria-label="ค้นหาชื่อเอกสาร หรือหมวดแฟ้มงาน" value="' + esc(d2EvSearch) + '" placeholder="ค้นหาชื่อเอกสาร หรือหมวด..." class="rounded-lg border border-[#D5B9E1] bg-[#FAF6FB] px-3 py-1.5 text-xs text-zinc-900 focus:border-[#742B90] focus:outline-none" />' +
              '<select id="d2-ev-type-select" aria-label="กรองตามประเภทไฟล์" class="rounded-lg border border-[#D5B9E1] bg-white px-2.5 py-1.5 text-xs text-zinc-900 focus:border-[#742B90] focus:outline-none">' +
                fTypes.map(function (ft) { return '<option value="' + esc(ft) + '" ' + (d2EvType === ft ? 'selected' : '') + '>' + esc(ft === 'all' ? 'ทุกประเภทไฟล์' : ft) + '</option>'; }).join('') +
              '</select>' +
              '<button type="button" data-d2-subview="overview" class="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#D5B9E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#742B90] hover:bg-[#FAF6FB]">' + svgIcon('arrow-left', 'h-3.5 w-3.5') + '<span>กลับภาพรวม</span></button>' +
            '</div>' +
          '</div>' +
          '<div id="d2-ev-results-host">' + renderD2EvidenceTableHtml() + '</div>' +
        '</div>';
      } else {
        var matchedStep = INTEGRATED_FLOW_STEPS.find(function (s) { return s.num === d2FlowStep; });
        var hlIds = matchedStep ? matchedStep.topics : null;
        var pdfDocs = state.pdfDocuments || (CURR && CURR.pdfDocuments) || [];
        var totalPdfPages = pdfDocs.reduce(function (s, d) { return s + (Number(d.pageCount) || 0); }, 0);
        var ringCirc = 2 * Math.PI * 36;
        var ringDash = (metrics.completionPercent / 100) * ringCirc;

        var inputItems = [
          { label: 'โครงการสอน ส22107 · ส23105', topicId: 'syllabus-s22107-s23105' },
          { label: 'โครงสร้างหลักสูตรแกนกลางฯ 2551', topicId: 'd4-curriculum' },
          { label: teacherCtxLabel, nav: 'profile-personal' },
          { label: 'ข้อตกลง PA ว9/2564', topicId: 'd3-pa' },
          { label: 'สื่อ ใบงาน และบทบาทสมมติ', topicId: 'd1-media' }
        ];
        var evSummary = [
          { label: 'แผนฯ ส22107 (8) & ส23105 (10)', topicId: 'd1-lesson-plan' },
          { label: 'สื่อ / ใบงาน 1.1–5.4 & Jigsaw', topicId: 'd1-media' },
          { label: 'ภาระงาน 7 ชิ้น (ส22107/ส23105)', topicId: 'd2-student-works' },
          { label: 'วิจัยในชั้นเรียน (CAR)', topicId: 'd1-research' },
          { label: 'กิจกรรม & สมรรถนะ 5 ข้อ', topicId: 'd2-competency' },
          { label: 'คลังเอกสารต้นฉบับ (4 PDF)', topicId: 'd3-tsar' },
          { label: 'ผลตรวจแผนฯ 29/30 (22 ต.ค. 69)', topicId: 'd1-supervision' }
        ];
        var impDocs = [
          { id: 'syllabus-s22107-s23105', code: 'PDF', label: 'โครงการสอน 2 วิชา', sub: 'ส22107 · ส23105' },
          { id: 'd1-lesson-plan', code: '18 แผน', label: 'แผนฯ 2 รายวิชา', sub: 'ส22107 · ส23105' },
          { id: 'd1-supervision', code: '29/30', label: 'ผลตรวจแผนฯ', sub: 'ระดับดีมาก' },
          { id: 'd3-tsar', code: '4 PDF', label: 'คลังเอกสารต้นฉบับ', sub: 'รวม 163 หน้า' }
        ];

        bodyHtml = '<div class="space-y-3">' +
          '<section class="rounded-2xl border border-[#D5B9E1] bg-white p-3.5 shadow-xs">' +
            '<div class="mb-3 flex flex-wrap items-center justify-between gap-2">' +
              '<h2 class="m-0 inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-[#5B2072] to-[#814297] px-3.5 py-1 text-xs font-bold text-white">' + svgIcon('layers', 'h-3.5 w-3.5 text-[#FDE68A]') + '<span>กระบวนการพัฒนางานแบบบูรณาการ (Integrated Flow)</span></h2>' +
              (d2FlowStep > 0 ? '<button type="button" data-d2-flow="0" class="cursor-pointer rounded-lg border border-[#D5B9E1] bg-[#FAF6FB] px-2.5 py-1 text-[11px] font-semibold text-[#742B90] hover:bg-[#F4ECF7]">แสดงครบทุกหัวข้อ</button>' : '<span class="text-[11px] font-medium text-zinc-500">คลิกขั้นตอนเพื่อกรองหัวข้องานที่เกี่ยวข้อง</span>') +
            '</div>' +
            '<div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">' +
              INTEGRATED_FLOW_STEPS.map(function (st) {
                var act = d2FlowStep === st.num;
                return '<button type="button" data-d2-flow="' + st.num + '" aria-pressed="' + act + '" class="relative flex cursor-pointer flex-col items-center rounded-xl border p-2.5 text-center transition ' + st.cardTone + (act ? ' ring-2 ring-[#742B90] shadow-sm' : ' hover:shadow-xs') + '">' +
                  '<span class="flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold text-white tabular-nums ' + st.badgeTone + '">' + st.num + '</span>' +
                  '<span class="mt-1.5 block text-xs font-bold leading-snug text-zinc-900">' + esc(st.title) + '</span>' +
                  '<span class="mt-0.5 block text-[11px] leading-snug text-zinc-600">' + esc(st.desc) + '</span>' +
                '</button>';
              }).join('') +
            '</div>' +
          '</section>' +

          '<section class="grid gap-3 xl:grid-cols-12">' +
            '<div class="min-w-0 rounded-2xl border border-sky-200 bg-white p-3 shadow-xs xl:col-span-3">' +
              '<h2 class="m-0 flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0369A1] to-[#0284C7] px-3 py-2 text-xs font-bold text-white">' + svgIcon('book-open', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<span>INPUT : ปัจจัยนำเข้า</span></h2>' +
              '<div class="mt-2.5 space-y-1.5">' +
                inputItems.map(function (inIt) {
                  var attr = inIt.topicId ? ('data-open-topic="' + esc(inIt.topicId) + '"') : ('data-nav="' + esc(inIt.nav || 'profile-personal') + '"');
                  return '<button type="button" ' + attr + ' class="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-sky-100 bg-sky-50/50 px-2.5 py-2 text-left text-xs font-medium text-zinc-800 hover:border-sky-300 hover:bg-sky-50"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span class="truncate">' + esc(inIt.label) + '</span></button>';
                }).join('') +
              '</div>' +
            '</div>' +

            '<div class="min-w-0 rounded-2xl border border-[#D5B9E1] bg-white p-3 shadow-xs xl:col-span-6">' +
              '<div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">' +
                '<h2 class="m-0 inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-[#5B2072] to-[#814297] px-3.5 py-1 text-xs font-bold text-white">' + svgIcon('folder-open', 'h-3.5 w-3.5 text-[#FDE68A]') + '<span>แฟ้มงานครู ' + allTopics.length + ' หัวข้อ</span></h2>' +
                '<button type="button" data-d2-subview="portfolio" class="cursor-pointer text-[11px] font-bold text-[#742B90] hover:underline">ดูแบบรายการทั้งหมด →</button>' +
              '</div>' +
              '<div class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">' +
                allTopics.map(function (t, idx) {
                  var pal = CARD_ACCENT_PALETTES[idx % CARD_ACCENT_PALETTES.length];
                  var dim = hlIds && hlIds.indexOf(t.id) < 0;
                  var dot = t.status === 'ครบถ้วน' ? 'bg-emerald-500' : (t.status === 'กำลังดำเนินการ' ? 'bg-amber-500' : 'bg-zinc-400');
                  return '<button type="button" data-open-topic="' + esc(t.id) + '" class="group relative flex cursor-pointer flex-col items-center justify-between rounded-xl border p-2.5 text-center transition ' + pal.border + ' ' + pal.bg + (dim ? ' opacity-35' : ' shadow-2xs') + '">' +
                    '<span class="flex w-full items-center justify-end"><span class="h-2 w-2 rounded-full ' + dot + '"></span></span>' +
                    '<span class="my-1 block text-xl leading-none" aria-hidden="true">' + esc(getTopicEmoji(t.id, t.menuTitle) || '📄') + '</span>' +
                    '<span class="block line-clamp-2 text-[11px] font-bold leading-tight text-[#2A0F35] group-hover:text-[#742B90]">' + esc(t.menuTitle) + '</span>' +
                    '<span class="mt-1 block text-[10px] font-medium text-zinc-600 tabular-nums">' + (t.evidenceRows || []).length + ' หลักฐาน</span>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</div>' +

            '<div class="min-w-0 rounded-2xl border border-indigo-200 bg-white p-3 shadow-xs xl:col-span-3">' +
              '<h2 class="m-0 flex items-center justify-between gap-1 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-3 py-2 text-xs font-bold text-white"><span class="flex items-center gap-1.5 truncate">' + svgIcon('file-text', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<span>EVIDENCE : หลักฐาน</span></span><span class="rounded-md bg-white/20 px-1.5 py-0.5 text-[10px] tabular-nums">' + metrics.totalEvidenceRows + '</span></h2>' +
              '<div class="mt-2.5 space-y-1.5">' +
                evSummary.map(function (evc) {
                  return '<button type="button" data-open-topic="' + esc(evc.topicId) + '" class="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50/45 px-2.5 py-1.5 text-left text-xs font-medium text-zinc-800 hover:border-indigo-300 hover:bg-indigo-50"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span class="flex-1 truncate">' + esc(evc.label) + '</span></button>';
                }).join('') +
                '<button type="button" data-d2-subview="evidence" class="mt-1 flex w-full cursor-pointer items-center justify-center gap-1 rounded-lg bg-[#F4ECF7] px-2.5 py-1.5 text-[11px] font-bold text-[#742B90] hover:bg-[#E7D8EF]">' + svgIcon('search', 'h-3 w-3') + '<span>เปิดคลังหลักฐานทั้งหมด (' + metrics.totalEvidenceRows + ')</span></button>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<section class="rounded-2xl border border-[#D5B9E1] bg-white p-3.5 shadow-xs">' +
            '<div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">' +
              '<h2 class="m-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#742B90]">' + svgIcon('file-text', 'h-4 w-4') + '<span>เอกสารต้นฉบับ PDF ประจำภาคเรียนที่ 2/2569 (' + pdfDocs.length + ' ไฟล์ · ' + totalPdfPages + ' หน้า)</span></h2>' +
              '<button type="button" data-open-topic="d3-tsar" class="cursor-pointer text-[11px] font-bold text-[#742B90] hover:underline">เปิดอ่านทั้งหมด →</button>' +
            '</div>' +
            '<div class="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">' +
              pdfDocs.map(function (pd) {
                return '<a href="' + esc(safeUrl(pd.url)) + '" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-[#E7D8EF] bg-[#FAF6FB]/75 p-3 text-left transition hover:border-[#742B90] hover:bg-white"><div class="flex items-center justify-between text-[11px] font-bold text-[#742B90]"><span>' + esc(pd.subjectCode) + '</span><span class="tabular-nums">' + esc(pd.pageCount) + ' หน้า</span></div><div class="mt-1 line-clamp-2 text-xs font-bold text-[#2A0F35]">' + esc(pd.title) + '</div></a>';
              }).join('') +
            '</div>' +
          '</section>' +

          '<section class="grid gap-3 md:grid-cols-3">' +
            '<div class="min-w-0 rounded-2xl border border-blue-200 bg-white p-3 shadow-xs"><h2 class="m-0 flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] px-3 py-2 text-xs font-bold text-white">' + svgIcon('file-text', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<span>OUTPUT : ผลผลิตจริง</span></h2><ul class="mt-2.5 space-y-1.5 text-xs text-zinc-800">' +
              '<li><button type="button" data-open-topic="d1-lesson-plan" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>แผนฯ ส22107 (8 หน่วย) &amp; ส23105 (10 แผนฯ)</span></button></li>' +
              '<li><button type="button" data-open-topic="d1-media" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>ใบงาน 1.1–5.4 &amp; Co-5STEPs Jigsaw</span></button></li>' +
              '<li><button type="button" data-open-topic="d2-student-works" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>ภาระงาน ส22107 (4) &amp; ส23105 (3)</span></button></li>' +
              '<li><button type="button" data-open-topic="d3-tsar" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>คลังเอกสาร PDF ต้นฉบับ (4 ไฟล์ · 163 หน้า)</span></button></li>' +
            '</ul></div>' +
            '<div class="min-w-0 rounded-2xl border border-emerald-200 bg-white p-3 shadow-xs"><h2 class="m-0 flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#059669] to-[#10B981] px-3 py-2 text-xs font-bold text-white">' + svgIcon('shield-check', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<span>OUTCOME : ผลลัพธ์</span></h2><ul class="mt-2.5 space-y-1.5 text-xs text-zinc-800">' +
              '<li><button type="button" data-open-topic="d1-supervision" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-emerald-50"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>ผลตรวจแผนฯ ส22107 &amp; ส23105: 29/30 (ดีมาก)</span></button></li>' +
              '<li><button type="button" data-open-topic="d2-competency" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-emerald-50"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>พัฒนาสมรรถนะ 5 ข้อในคาบ 2/2569</span></button></li>' +
              '<li><button type="button" data-open-topic="d2-character" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-emerald-50"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>คุณลักษณะ 9 ข้อ (เกณฑ์ประเมิน 10 คะแนน)</span></button></li>' +
              '<li><button type="button" data-open-topic="d1-research" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-emerald-50"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>เตรียมการวิจัยในชั้นเรียน (CAR 2/2569)</span></button></li>' +
            '</ul></div>' +
            '<div class="min-w-0 rounded-2xl border border-purple-200 bg-white p-3 shadow-xs"><h2 class="m-0 flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#742B90] to-[#9333EA] px-3 py-2 text-xs font-bold text-white">' + svgIcon('award', 'h-4 w-4 shrink-0 text-[#FDE68A]') + '<span>IMPACT : ความเชื่อมโยง</span></h2><ul class="mt-2.5 space-y-1.5 text-xs text-zinc-800">' +
              '<li><button type="button" data-open-topic="syllabus-s22107-s23105" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>วัดผล K:P:A = 60:20:20 ครบ 2 วิชา</span></button></li>' +
              '<li><button type="button" data-open-topic="d4-curriculum" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>เทียบเคียงหลักสูตรฯ 2551 &amp; สู่สากล</span></button></li>' +
              '<li><button type="button" data-open-topic="d3-plc" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>PLC กลุ่มสาระฯ วันศุกร์ คาบ 5</span></button></li>' +
              '<li><button type="button" data-open-topic="d3-pa" class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-[#FAF6FB]"><span class="shrink-0 text-emerald-600">' + svgIcon('check', 'h-3.5 w-3.5') + '</span><span>' + esc(paImpactLabel) + '</span></button></li>' +
            '</ul></div>' +
          '</section>' +

          '<section class="overflow-hidden rounded-2xl border border-[#D5B9E1] bg-white shadow-xs">' +
            '<div class="flex items-center justify-center gap-2 bg-gradient-to-r from-[#1E3A8A] via-[#5B2072] to-[#742B90] px-4 py-2.5 text-white">' + svgIcon('layout-dashboard', 'h-4 w-4 text-[#FDE68A]') + '<h2 class="font-display text-sm font-bold">Dashboard ผลงานครู</h2></div>' +
            '<div class="grid gap-4 p-4 lg:grid-cols-2">' +
              '<div class="space-y-4">' +
                '<div class="flex items-center gap-3">' +
                  '<div class="relative flex h-24 w-24 shrink-0 items-center justify-center">' +
                    '<svg viewBox="0 0 88 88" class="h-24 w-24 -rotate-90" aria-hidden="true"><circle cx="44" cy="44" r="36" fill="none" stroke="#EDE9FE" stroke-width="10" /><circle cx="44" cy="44" r="36" fill="none" stroke="#16A34A" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + ringDash.toFixed(1) + ' ' + ringCirc.toFixed(1) + '" /></svg>' +
                    '<div class="absolute inset-0 flex flex-col items-center justify-center text-center"><span class="text-[9px] font-semibold leading-tight text-zinc-600">ความก้าวหน้า</span><span class="font-display text-lg font-bold leading-none text-[#16A34A] tabular-nums">' + metrics.completionPercent + '%</span></div>' +
                  '</div>' +
                  '<div class="min-w-0 flex-1 space-y-1.5 text-xs">' +
                    '<button type="button" data-d2-portfolio-status="ครบถ้วน" class="flex w-full cursor-pointer items-center justify-between rounded-lg bg-emerald-50 px-2.5 py-1.5 text-left hover:bg-emerald-100"><span class="font-medium text-emerald-900">ดำเนินการแล้ว</span><span class="font-bold text-emerald-700 tabular-nums">' + metrics.completedMenus + ' หมวด</span></button>' +
                    '<button type="button" data-d2-portfolio-status="กำลังดำเนินการ" class="flex w-full cursor-pointer items-center justify-between rounded-lg bg-amber-50 px-2.5 py-1.5 text-left hover:bg-amber-100"><span class="font-medium text-amber-900">กำลังดำเนินการ</span><span class="font-bold text-amber-700 tabular-nums">' + metrics.inProgressMenus + ' หมวด</span></button>' +
                  '</div>' +
                '</div>' +
                '<div class="border-t border-[#E7D8EF] pt-3">' +
                  '<h3 class="mb-2 rounded-md bg-gradient-to-r from-[#5B2072] to-[#814297] py-1 text-center text-xs font-bold text-white">สรุปข้อมูลจริง (Verified Metrics)</h3>' +
                  '<div class="grid grid-cols-3 gap-2">' +
                    metrics.outcomeCards.map(function (oc) {
                      return '<button type="button" data-open-topic="' + esc(oc.topicId) + '" class="cursor-pointer rounded-xl border p-2 text-center transition hover:shadow-xs ' + oc.tone + '"><span class="block text-base leading-none" aria-hidden="true">' + oc.emoji + '</span><span class="mt-1 block text-[10px] font-bold leading-tight">' + esc(oc.title) + '</span><span class="mt-0.5 block font-display text-xs font-bold tabular-nums ' + oc.valColor + '">' + esc(oc.value) + '</span></button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="space-y-4">' +
                '<div>' +
                  '<h3 class="mb-2.5 rounded-md bg-gradient-to-r from-[#5B2072] to-[#814297] py-1 text-center text-xs font-bold text-white">ความครบถ้วนตามกลุ่มงาน</h3>' +
                  '<div class="space-y-2.5">' +
                    metrics.paDomains.map(function (pa) {
                      return '<button type="button" data-open-topic="' + esc(pa.firstTopicId) + '" class="group block w-full cursor-pointer text-left"><span class="flex items-center justify-between gap-2 text-xs font-semibold text-zinc-800"><span class="truncate group-hover:text-[#742B90]">' + esc(pa.label) + '</span><span class="shrink-0 font-mono font-bold text-[#742B90] tabular-nums">' + pa.percent + '%</span></span><span class="mt-1 block h-2.5 w-full overflow-hidden rounded-full bg-zinc-100"><span class="block h-full rounded-full bg-gradient-to-r ' + pa.color + '" style="width:' + pa.percent + '%"></span></span></button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
                '<div class="border-t border-[#E7D8EF] pt-3">' +
                  '<h3 class="mb-2.5 rounded-md bg-gradient-to-r from-[#5B2072] to-[#814297] py-1 text-center text-xs font-bold text-white">เอกสารสำคัญในภาคเรียน 2/2569</h3>' +
                  '<div class="grid grid-cols-2 gap-2 sm:grid-cols-4">' +
                    impDocs.map(function (rep) {
                      return '<button type="button" data-open-topic="' + esc(rep.id) + '" class="flex cursor-pointer flex-col items-center rounded-xl border border-[#E7D8EF] bg-[#FAF6FB] p-2 text-center transition hover:border-[#742B90] hover:bg-white"><span class="rounded-md bg-[#742B90] px-2 py-0.5 font-mono text-[10px] font-bold text-[#FDE68A]">' + esc(rep.code) + '</span><span class="mt-1.5 text-[11px] font-bold leading-tight text-[#2A0F35]">' + esc(rep.label) + '</span><span class="text-[10px] text-zinc-500">' + esc(rep.sub) + '</span></button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<section class="rounded-2xl border border-[#D5B9E1] bg-white p-3.5 shadow-xs">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7D8EF] pb-2.5">' +
              '<h2 class="m-0 flex items-center gap-2 text-xs font-bold text-[#742B90]">' + svgIcon('calendar', 'h-4 w-4') + '<span>สรุปภาระงานและตารางสอน · ภาคเรียนที่ 2/2569 (' + metrics.totalTeachingHours + ' ชม./สัปดาห์)</span></h2>' +
              '<div class="flex gap-2">' +
                '<button type="button" data-nav="home-schedule" class="cursor-pointer rounded-lg border border-[#D5B9E1] bg-[#FAF6FB] px-2.5 py-1 text-[11px] font-bold text-[#742B90] hover:bg-[#F4ECF7]">เปิดตารางสอน</button>' +
                '<button type="button" data-nav="home-workload" class="cursor-pointer rounded-lg border border-[#D5B9E1] bg-[#FAF6FB] px-2.5 py-1 text-[11px] font-bold text-[#742B90] hover:bg-[#F4ECF7]">เปิดภาระงาน</button>' +
              '</div>' +
            '</div>' +
            '<div class="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">' +
              (state.workload || []).map(function (w) {
                return '<button type="button" data-nav="home-workload" class="cursor-pointer rounded-xl border border-[#E7D8EF] bg-[#FAF6FB]/75 p-2.5 text-left transition hover:border-[#814297]"><span class="flex items-center justify-between gap-2"><span class="truncate text-[11px] font-bold text-[#742B90]">' + esc(w.category) + '</span><span class="shrink-0 rounded-md bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#2A0F35] tabular-nums">' + esc(w.hoursPerWeek) + ' ชม.</span></span><span class="mt-1 block line-clamp-2 text-[11px] font-medium text-zinc-700">' + esc(w.taskTitle) + '</span></button>';
              }).join('') +
            '</div>' +
          '</section>' +

          '<section class="rounded-2xl border border-[#D5B9E1] bg-white p-3 shadow-xs">' +
            '<div class="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">' +
              '<h2 class="m-0 inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#5B2072] to-[#814297] px-4 py-2 text-white">' + svgIcon('refresh-cw', 'h-4 w-4 text-[#FDE68A]') + '<span class="font-display text-xs font-bold sm:text-sm">วงจรพัฒนาต่อเนื่อง (Integrated PDCA)</span></h2>' +
              '<div class="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-4">' +
                PDCA_FOOTER_CYCLES.map(function (cy) {
                  var act = d2FlowStep === cy.step;
                  return '<button type="button" data-d2-pdca="' + cy.step + '" aria-pressed="' + act + '" class="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-left transition ' + cy.border + (act ? ' ring-2 ring-[#742B90]' : ' hover:shadow-xs') + '">' +
                    '<span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ' + cy.badge + '">' + cy.letter + '</span>' +
                    '<span class="text-xs font-bold leading-tight text-zinc-900">' + esc(cy.title) + '</span>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</section>' +
        '</div>';
      }

      host.innerHTML = '<div class="space-y-3 pb-2">' + bannerHtml + bodyHtml + '</div>';

      host.querySelectorAll('[data-d2-subview]').forEach(function (btn) {
        btn.onclick = function () {
          var next = btn.getAttribute('data-d2-subview');
          if (!next) return;
          d2SubView = next;
          if (next === 'portfolio' && btn.getAttribute('data-d2-portfolio-status') === null) d2PortfolioStatus = 'all';
          renderDashboard2View(host);
        };
      });
      host.querySelectorAll('[data-d2-flow]').forEach(function (btn) {
        btn.onclick = function () {
          var n = Number(btn.getAttribute('data-d2-flow') || '0');
          d2FlowStep = d2FlowStep === n ? 0 : n;
          renderDashboard2View(host);
        };
      });
      host.querySelectorAll('[data-d2-pdca]').forEach(function (btn) {
        btn.onclick = function () {
          var st = Number(btn.getAttribute('data-d2-pdca') || '0');
          d2FlowStep = d2FlowStep === st ? 0 : st;
          d2SubView = 'overview';
          renderDashboard2View(host);
        };
      });
      host.querySelectorAll('[data-d2-portfolio-status]').forEach(function (btn) {
        btn.onclick = function () {
          d2PortfolioStatus = btn.getAttribute('data-d2-portfolio-status') || 'all';
          d2SubView = 'portfolio';
          renderDashboard2View(host);
        };
      });
      var evIn = host.querySelector('#d2-ev-search-input');
      var evSel = host.querySelector('#d2-ev-type-select');
      var evHost = host.querySelector('#d2-ev-results-host');
      if (evIn) evIn.oninput = function () { d2EvSearch = evIn.value; if (evHost) evHost.innerHTML = renderD2EvidenceTableHtml(); };
      if (evSel) evSel.onchange = function () { d2EvType = evSel.value; if (evHost) evHost.innerHTML = renderD2EvidenceTableHtml(); };
    }

    function renderScheduleView(host) {
      var schedule = state.schedule || [];
      var s22Count = schedule.filter(function (s) { return String(s.subjectCode || '').indexOf('ส22107') >= 0; }).length;
      var s23Count = schedule.filter(function (s) { return String(s.subjectCode || '').indexOf('ส23105') >= 0; }).length;
      var otherCount = schedule.length - s22Count - s23Count;
      var periods = [
        { num: 0, time: '07:40–08:35' }, { num: 1, time: '08:35–09:30' }, { num: 2, time: '09:30–10:25' },
        { num: 3, time: '10:25–11:20' }, { num: 4, time: '11:20–12:15' }, { num: 5, time: '12:15–13:10' },
        { num: 6, time: '13:10–14:05' }, { num: 7, time: '14:05–15:00' }, { num: 8, time: '15:00–15:55' }
      ];
      var days = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์'];
      var refUrl = safeUrl(state.scheduleReferenceUrl);

      var refHtml = refUrl ? '<div id="sch-ref-card" class="rounded-xl border border-zinc-200 bg-white p-4">' +
        '<div class="mb-3 flex items-center justify-between"><span class="text-sm font-semibold text-black">ภาพตารางสอนต้นฉบับ (ภาคเรียนที่ 2 ปีการศึกษา 2569)</span></div>' +
        '<img src="' + esc(refUrl) + '" alt="ตารางสอน ภาคเรียนที่ 2 ปีการศึกษา 2569" referrerpolicy="no-referrer" data-sch-ref-img="true" class="max-h-[460px] w-full rounded-lg border border-zinc-200 object-contain bg-zinc-50" />' +
      '</div>' : '';

      var rowsHtml = days.map(function (day) {
        var cells = periods.map(function (pr) {
          var slot = schedule.find(function (s) { return s.day === day && Number(s.period) === pr.num; });
          var content = slot
            ? '<span class="block w-full font-mono text-[11px] font-bold text-[#742B90] truncate">' + esc(slot.subjectCode) + '</span><span class="block w-full line-clamp-2 text-[11px] font-medium leading-snug text-black">' + esc(slot.subjectName) + '</span><span class="flex w-full items-center justify-between gap-1 text-[10px] text-zinc-600 tabular-nums"><span class="truncate">' + esc(slot.classroom) + '</span><span class="shrink-0">' + esc(slot.room) + '</span></span>'
            : '<span class="m-auto text-[11px]">+ เพิ่มคาบ</span>';
          var matched = slot ? matchesScheduleFilter(slot, detailSchFilter) : true;
          var boxCls = slot
            ? (detailSchFilter !== 'all'
                ? (matched ? 'border-2 border-[#742B90] bg-[#F4ECF7] text-black shadow-xs' : 'border border-zinc-200 bg-zinc-50 text-zinc-400 opacity-35')
                : (slot.isActivity ? 'border border-zinc-300 bg-zinc-100 text-black hover:border-[#742B90]' : 'border border-[#742B90]/25 bg-[#F7F1FA] text-black hover:border-[#742B90]'))
            : 'border border-dashed border-zinc-200 bg-white text-zinc-400 hover:border-[#742B90] hover:text-[#742B90]';
          return '<td class="p-1.5 align-top">' + (isEmbedMode
            ? '<div class="flex min-h-[86px] w-full flex-col justify-between rounded-lg p-2 text-left ' + boxCls + '">' + (slot ? content : '<span class="m-auto text-[11px] text-zinc-300">—</span>') + '</div>'
            : '<button type="button" data-sch-day="' + esc(day) + '" data-sch-period="' + pr.num + '" data-sch-time="' + esc(pr.time) + '" class="flex min-h-[86px] w-full flex-col justify-between rounded-lg p-2 text-left transition-colors ' + boxCls + '">' + content + '</button>') + '</td>';
        }).join('');
        return '<tr class="divide-x divide-zinc-200"><th scope="row" class="bg-zinc-50 px-3 py-4 text-left font-bold text-black whitespace-nowrap">' + esc(day) + '</th>' + cells + '</tr>';
      }).join('');

      var filterDefs = [
        { id: 'all', label: 'ทั้งหมด (' + schedule.length + ')' },
        { id: 'ส22107', label: 'ส22107 เศรษฐศาสตร์ 2 ม.2 (' + s22Count + ')' },
        { id: 'ส23105', label: 'ส23105 ศาสนาฯ 6 ม.3 (' + s23Count + ')' },
        { id: 'other', label: 'ส20232 / กิจกรรม (' + otherCount + ')' }
      ];

      var modalHtml = editingSlot ? '<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="sch-modal-title">' +
        '<form id="sch-cell-form" class="w-full max-w-md space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-xl">' +
          '<h2 id="sch-modal-title" class="text-base font-bold text-black">แก้ไขตารางสอน · วัน' + esc(editingSlot.day) + ' คาบที่ ' + esc(editingSlot.period) + '</h2>' +
          '<div class="grid grid-cols-2 gap-3"><div><label for="sch-code" class="block text-xs font-medium text-zinc-700">รหัสวิชา</label><input id="sch-code" type="text" value="' + esc(editingSlot.subjectCode) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" required /></div><div><label for="sch-room" class="block text-xs font-medium text-zinc-700">ห้องเรียน</label><input id="sch-room" type="text" value="' + esc(editingSlot.room) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" /></div></div>' +
          '<div><label for="sch-name" class="block text-xs font-medium text-zinc-700">ชื่อรายวิชา / กิจกรรม</label><input id="sch-name" type="text" value="' + esc(editingSlot.subjectName) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" required /></div>' +
          '<div class="grid grid-cols-2 gap-3"><div><label for="sch-class" class="block text-xs font-medium text-zinc-700">ชั้นเรียน</label><input id="sch-class" type="text" value="' + esc(editingSlot.classroom) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" /></div><div class="flex items-end pb-2"><label for="sch-activity" class="flex items-center gap-2 text-xs font-medium text-black"><input id="sch-activity" type="checkbox" ' + (editingSlot.isActivity ? 'checked' : '') + ' class="h-4 w-4 accent-[#742B90]" /> คาบกิจกรรม / PLC</label></div></div>' +
          '<div class="flex items-center justify-between pt-2">' +
            (editingSlot.subjectCode ? '<button type="button" id="sch-clear-cell" class="text-xs font-semibold text-red-600 hover:underline">ลบคาบนี้</button>' : '<span></span>') +
            '<div class="flex gap-2"><button type="button" id="sch-cancel-cell" class="rounded-lg border border-zinc-300 px-4 py-2 text-xs font-medium text-black">ยกเลิก</button><button type="submit" class="rounded-lg bg-[#742B90] px-4 py-2 text-xs font-semibold text-white">บันทึก</button></div>' +
          '</div>' +
        '</form></div>' : '';

      host.innerHTML = '<div class="space-y-6">' +
        '<div class="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end">' +
          '<div><div class="text-xs font-semibold text-[#742B90]">PROFILE · ตารางสอนภาคเรียนที่ 2 ปีการศึกษา 2569 · จำนวนคาบสอน 17 คาบ</div>' +
          '<h1 class="mt-1 text-2xl font-bold text-black">ตารางสอน ' + esc(state.profile.fullName) + '</h1>' +
          '<p class="mt-1 text-sm text-zinc-600">' + esc(state.profile.subjectGroup) + (isEmbedMode ? '' : ' · คลิกที่ช่องคาบเรียนใดก็ได้เพื่อเพิ่มหรือแก้ไขรายวิชา') + '</p></div>' +
        '</div>' +
        refHtml +
        '<div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D5B9E1] bg-[#FAF6FB] p-3">' +
          '<span class="text-xs font-bold text-[#431853]">ตัวกรองไฮไลต์รายวิชา (ภาคเรียนที่ 2/2569):</span>' +
          '<div class="flex flex-wrap gap-1.5 text-xs">' +
            filterDefs.map(function (f) {
              var act = detailSchFilter === f.id;
              return '<button type="button" data-detail-sch-filter="' + esc(f.id) + '" class="rounded-lg border px-3 py-1.5 font-semibold transition ' + (act ? 'border-[#742B90] bg-[#742B90] text-white' : 'border-[#D5B9E1] bg-white text-[#431853] hover:bg-[#F4ECF7]') + '">' + esc(f.label) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="overflow-x-auto rounded-xl border border-zinc-200 bg-white"><table class="w-full min-w-[1080px] border-collapse text-xs">' +
          '<caption class="sr-only">ตารางสอน ภาคเรียนที่ 2 ปีการศึกษา 2569</caption>' +
          '<thead><tr class="bg-[#742B90] text-white"><th scope="col" class="w-24 border-r border-white/20 px-3 py-3 text-left font-semibold whitespace-nowrap">วัน / คาบ</th>' +
            periods.map(function (pr) { return '<th scope="col" class="border-r border-white/20 px-2 py-3 text-center font-semibold last:border-r-0"><span class="block tabular-nums whitespace-nowrap">' + pr.num + '</span><span class="mt-0.5 block font-mono text-[11px] font-normal text-white/85 tabular-nums whitespace-nowrap">' + pr.time + '</span></th>'; }).join('') +
          '</tr></thead>' +
          '<tbody class="divide-y divide-zinc-200">' + rowsHtml + '</tbody>' +
        '</table></div>' +
        '<p class="text-xs text-zinc-600">หมายเหตุ: ตารางเรียน ทดลองใช้งาน ระหว่างวันที่ 26 - 30 ตุลาคม 2569 (ปรับปรุงแก้ไข ณ วันที่ 24 ต.ค. 69)</p>' +
        modalHtml +
      '</div>';

      var refImg = host.querySelector('[data-sch-ref-img]');
      if (refImg) refImg.addEventListener('error', function () { var card = host.querySelector('#sch-ref-card'); if (card) card.style.display = 'none'; });

      host.querySelectorAll('[data-detail-sch-filter]').forEach(function (btn) {
        btn.onclick = function () { detailSchFilter = btn.getAttribute('data-detail-sch-filter') || 'all'; renderScheduleView(host); };
      });
      host.querySelectorAll('[data-sch-day]').forEach(function (btn) {
        btn.onclick = function () {
          var day = btn.getAttribute('data-sch-day');
          var period = Number(btn.getAttribute('data-sch-period'));
          var timeRange = btn.getAttribute('data-sch-time') || '';
          var existing = schedule.find(function (s) { return s.day === day && Number(s.period) === period; });
          editingSlot = existing ? Object.assign({}, existing) : { id: 'sc-' + Date.now(), day: day, period: period, timeRange: timeRange, subjectCode: '', subjectName: '', classroom: '', room: '', isActivity: false };
          renderScheduleView(host);
        };
      });
      var cForm = host.querySelector('#sch-cell-form');
      if (cForm && editingSlot) {
        var cur = editingSlot;
        cForm.onsubmit = function (e) {
          e.preventDefault();
          var code = host.querySelector('#sch-code').value.trim();
          var name = host.querySelector('#sch-name').value.trim();
          if (!code || !name) return;
          var nextSch = schedule.filter(function (s) { return !(s.day === cur.day && Number(s.period) === cur.period); });
          nextSch.push(Object.assign({}, cur, {
            subjectCode: code,
            subjectName: name,
            classroom: host.querySelector('#sch-class').value.trim(),
            room: host.querySelector('#sch-room').value.trim(),
            isActivity: !!host.querySelector('#sch-activity').checked
          }));
          state.schedule = nextSch;
          editingSlot = null;
          persistLocal();
          showToast('อัปเดตตารางสอนเรียบร้อยแล้ว');
          renderScheduleView(host);
        };
        var clrBtn = host.querySelector('#sch-clear-cell');
        if (clrBtn) clrBtn.onclick = function () {
          state.schedule = schedule.filter(function (s) { return !(s.day === cur.day && Number(s.period) === cur.period); });
          editingSlot = null;
          persistLocal();
          renderScheduleView(host);
        };
        var canBtn = host.querySelector('#sch-cancel-cell');
        if (canBtn) canBtn.onclick = function () { editingSlot = null; renderScheduleView(host); };
      }
    }

    function renderWorkloadView(host) {
      var workload = state.workload || [];
      var totalH = workload.reduce(function (s, w) { return s + (Number(w.hoursPerWeek) || 0); }, 0);

      var rowsHtml = workload.map(function (item) {
        return '<tr class="hover:bg-zinc-50">' +
          '<td class="px-5 py-3.5 font-medium text-[#742B90]">' + esc(item.category) + '</td>' +
          '<td class="px-4 py-3.5 font-semibold text-black">' + esc(item.taskTitle) + '</td>' +
          '<td class="px-4 py-3.5 text-xs text-zinc-600">' + esc(item.detail) + '</td>' +
          '<td class="px-4 py-3.5 text-right font-mono font-semibold text-black tabular-nums">' + esc(item.hoursPerWeek) + '</td>' +
          (isEmbedMode ? '' : ('<td class="px-4 py-3.5 text-right"><button type="button" data-wl-del="' + esc(item.id) + '" aria-label="ลบ" class="rounded-lg p-1.5 text-zinc-500 hover:bg-red-50 hover:text-red-600">' + svgIcon('trash-2', 'h-4 w-4') + '</button></td>')) +
        '</tr>';
      }).join('');

      var addHtml = isEmbedMode ? '' : '<form id="wl-add-form" class="rounded-xl border border-zinc-200 bg-white p-5 space-y-4">' +
        '<h2 class="text-sm font-bold text-black">เพิ่มรายการภาระงาน</h2>' +
        '<div class="grid gap-3 sm:grid-cols-4">' +
          '<select id="wl-cat" aria-label="หมวดภาระงาน" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black">' +
            '<option value="1. งานสอนตามตารางสอน">1. งานสอนตามตารางสอน</option>' +
            '<option value="2. งานส่งเสริมและสนับสนุนการจัดการเรียนรู้">2. งานส่งเสริมและสนับสนุนการจัดการเรียนรู้</option>' +
            '<option value="3. งานพัฒนาตนเองและวิชาชีพ (PLC)">3. งานพัฒนาตนเองและวิชาชีพ (PLC)</option>' +
            '<option value="4. งานตอบสนองนโยบายและจุดเน้นโรงเรียน">4. งานตอบสนองนโยบายและจุดเน้นโรงเรียน</option>' +
          '</select>' +
          '<input id="wl-title" type="text" aria-label="ชื่องาน หรือรายวิชา" placeholder="ชื่องาน / รายวิชา" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" required />' +
          '<input id="wl-detail" type="text" aria-label="รายละเอียดเพิ่มเติม" placeholder="รายละเอียดเพิ่มเติม" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" />' +
          '<div class="flex gap-2"><input id="wl-hours" type="number" aria-label="จำนวนชั่วโมงต่อสัปดาห์" min="0.5" step="0.5" value="2" class="w-24 rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black tabular-nums" /><button type="submit" class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#742B90] px-4 py-2 text-xs font-semibold text-white">' + svgIcon('plus', 'h-4 w-4') + '<span>เพิ่ม</span></button></div>' +
        '</div>' +
      '</form>';

      host.innerHTML = '<div class="space-y-6">' +
        '<div class="flex flex-col justify-between gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end">' +
          '<div><div class="text-xs font-semibold text-[#742B90]">PROFILE · ภาระงานครู</div><h1 class="mt-1 text-2xl font-bold text-black">สรุปภาระงานตามมาตรฐานตำแหน่ง (ก.ค.ศ.)</h1></div>' +
          '<div class="flex items-center gap-2 rounded-lg border border-zinc-200 bg-[#F7F1FA] px-4 py-2 text-sm font-bold text-[#742B90] tabular-nums">' + svgIcon('clock', 'h-4 w-4') + '<span>รวม ' + totalH + ' ชั่วโมง / สัปดาห์</span></div>' +
        '</div>' +
        '<div class="overflow-x-auto rounded-xl border border-zinc-200 bg-white"><table class="w-full text-left text-sm">' +
          '<caption class="sr-only">สรุปภาระงานตามมาตรฐานตำแหน่ง (ก.ค.ศ.)</caption>' +
          '<thead><tr class="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-700"><th scope="col" class="px-5 py-3">หมวดภาระงาน</th><th scope="col" class="px-4 py-3">รายการปฏิบัติงาน</th><th scope="col" class="px-4 py-3">รายละเอียด</th><th scope="col" class="px-4 py-3 text-right">ชม./สัปดาห์</th>' + (isEmbedMode ? '' : '<th scope="col" class="px-4 py-3 text-right">จัดการ</th>') + '</tr></thead>' +
          '<tbody class="divide-y divide-zinc-100">' + rowsHtml + '</tbody>' +
        '</table></div>' + addHtml +
      '</div>';

      var f = host.querySelector('#wl-add-form');
      if (f) f.onsubmit = function (e) {
        e.preventDefault();
        var cat = host.querySelector('#wl-cat').value;
        var title = host.querySelector('#wl-title').value.trim();
        var detail = host.querySelector('#wl-detail').value.trim() || '-';
        var hrs = Number(host.querySelector('#wl-hours').value);
        if (!title || isNaN(hrs) || hrs <= 0) return;
        state.workload.push({ id: 'wl-' + Date.now(), category: cat, taskTitle: title, detail: detail, hoursPerWeek: hrs });
        persistLocal();
        showToast('เพิ่มภาระงานแล้ว');
        renderWorkloadView(host);
      };
      host.querySelectorAll('[data-wl-del]').forEach(function (btn) {
        btn.onclick = function () {
          var id = btn.getAttribute('data-wl-del');
          var target = workload.find(function (w) { return w.id === id; });
          if (!target) return;
          openConfirm({
            title: 'ยืนยันการลบรายการภาระงาน',
            description: 'ต้องการลบรายการ "' + target.taskTitle + '" ออกจากตารางภาระงานหรือไม่?',
            confirmLabel: 'ลบรายการ',
            onConfirm: function () {
              state.workload = state.workload.filter(function (w) { return w.id !== target.id; });
              persistLocal();
              renderWorkloadView(host);
            }
          });
        };
      });
    }

    function renderProfileView(host, mode) {
      var p = state.profile || {};
      if (mode === 'personal') {
        var rightHtml = (editingProfilePersonal && !isEmbedMode)
          ? '<form id="prof-edit-form" class="space-y-4"><div class="grid gap-4 sm:grid-cols-2">' +
              '<div><label for="prof-fullName" class="block text-xs font-medium text-zinc-700">ชื่อ-นามสกุล</label><input id="prof-fullName" type="text" value="' + esc(p.fullName) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" required /></div>' +
              '<div><label for="prof-position" class="block text-xs font-medium text-zinc-700">ตำแหน่ง</label><input id="prof-position" type="text" value="' + esc(p.position) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" /></div>' +
              '<div><label for="prof-academicStanding" class="block text-xs font-medium text-zinc-700">วิทยฐานะ</label><input id="prof-academicStanding" type="text" value="' + esc(p.academicStanding) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" /></div>' +
              '<div><label for="prof-subjectGroup" class="block text-xs font-medium text-zinc-700">กลุ่มสาระการเรียนรู้</label><input id="prof-subjectGroup" type="text" value="' + esc(p.subjectGroup) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" /></div>' +
              '<div><label for="prof-schoolName" class="block text-xs font-medium text-zinc-700">สถานศึกษา</label><input id="prof-schoolName" type="text" value="' + esc(p.schoolName) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" /></div>' +
              '<div><label for="prof-affiliation" class="block text-xs font-medium text-zinc-700">สังกัด</label><input id="prof-affiliation" type="text" value="' + esc(p.affiliation) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" /></div>' +
              '<div><label for="prof-email" class="block text-xs font-medium text-zinc-700">อีเมลติดต่อ</label><input id="prof-email" type="email" value="' + esc(p.email) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" /></div>' +
              '<div><label for="prof-phone" class="block text-xs font-medium text-zinc-700">เบอร์โทรศัพท์</label><input id="prof-phone" type="text" value="' + esc(p.phone) + '" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" /></div>' +
            '</div>' +
            '<div><label for="prof-education" class="block text-xs font-medium text-zinc-700">วุฒิการศึกษา (บรรทัดละ 1 รายการ)</label><textarea id="prof-education" rows="3" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black">' + esc((p.education || []).join('\\n')) + '</textarea></div>' +
            '<div><label for="prof-motto" class="block text-xs font-medium text-zinc-700">คติประจำใจในการสอน</label><textarea id="prof-motto" rows="2" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black">' + esc(p.motto) + '</textarea></div>' +
            '<div class="flex justify-end gap-2"><button type="button" id="prof-cancel-edit" class="rounded-lg border border-zinc-300 px-4 py-2 text-xs font-medium text-black">ยกเลิก</button><button type="submit" class="rounded-lg bg-[#742B90] px-5 py-2 text-xs font-semibold text-white">บันทึกข้อมูล</button></div></form>'
          : '<div class="space-y-6">' +
              '<div><h2 class="text-sm font-bold text-[#742B90]">ข้อมูลตำแหน่งและสังกัด</h2><dl class="mt-3 grid gap-3 text-sm sm:grid-cols-2">' +
                '<div class="rounded-lg border border-zinc-100 bg-zinc-50 p-3"><dt class="text-xs text-zinc-500">สถานศึกษา</dt><dd class="mt-0.5 font-semibold text-black">' + esc(p.schoolName) + '</dd></div>' +
                '<div class="rounded-lg border border-zinc-100 bg-zinc-50 p-3"><dt class="text-xs text-zinc-500">สังกัด</dt><dd class="mt-0.5 font-semibold text-black">' + esc(p.affiliation) + '</dd></div>' +
                '<div class="rounded-lg border border-zinc-100 bg-zinc-50 p-3"><dt class="text-xs text-zinc-500">ตำแหน่ง</dt><dd class="mt-0.5 font-semibold text-black">' + esc(p.academicStanding ? (p.position + ' · ' + p.academicStanding) : p.position) + '</dd></div>' +
                '<div class="rounded-lg border border-zinc-100 bg-zinc-50 p-3"><dt class="text-xs text-zinc-500">กลุ่มสาระการเรียนรู้</dt><dd class="mt-0.5 font-semibold text-black">' + esc(p.subjectGroup) + '</dd></div>' +
              '</dl></div>' +
              '<div><h2 class="text-sm font-bold text-[#742B90]">ประวัติการศึกษา</h2>' +
                ((p.education && p.education.length > 0)
                  ? '<ul class="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-zinc-800">' + p.education.map(function (ed) { return '<li>' + esc(ed) + '</li>'; }).join('') + '</ul>'
                  : '<p class="mt-2 text-sm text-zinc-500">ยังไม่ระบุข้อมูลวุฒิการศึกษา (สามารถเพิ่มได้ในโหมดแก้ไข)</p>') +
              '</div>' +
              '<div class="rounded-lg border border-zinc-200 bg-[#F7F1FA] p-4"><h2 class="text-xs font-semibold text-[#742B90]">อุดมการณ์และคติประจำใจในการจัดการเรียนรู้</h2><p class="mt-1 text-sm font-medium text-black">“' + esc(p.motto) + '”</p></div>' +
            '</div>';

        var av = safeUrl(p.avatarUrl);
        host.innerHTML = '<div class="space-y-6">' +
          '<div class="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end">' +
            '<div><div class="text-xs font-semibold text-[#742B90]">PROFILE · ประวัติส่วนตัว</div><h1 class="mt-1 text-2xl font-bold text-black">' + esc(p.fullName) + '</h1><p class="mt-0.5 text-sm text-zinc-600">' + esc(p.academicStanding || p.position) + ' · ' + esc(p.schoolName) + '</p></div>' +
            (isEmbedMode ? '' : ('<button type="button" id="prof-toggle-edit" class="inline-flex items-center gap-2 rounded-lg border border-[#742B90] px-4 py-2 text-xs font-semibold text-[#742B90] hover:bg-[#F7F1FA] whitespace-nowrap shrink-0">' + svgIcon('edit-3', 'h-4 w-4') + '<span>' + (editingProfilePersonal ? 'ยกเลิกการแก้ไข' : 'แก้ไขประวัติส่วนตัว') + '</span></button>')) +
          '</div>' +
          '<div class="grid gap-6 lg:grid-cols-3">' +
            '<div class="rounded-xl border border-zinc-200 bg-white p-6 text-center">' +
              (av ? '<img src="' + esc(av) + '" alt="' + esc(p.fullName) + '" referrerpolicy="no-referrer" class="mx-auto h-44 w-44 rounded-xl border border-zinc-200 object-cover object-top" />' : '<div class="mx-auto flex h-44 w-44 items-center justify-center rounded-xl border border-zinc-200 bg-[#F7F1FA] text-[#742B90]">' + svgIcon('user', 'h-16 w-16') + '</div>') +
              (isEmbedMode ? '' : ('<label for="prof-avatar-upload" class="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-black hover:bg-zinc-50">' + svgIcon('camera', 'h-3.5 w-3.5 text-[#742B90]') + '<span>เปลี่ยนรูปประจำตัว</span><input id="prof-avatar-upload" type="file" accept="image/*" class="sr-only" /></label>')) +
              '<h2 class="mt-4 text-lg font-bold text-black">' + esc(p.fullName) + '</h2>' +
              '<p class="text-sm font-medium text-[#742B90]">' + esc(p.academicStanding || p.position) + '</p>' +
              '<p class="mt-1 text-xs text-zinc-600">' + esc(p.subjectGroup) + '</p>' +
              '<div class="mt-5 space-y-2 border-t border-zinc-100 pt-4 text-left text-xs text-zinc-700">' +
                (p.email ? '<div class="flex items-center gap-2">' + svgIcon('mail', 'h-3.5 w-3.5 text-[#742B90]') + ' <span>' + esc(p.email) + '</span></div>' : '') +
                (p.phone ? '<div class="flex items-center gap-2">' + svgIcon('phone', 'h-3.5 w-3.5 text-[#742B90]') + ' <span class="tabular-nums">' + esc(p.phone) + '</span></div>' : '') +
              '</div>' +
            '</div>' +
            '<div class="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-2">' + rightHtml + '</div>' +
          '</div>' +
        '</div>';

        var avUp = host.querySelector('#prof-avatar-upload');
        if (avUp) {
          avUp.onchange = function () {
            var file = avUp.files && avUp.files[0];
            if (!file) return;
            var reader = new FileReader();
            reader.onload = function () {
              state.profile = Object.assign({}, p, { avatarUrl: String(reader.result || '') });
              persistLocal();
              renderChrome();
              showToast('อัปเดตรูปโปรไฟล์ครูเรียบร้อยแล้ว');
              renderProfileView(host, 'personal');
            };
            reader.readAsDataURL(file);
          };
        }
        var tb = host.querySelector('#prof-toggle-edit');
        if (tb) tb.onclick = function () { editingProfilePersonal = !editingProfilePersonal; renderProfileView(host, 'personal'); };
        var pf = host.querySelector('#prof-edit-form');
        if (pf) {
          pf.onsubmit = function (e) {
            e.preventDefault();
            state.profile = Object.assign({}, p, {
              fullName: host.querySelector('#prof-fullName').value.trim() || p.fullName,
              position: host.querySelector('#prof-position').value.trim() || p.position,
              academicStanding: host.querySelector('#prof-academicStanding').value.trim(),
              subjectGroup: host.querySelector('#prof-subjectGroup').value.trim(),
              schoolName: host.querySelector('#prof-schoolName').value.trim() || p.schoolName,
              affiliation: host.querySelector('#prof-affiliation').value.trim(),
              email: host.querySelector('#prof-email').value.trim(),
              phone: host.querySelector('#prof-phone').value.trim(),
              education: host.querySelector('#prof-education').value.split('\\n').map(function (s) { return s.trim(); }).filter(Boolean),
              motto: host.querySelector('#prof-motto').value.trim()
            });
            editingProfilePersonal = false;
            persistLocal();
            renderChrome();
            showToast('บันทึกข้อมูลส่วนตัวเรียบร้อยแล้ว');
            renderProfileView(host, 'personal');
          };
          var cb = host.querySelector('#prof-cancel-edit');
          if (cb) cb.onclick = function () { editingProfilePersonal = false; renderProfileView(host, 'personal'); };
        }
        return;
      }

      if (mode === 'career') {
        var ch = p.careerHistory || [];
        var editingCareer = editingCareerId ? ch.find(function (c) { return c.id === editingCareerId; }) : null;
        var careerFormHtml = isEmbedMode
          ? ''
          : '<form id="career-form" class="rounded-xl border border-zinc-200 bg-white p-5 space-y-4">' +
              '<div class="flex items-center justify-between"><h2 class="text-sm font-bold text-black">' + (editingCareer ? 'แก้ไขประวัติการทำงาน' : 'เพิ่มประวัติการทำงาน / รับราชการ') + '</h2>' + (editingCareer ? '<button type="button" id="career-cancel-edit" class="rounded-lg border border-zinc-300 px-3 py-1 text-xs font-medium text-black">ยกเลิกแก้ไข</button>' : '') + '</div>' +
              '<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">' +
                '<input id="car-period" type="text" aria-label="ช่วงปี" value="' + esc(editingCareer ? editingCareer.period : '') + '" placeholder="ช่วงปี (เช่น 2566 – ปัจจุบัน)" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" required />' +
                '<input id="car-pos" type="text" aria-label="ตำแหน่ง" value="' + esc(editingCareer ? editingCareer.position : '') + '" placeholder="ตำแหน่ง" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" required />' +
                '<input id="car-dept" type="text" aria-label="กลุ่มสาระ หรือฝ่ายงาน" value="' + esc(editingCareer ? editingCareer.department : '') + '" placeholder="กลุ่มสาระฯ / ฝ่ายงาน" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" />' +
                '<input id="car-school" type="text" aria-label="สถานศึกษา" value="' + esc(editingCareer ? editingCareer.school : p.schoolName) + '" placeholder="สถานศึกษา" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" />' +
              '</div>' +
              '<button type="submit" class="inline-flex items-center gap-1.5 rounded-lg bg-[#742B90] px-4 py-2 text-xs font-semibold text-white hover:bg-[#581E6E]">' + svgIcon(editingCareer ? 'save' : 'plus', 'h-4 w-4') + '<span>' + (editingCareer ? 'บันทึกการแก้ไข' : 'เพิ่มรายการ') + '</span></button>' +
            '</form>';

        host.innerHTML = '<div class="space-y-6">' +
          '<div class="border-b border-zinc-200 pb-4"><div class="text-xs font-semibold text-[#742B90]">PROFILE · ประวัติการทำงาน</div><h1 class="mt-1 text-2xl font-bold text-black">ประวัติการปฏิบัติงานและรับราชการ · ' + esc(p.fullName) + '</h1></div>' +
          '<div class="space-y-4">' +
            (ch.length === 0
              ? '<div class="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center text-sm text-zinc-500">ยังไม่มีข้อมูลประวัติการทำงาน สามารถเพิ่มรายการได้จากแบบฟอร์มด้านล่าง</div>'
              : ch.map(function (item) {
                  return '<article class="flex items-start justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-5">' +
                    '<div class="flex items-start gap-4"><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F7F1FA] text-[#742B90]">' + svgIcon('briefcase', 'h-5 w-5') + '</div><div><div class="text-xs font-semibold text-[#742B90] tabular-nums">' + esc(item.period) + '</div><h2 class="mt-0.5 text-base font-bold text-black">' + esc(item.position) + '</h2><p class="mt-1 text-sm text-zinc-600">' + esc(item.department) + ' · ' + esc(item.school) + '</p></div></div>' +
                    (isEmbedMode ? '' : ('<div class="flex items-center gap-1"><button type="button" data-career-edit="' + esc(item.id) + '" aria-label="แก้ไขประวัติการทำงาน ' + esc(item.position) + '" class="rounded-lg p-2 text-zinc-500 hover:bg-[#F7F1FA] hover:text-[#742B90]">' + svgIcon('pencil', 'h-4 w-4') + '</button><button type="button" data-career-del="' + esc(item.id) + '" aria-label="ลบประวัติการทำงาน ' + esc(item.position) + '" class="rounded-lg p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600">' + svgIcon('trash-2', 'h-4 w-4') + '</button></div>')) +
                  '</article>';
                }).join('')) +
          '</div>' + careerFormHtml +
        '</div>';

        var cancelCarBtn = host.querySelector('#career-cancel-edit');
        if (cancelCarBtn) cancelCarBtn.onclick = function () { editingCareerId = null; renderProfileView(host, 'career'); };
        host.querySelectorAll('[data-career-edit]').forEach(function (btn) {
          btn.onclick = function () { editingCareerId = btn.getAttribute('data-career-edit'); renderProfileView(host, 'career'); };
        });
        host.querySelectorAll('[data-career-del]').forEach(function (btn) {
          btn.onclick = function () {
            var cid = btn.getAttribute('data-career-del');
            var target = ch.find(function (c) { return c.id === cid; });
            if (!target) return;
            openConfirm({
              title: 'ยืนยันการลบประวัติการทำงาน',
              description: 'ต้องการลบรายการ "' + target.position + ' (' + target.period + ')" หรือไม่?',
              confirmLabel: 'ลบรายการ',
              onConfirm: function () {
                if (editingCareerId === cid) editingCareerId = null;
                state.profile = Object.assign({}, p, { careerHistory: ch.filter(function (c) { return c.id !== cid; }) });
                persistLocal();
                renderProfileView(host, 'career');
                showToast('ลบประวัติการทำงานแล้ว');
              }
            });
          };
        });
        var cForm = host.querySelector('#career-form');
        if (cForm) {
          cForm.onsubmit = function (e) {
            e.preventDefault();
            var period = host.querySelector('#car-period').value.trim();
            var position = host.querySelector('#car-pos').value.trim();
            var department = host.querySelector('#car-dept').value.trim();
            var school = host.querySelector('#car-school').value.trim();
            if (!period || !position) return;
            var nextHistory = editingCareer
              ? ch.map(function (c) { return c.id === editingCareer.id ? { id: c.id, period: period, position: position, department: department || p.subjectGroup, school: school || p.schoolName } : c; })
              : ch.concat([{ id: 'car-' + Date.now(), period: period, position: position, department: department || p.subjectGroup, school: school || p.schoolName }]);
            state.profile = Object.assign({}, p, { careerHistory: nextHistory });
            editingCareerId = null;
            persistLocal();
            renderProfileView(host, 'career');
            showToast('บันทึกประวัติการทำงานเรียบร้อยแล้ว');
          };
        }
        return;
      }

      var subs = p.taughtSubjects || [];
      var editingSubject = editingSubjectId ? subs.find(function (s) { return s.id === editingSubjectId; }) : null;
      var subFormHtml = isEmbedMode
        ? ''
        : '<form id="sub-form" class="rounded-xl border border-zinc-200 bg-white p-5 space-y-4">' +
            '<div class="flex items-center justify-between"><h2 class="text-sm font-bold text-black">' + (editingSubject ? 'แก้ไขรายวิชาที่สอน' : 'เพิ่มรายวิชาที่รับผิดชอบ') + '</h2>' + (editingSubject ? '<button type="button" id="sub-cancel-edit" class="rounded-lg border border-zinc-300 px-3 py-1 text-xs font-medium text-black">ยกเลิกแก้ไข</button>' : '') + '</div>' +
            '<div class="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">' +
              '<input id="sub-code" type="text" aria-label="รหัสวิชา" value="' + esc(editingSubject ? editingSubject.code : '') + '" placeholder="รหัสวิชา" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" required />' +
              '<input id="sub-name" type="text" aria-label="ชื่อรายวิชา" value="' + esc(editingSubject ? editingSubject.name : '') + '" placeholder="ชื่อรายวิชา" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black sm:col-span-2" required />' +
              '<input id="sub-grade" type="text" aria-label="ระดับชั้น" value="' + esc(editingSubject ? editingSubject.gradeLevel : '') + '" placeholder="ระดับชั้น" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" />' +
              '<input id="sub-credits" type="number" aria-label="หน่วยกิต" step="0.5" min="0.5" value="' + esc(editingSubject ? editingSubject.credits : 1.0) + '" placeholder="หน่วยกิต" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black tabular-nums" />' +
              '<input id="sub-hours" type="number" aria-label="จำนวนชั่วโมงต่อสัปดาห์" min="1" value="' + esc(editingSubject ? editingSubject.hoursPerWeek : 2) + '" placeholder="ชม./สัปดาห์" class="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black tabular-nums" />' +
            '</div>' +
            '<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">' +
              '<input id="sub-sem" type="text" aria-label="ภาคเรียน" value="' + esc(editingSubject ? editingSubject.semester : 'ภาคเรียนที่ 2/2569') + '" placeholder="ภาคเรียน" class="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black sm:w-64" />' +
              '<button type="submit" class="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#742B90] px-4 py-2 text-xs font-semibold text-white hover:bg-[#581E6E]">' + svgIcon(editingSubject ? 'save' : 'plus', 'h-4 w-4') + '<span>' + (editingSubject ? 'บันทึกรายวิชา' : 'เพิ่มรายวิชา') + '</span></button>' +
            '</div>' +
          '</form>';

      host.innerHTML = '<div class="space-y-6">' +
        '<div class="border-b border-zinc-200 pb-4"><div class="text-xs font-semibold text-[#742B90]">PROFILE · รายวิชาที่สอน</div><h1 class="mt-1 text-2xl font-bold text-black">รายวิชาที่รับผิดชอบการสอน · ' + esc(p.fullName) + '</h1></div>' +
        '<div class="overflow-x-auto rounded-xl border border-zinc-200 bg-white"><table class="w-full text-left text-sm">' +
          '<caption class="sr-only">รายวิชาที่รับผิดชอบการสอน</caption>' +
          '<thead><tr class="border-b border-zinc-200 bg-[#742B90] text-xs font-semibold text-white"><th scope="col" class="px-5 py-3">รหัสวิชา</th><th scope="col" class="px-4 py-3">ชื่อรายวิชา</th><th scope="col" class="px-4 py-3">ระดับชั้น</th><th scope="col" class="px-4 py-3 text-right">หน่วยกิต</th><th scope="col" class="px-4 py-3 text-right">ชม./สัปดาห์</th><th scope="col" class="px-4 py-3">ภาคเรียน</th>' + (isEmbedMode ? '' : '<th scope="col" class="px-4 py-3 text-right">จัดการ</th>') + '</tr></thead>' +
          '<tbody class="divide-y divide-zinc-100">' + subs.map(function (sub) {
            return '<tr class="hover:bg-zinc-50"><td class="px-5 py-3.5 font-mono font-bold text-[#742B90]">' + esc(sub.code) + '</td><td class="px-4 py-3.5 font-semibold text-black"><span class="inline-flex items-center gap-2">' + svgIcon('book-open', 'h-4 w-4 text-zinc-400') + '<span>' + esc(sub.name) + '</span></span></td><td class="px-4 py-3.5 text-zinc-700">' + esc(sub.gradeLevel) + '</td><td class="px-4 py-3.5 text-right font-mono tabular-nums text-black">' + Number(sub.credits).toFixed(1) + '</td><td class="px-4 py-3.5 text-right font-mono tabular-nums text-black">' + esc(sub.hoursPerWeek) + '</td><td class="px-4 py-3.5 text-xs text-zinc-600">' + esc(sub.semester) + '</td>' +
              (isEmbedMode ? '' : ('<td class="px-4 py-3.5 text-right whitespace-nowrap"><button type="button" data-sub-edit="' + esc(sub.id) + '" aria-label="แก้ไขรายวิชา ' + esc(sub.code) + '" class="rounded-lg p-1.5 text-zinc-500 hover:bg-[#F7F1FA] hover:text-[#742B90]">' + svgIcon('pencil', 'h-4 w-4') + '</button><button type="button" data-sub-del="' + esc(sub.id) + '" aria-label="ลบรายวิชา ' + esc(sub.code) + '" class="rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600">' + svgIcon('trash-2', 'h-4 w-4') + '</button></td>')) +
            '</tr>';
          }).join('') + '</tbody>' +
        '</table></div>' + subFormHtml +
      '</div>';

      var cancelSubBtn = host.querySelector('#sub-cancel-edit');
      if (cancelSubBtn) cancelSubBtn.onclick = function () { editingSubjectId = null; renderProfileView(host, 'subjects'); };
      host.querySelectorAll('[data-sub-edit]').forEach(function (btn) {
        btn.onclick = function () { editingSubjectId = btn.getAttribute('data-sub-edit'); renderProfileView(host, 'subjects'); };
      });
      host.querySelectorAll('[data-sub-del]').forEach(function (btn) {
        btn.onclick = function () {
          var sid = btn.getAttribute('data-sub-del');
          var target = subs.find(function (s) { return s.id === sid; });
          if (!target) return;
          openConfirm({
            title: 'ยืนยันการลบรายวิชา',
            description: 'ต้องการลบรายวิชา "' + target.code + ' ' + target.name + '" หรือไม่?',
            confirmLabel: 'ลบรายวิชา',
            onConfirm: function () {
              if (editingSubjectId === sid) editingSubjectId = null;
              state.profile = Object.assign({}, p, { taughtSubjects: subs.filter(function (s) { return s.id !== sid; }) });
              persistLocal();
              renderProfileView(host, 'subjects');
              showToast('ลบรายวิชาแล้ว');
            }
          });
        };
      });
      var sForm = host.querySelector('#sub-form');
      if (sForm) {
        sForm.onsubmit = function (e) {
          e.preventDefault();
          var code = host.querySelector('#sub-code').value.trim();
          var name = host.querySelector('#sub-name').value.trim();
          var gradeLevel = host.querySelector('#sub-grade').value.trim();
          var credits = Number(host.querySelector('#sub-credits').value || '1');
          var hoursPerWeek = Number(host.querySelector('#sub-hours').value || '2');
          var semester = host.querySelector('#sub-sem').value.trim();
          if (!code || !name) return;
          var nextSubs = editingSubject
            ? subs.map(function (s) { return s.id === editingSubject.id ? { id: s.id, code: code, name: name, gradeLevel: gradeLevel || '-', credits: credits, hoursPerWeek: hoursPerWeek, semester: semester || '-' } : s; })
            : subs.concat([{ id: 'sub-' + Date.now(), code: code, name: name, gradeLevel: gradeLevel || '-', credits: credits, hoursPerWeek: hoursPerWeek, semester: semester || '-' }]);
          state.profile = Object.assign({}, p, { taughtSubjects: nextSubs });
          editingSubjectId = null;
          persistLocal();
          renderProfileView(host, 'subjects');
          showToast('บันทึกรายวิชาเรียบร้อยแล้ว');
        };
      }
    }
  `;
}
