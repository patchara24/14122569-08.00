import { escapeHtml, readFileAsDataUrl, safeUrl } from './dom.js';
import { iconSvg } from './icons.js';

export function mountProfileView(container, mode, actions) {
  let editingPersonal = false;
  let editingCareerId = null;
  let editingSubjectId = null;
  let savedNotice = '';
  let noticeTimer = null;

  const render = () => {
    const isEmbed = Boolean(actions?.isEmbedMode?.());
    const profile = actions.getState().profile;

    if (mode === 'personal') {
      const rightPanelHtml = editingPersonal && !isEmbed
        ? `<form id="prof-edit-form" class="space-y-4">
              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label for="prof-fullName" class="block text-xs font-medium text-zinc-700">ชื่อ-นามสกุล</label>
                  <input id="prof-fullName" type="text" value="${escapeHtml(profile.fullName)}" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" required />
                </div>
                <div>
                  <label for="prof-position" class="block text-xs font-medium text-zinc-700">ตำแหน่ง</label>
                  <input id="prof-position" type="text" value="${escapeHtml(profile.position)}" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" />
                </div>
                <div>
                  <label for="prof-academicStanding" class="block text-xs font-medium text-zinc-700">วิทยฐานะ</label>
                  <input id="prof-academicStanding" type="text" value="${escapeHtml(profile.academicStanding)}" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" />
                </div>
                <div>
                  <label for="prof-subjectGroup" class="block text-xs font-medium text-zinc-700">กลุ่มสาระการเรียนรู้</label>
                  <input id="prof-subjectGroup" type="text" value="${escapeHtml(profile.subjectGroup)}" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" />
                </div>
                <div>
                  <label for="prof-schoolName" class="block text-xs font-medium text-zinc-700">สถานศึกษา</label>
                  <input id="prof-schoolName" type="text" value="${escapeHtml(profile.schoolName)}" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" />
                </div>
                <div>
                  <label for="prof-affiliation" class="block text-xs font-medium text-zinc-700">สังกัด</label>
                  <input id="prof-affiliation" type="text" value="${escapeHtml(profile.affiliation)}" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" />
                </div>
                <div>
                  <label for="prof-email" class="block text-xs font-medium text-zinc-700">อีเมลติดต่อ</label>
                  <input id="prof-email" type="email" value="${escapeHtml(profile.email)}" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black" />
                </div>
                <div>
                  <label for="prof-phone" class="block text-xs font-medium text-zinc-700">เบอร์โทรศัพท์</label>
                  <input id="prof-phone" type="text" value="${escapeHtml(profile.phone)}" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black tabular-nums" />
                </div>
              </div>
              <div>
                <label for="prof-education" class="block text-xs font-medium text-zinc-700">วุฒิการศึกษา (บรรทัดละ 1 รายการ)</label>
                <textarea id="prof-education" rows="3" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black">${escapeHtml(profile.education.join('\n'))}</textarea>
              </div>
              <div>
                <label for="prof-motto" class="block text-xs font-medium text-zinc-700">คติประจำใจในการสอน</label>
                <textarea id="prof-motto" rows="2" class="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-black">${escapeHtml(profile.motto)}</textarea>
              </div>
              <div class="flex justify-end gap-2">
                <button type="button" id="prof-cancel-edit" class="rounded-lg border border-zinc-300 px-4 py-2 text-xs font-medium text-black">ยกเลิก</button>
                <button type="submit" class="rounded-lg bg-[#742B90] px-5 py-2 text-xs font-semibold text-white hover:bg-[#581E6E]">บันทึกข้อมูล</button>
              </div>
            </form>`
        : `<div class="space-y-6">
              <div>
                <h2 class="text-sm font-bold text-[#742B90]">ข้อมูลตำแหน่งและสังกัด</h2>
                <dl class="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div class="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                    <dt class="text-xs text-zinc-500">สถานศึกษา</dt>
                    <dd class="mt-0.5 font-semibold text-black">${escapeHtml(profile.schoolName)}</dd>
                  </div>
                  <div class="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                    <dt class="text-xs text-zinc-500">สังกัด</dt>
                    <dd class="mt-0.5 font-semibold text-black">${escapeHtml(profile.affiliation)}</dd>
                  </div>
                  <div class="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                    <dt class="text-xs text-zinc-500">ตำแหน่ง</dt>
                    <dd class="mt-0.5 font-semibold text-black">${escapeHtml(profile.academicStanding ? `${profile.position} · ${profile.academicStanding}` : profile.position)}</dd>
                  </div>
                  <div class="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                    <dt class="text-xs text-zinc-500">กลุ่มสาระการเรียนรู้</dt>
                    <dd class="mt-0.5 font-semibold text-black">${escapeHtml(profile.subjectGroup)}</dd>
                  </div>
                </dl>
              </div>
              <div>
                <h2 class="text-sm font-bold text-[#742B90]">ประวัติการศึกษา</h2>
                ${
                  profile.education.length > 0
                    ? `<ul class="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-zinc-800">
                        ${profile.education.map((edu) => `<li>${escapeHtml(edu)}</li>`).join('')}
                      </ul>`
                    : `<p class="mt-2 text-sm text-zinc-500">ยังไม่ระบุข้อมูลวุฒิการศึกษา (สามารถเพิ่มได้ในโหมดแก้ไข)</p>`
                }
              </div>
              <section class="rounded-lg border border-zinc-200 bg-[#F7F1FA] p-4">
                <h2 class="text-xs font-semibold text-[#742B90]">อุดมการณ์และคติประจำใจในการจัดการเรียนรู้</h2>
                <p class="mt-1 text-sm font-medium text-black">“${escapeHtml(profile.motto)}”</p>
              </section>
            </div>`;

      container.innerHTML = `<div class="space-y-6">
        <div class="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end">
          <div>
            <div class="text-xs font-semibold text-[#742B90]">PROFILE · ประวัติส่วนตัว</div>
            <h1 class="mt-1 text-2xl font-bold text-black">${escapeHtml(profile.fullName)}</h1>
            <p class="mt-0.5 text-sm text-zinc-600">${escapeHtml(profile.academicStanding || profile.position)} · ${escapeHtml(profile.schoolName)}</p>
          </div>
          ${
            isEmbed
              ? ''
              : `<button type="button" id="prof-toggle-edit" class="inline-flex items-center gap-2 rounded-lg border border-[#742B90] px-4 py-2 text-xs font-semibold text-[#742B90] hover:bg-[#F7F1FA] whitespace-nowrap shrink-0">
            ${iconSvg('edit-3', 'h-4 w-4')}
            <span>${editingPersonal ? 'ยกเลิกการแก้ไข' : 'แก้ไขประวัติส่วนตัว'}</span>
          </button>`
          }
        </div>

        ${
          savedNotice
            ? `<div role="status" class="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
                ${iconSvg('check', 'h-4 w-4')}
                <span>${escapeHtml(savedNotice)}</span>
              </div>`
            : ''
        }

        <div class="grid gap-6 lg:grid-cols-3">
          <div class="rounded-xl border border-zinc-200 bg-white p-6 text-center">
            <img src="${escapeHtml(safeUrl(profile.avatarUrl))}" alt="${escapeHtml(profile.fullName)}" referrerpolicy="no-referrer" class="mx-auto h-44 w-44 rounded-xl border border-zinc-200 object-cover object-top" />
            ${
              isEmbed
                ? ''
                : `<label for="prof-avatar-upload" class="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 px-3.5 py-2 text-xs font-semibold text-black hover:border-[#742B90] hover:text-[#742B90]">
              ${iconSvg('upload', 'h-3.5 w-3.5')}
              <span>อัปโหลดรูปโปรไฟล์ใหม่</span>
              <input id="prof-avatar-upload" type="file" accept="image/*" class="sr-only" />
            </label>`
            }
            <h2 class="mt-4 text-lg font-bold text-black">${escapeHtml(profile.fullName)}</h2>
            <p class="text-sm font-medium text-[#742B90]">${escapeHtml(profile.academicStanding || profile.position)}</p>
            <p class="mt-1 text-xs text-zinc-600">${escapeHtml(profile.subjectGroup)}</p>
            <div class="mt-5 space-y-2 border-t border-zinc-100 pt-4 text-left text-xs text-zinc-700">
              ${profile.email ? `<div class="flex items-center gap-2">${iconSvg('mail', 'h-3.5 w-3.5 text-[#742B90]')} <span>${escapeHtml(profile.email)}</span></div>` : ''}
              ${profile.phone ? `<div class="flex items-center gap-2">${iconSvg('phone', 'h-3.5 w-3.5 text-[#742B90]')} <span class="tabular-nums">${escapeHtml(profile.phone)}</span></div>` : ''}
            </div>
          </div>
          <div class="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-2">${rightPanelHtml}</div>
        </div>
      </div>`;

      const toggleBtn = container.querySelector('#prof-toggle-edit');
      if (toggleBtn) {
        toggleBtn.onclick = () => {
          editingPersonal = !editingPersonal;
          render();
        };
      }

      const avatarInput = container.querySelector('#prof-avatar-upload');
      if (avatarInput) {
        avatarInput.onchange = async () => {
          const file = avatarInput.files?.[0];
          if (!file) return;
          const dataUrl = await readFileAsDataUrl(file);
          actions.updateProfile({ ...profile, avatarUrl: dataUrl });
        };
      }

      const form = container.querySelector('#prof-edit-form');
      if (form) {
        form.onsubmit = (e) => {
          e.preventDefault();
          const fullName = container.querySelector('#prof-fullName')?.value.trim() ?? '';
          if (!fullName) return;
          const position = container.querySelector('#prof-position')?.value.trim() || profile.position;
          const academicStanding = (container.querySelector('#prof-academicStanding')?.value ?? profile.academicStanding).trim();
          const subjectGroup = (container.querySelector('#prof-subjectGroup')?.value ?? profile.subjectGroup).trim();
          const schoolName = container.querySelector('#prof-schoolName')?.value.trim() || profile.schoolName;
          const email = (container.querySelector('#prof-email')?.value ?? profile.email).trim();
          const phone = container.querySelector('#prof-phone')?.value.trim() || profile.phone;
          const affiliation = (container.querySelector('#prof-affiliation')?.value ?? profile.affiliation).trim();
          const educationRaw = container.querySelector('#prof-education')?.value ?? '';
          const motto = (container.querySelector('#prof-motto')?.value ?? profile.motto).trim();

          editingPersonal = false;
          savedNotice = 'บันทึกข้อมูลส่วนตัวเรียบร้อยแล้ว';
          if (noticeTimer) {
            window.clearTimeout(noticeTimer);
            noticeTimer = null;
          }
          actions.updateProfile({
            ...profile,
            fullName,
            position,
            academicStanding,
            subjectGroup,
            schoolName,
            email,
            phone,
            affiliation,
            education: educationRaw.split('\n').map((s) => s.trim()).filter(Boolean),
            motto,
          });
          noticeTimer = window.setTimeout(() => {
            noticeTimer = null;
            savedNotice = '';
            if (!container.isConnected) return;
            const banner = container.querySelector('.bg-emerald-50');
            if (banner) banner.remove();
          }, 3000);
        };
        const cancelBtn = container.querySelector('#prof-cancel-edit');
        if (cancelBtn) {
          cancelBtn.onclick = () => {
            editingPersonal = false;
            render();
          };
        }
      }
      return;
    }

    if (mode === 'career') {
      const editingCareerItem = editingCareerId
        ? profile.careerHistory.find((c) => c.id === editingCareerId) ?? null
        : null;

      const itemsHtml = profile.careerHistory
        .map(
          (item) => `<div class="flex items-start justify-between gap-4 rounded-xl border ${
            editingCareerId === item.id ? 'border-[#742B90] bg-[#F7F1FA]/40' : 'border-zinc-200 bg-white'
          } p-5">
            <div class="flex items-start gap-4">
              <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F7F1FA] text-[#742B90]">
                ${iconSvg('briefcase', 'h-5 w-5')}
              </div>
              <div>
                <div class="text-xs font-semibold text-[#742B90] tabular-nums">${escapeHtml(item.period)}</div>
                <h2 class="mt-0.5 text-base font-bold text-black">${escapeHtml(item.position)}</h2>
                <p class="mt-1 text-sm text-zinc-600">${escapeHtml(item.department)} · ${escapeHtml(item.school)}</p>
              </div>
            </div>
            ${
              isEmbed
                ? ''
                : `<div class="flex items-center gap-1 shrink-0">
              <button type="button" data-edit-career="${escapeHtml(item.id)}" aria-label="แก้ไขประวัติ ${escapeHtml(item.position)}" class="rounded-lg p-1.5 text-zinc-500 hover:bg-[#F7F1FA] hover:text-[#742B90]">
                ${iconSvg('pencil', 'h-4 w-4')}
              </button>
              <button type="button" data-del-career="${escapeHtml(item.id)}" aria-label="ลบประวัติ ${escapeHtml(item.position)}" class="rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600">
                ${iconSvg('trash-2', 'h-4 w-4')}
              </button>
            </div>`
            }
          </div>`
        )
        .join('');

      container.innerHTML = `<div class="space-y-6">
        <div class="border-b border-zinc-200 pb-4">
          <div class="text-xs font-semibold text-[#742B90]">PROFILE · ประวัติการทำงาน</div>
          <h1 class="mt-1 text-2xl font-bold text-black">ประวัติการปฏิบัติงานและรับราชการ · ${escapeHtml(profile.fullName)}</h1>
        </div>
        <div class="space-y-4">${itemsHtml}</div>
        ${
          isEmbed
            ? ''
            : `<form id="career-add-form" class="rounded-xl border ${
          editingCareerItem ? 'border-[#742B90]/40 bg-[#F7F1FA]/40' : 'border-zinc-200 bg-white'
        } p-5 space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-bold text-black">${
              editingCareerItem ? `แก้ไขประวัติการทำงาน: ${escapeHtml(editingCareerItem.position)}` : 'เพิ่มประวัติการทำงาน'
            }</h2>
            ${
              editingCareerItem
                ? `<button type="button" id="car-cancel-edit" class="text-xs font-semibold text-zinc-600 hover:text-black hover:underline">ยกเลิกการแก้ไข</button>`
                : ''
            }
          </div>
          <div class="grid gap-3 sm:grid-cols-4">
            <input id="car-period" type="text" aria-label="ช่วงปีที่ปฏิบัติงาน" value="${escapeHtml(editingCareerItem?.period ?? '')}" placeholder="ช่วงปี (เช่น พ.ศ. 2566–ปัจจุบัน)" class="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black" required />
            <input id="car-pos" type="text" aria-label="ตำแหน่งหรือวิทยฐานะ" value="${escapeHtml(editingCareerItem?.position ?? '')}" placeholder="ตำแหน่ง / วิทยฐานะ" class="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black" required />
            <input id="car-dept" type="text" aria-label="กลุ่มสาระการเรียนรู้หรือฝ่ายงาน" value="${escapeHtml(editingCareerItem?.department ?? '')}" placeholder="กลุ่มสาระฯ / ฝ่ายงาน" class="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black" />
            <div class="flex gap-2">
              <input id="car-school" type="text" aria-label="สถานศึกษา" value="${escapeHtml(editingCareerItem?.school ?? profile.schoolName)}" placeholder="สถานศึกษา" class="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black" />
              <button type="submit" class="inline-flex items-center gap-1 rounded-lg bg-[#742B90] px-4 py-2 text-xs font-semibold text-white hover:bg-[#581E6E] whitespace-nowrap">
                ${editingCareerItem ? iconSvg('save', 'h-4 w-4') : iconSvg('plus', 'h-4 w-4')}
                <span>${editingCareerItem ? 'บันทึก' : 'เพิ่ม'}</span>
              </button>
            </div>
          </div>
        </form>`
        }
      </div>`;

      const form = container.querySelector('#career-add-form');
      if (form) {
        form.onsubmit = (e) => {
          e.preventDefault();
          const period = container.querySelector('#car-period')?.value.trim() ?? '';
          const pos = container.querySelector('#car-pos')?.value.trim() ?? '';
          const dept = container.querySelector('#car-dept')?.value.trim() ?? '';
          const school = container.querySelector('#car-school')?.value.trim() ?? '';
          if (!period || !pos) return;
          if (editingCareerId) {
            const targetId = editingCareerId;
            editingCareerId = null;
            actions.updateProfile({
              ...profile,
              careerHistory: profile.careerHistory.map((item) =>
                item.id === targetId
                  ? {
                      ...item,
                      period,
                      position: pos,
                      department: dept || profile.subjectGroup,
                      school: school || profile.schoolName,
                    }
                  : item
              ),
            });
          } else {
            const nextItem = {
              id: `car-${Date.now()}`,
              period,
              position: pos,
              department: dept || profile.subjectGroup,
              school: school || profile.schoolName,
            };
            actions.updateProfile({
              ...profile,
              careerHistory: [nextItem, ...profile.careerHistory],
            });
          }
        };
      }

      container.querySelector('#car-cancel-edit')?.addEventListener('click', () => {
        editingCareerId = null;
        render();
      });

      container.querySelectorAll('[data-edit-career]').forEach((btn) => {
        btn.onclick = () => {
          editingCareerId = btn.dataset.editCareer ?? null;
          render();
        };
      });

      container.querySelectorAll('[data-del-career]').forEach((btn) => {
        btn.onclick = () => {
          const id = btn.dataset.delCareer;
          const target = profile.careerHistory.find((c) => c.id === id);
          if (!target) return;
          actions.openConfirm({
            title: 'ยืนยันการลบประวัติการทำงาน',
            description: `ต้องการลบรายการ "${target.position}" หรือไม่?`,
            onConfirm: () => {
              if (editingCareerId === target.id) editingCareerId = null;
              actions.updateProfile({
                ...profile,
                careerHistory: profile.careerHistory.filter((c) => c.id !== target.id),
              });
            },
          });
        };
      });
      return;
    }

    const editingSubjectItem = editingSubjectId
      ? profile.taughtSubjects.find((s) => s.id === editingSubjectId) ?? null
      : null;

    const subRowsHtml = profile.taughtSubjects
      .map(
        (sub) => `<tr class="${editingSubjectId === sub.id ? 'bg-[#F7F1FA]/50' : 'hover:bg-zinc-50'}">
          <td class="px-5 py-3.5 font-mono font-bold text-[#742B90]">${escapeHtml(sub.code)}</td>
          <td class="px-4 py-3.5 font-semibold text-black">
            <span class="inline-flex items-center gap-2">
              ${iconSvg('book-open', 'h-4 w-4 text-zinc-400')}
              <span>${escapeHtml(sub.name)}</span>
            </span>
          </td>
          <td class="px-4 py-3.5 text-zinc-700">${escapeHtml(sub.gradeLevel)}</td>
          <td class="px-4 py-3.5 text-right font-mono tabular-nums text-black">${sub.credits.toFixed(1)}</td>
          <td class="px-4 py-3.5 text-right font-mono tabular-nums text-black">${sub.hoursPerWeek}</td>
          <td class="px-4 py-3.5 text-xs text-zinc-600">${escapeHtml(sub.semester)}</td>
          ${
            isEmbed
              ? ''
              : `<td class="px-5 py-3.5 text-right whitespace-nowrap">
            <button type="button" data-edit-sub="${escapeHtml(sub.id)}" aria-label="แก้ไขรายวิชา ${escapeHtml(sub.name)}" class="mr-1 rounded-lg p-1.5 text-zinc-500 hover:bg-[#F7F1FA] hover:text-[#742B90]">
              ${iconSvg('pencil', 'h-4 w-4')}
            </button>
            <button type="button" data-del-sub="${escapeHtml(sub.id)}" aria-label="ลบรายวิชา ${escapeHtml(sub.name)}" class="rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600">
              ${iconSvg('trash-2', 'h-4 w-4')}
            </button>
          </td>`
          }
        </tr>`
      )
      .join('');

    container.innerHTML = `<div class="space-y-6">
      <div class="border-b border-zinc-200 pb-4">
        <div class="text-xs font-semibold text-[#742B90]">PROFILE · รายวิชาที่สอน</div>
        <h1 class="mt-1 text-2xl font-bold text-black">รายวิชาที่รับผิดชอบการสอน · ${escapeHtml(profile.fullName)}</h1>
      </div>
      <div class="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
        <table class="w-full text-left text-sm">
          <caption class="sr-only">รายวิชาที่รับผิดชอบการสอน</caption>
          <thead>
            <tr class="border-b border-zinc-200 bg-[#742B90] text-xs font-semibold text-white">
              <th scope="col" class="px-5 py-3">รหัสวิชา</th>
              <th scope="col" class="px-4 py-3">ชื่อรายวิชา</th>
              <th scope="col" class="px-4 py-3">ระดับชั้น</th>
              <th scope="col" class="px-4 py-3 text-right">หน่วยกิต</th>
              <th scope="col" class="px-4 py-3 text-right">ชม./สัปดาห์</th>
              <th scope="col" class="px-4 py-3">ภาคเรียน</th>
              ${isEmbed ? '' : '<th scope="col" class="px-5 py-3 text-right">จัดการ</th>'}
            </tr>
          </thead>
          <tbody class="divide-y divide-zinc-100">${subRowsHtml}</tbody>
        </table>
      </div>
      ${
        isEmbed
          ? ''
          : `<form id="sub-add-form" class="rounded-xl border ${
        editingSubjectItem ? 'border-[#742B90]/40 bg-[#F7F1FA]/40' : 'border-zinc-200 bg-white'
      } p-5 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold text-black">${
            editingSubjectItem
              ? `แก้ไขรายวิชา: ${escapeHtml(editingSubjectItem.code)} ${escapeHtml(editingSubjectItem.name)}`
              : 'เพิ่มรายวิชาที่สอน'
          }</h2>
          ${
            editingSubjectItem
              ? `<button type="button" id="sub-cancel-edit" class="text-xs font-semibold text-zinc-600 hover:text-black hover:underline">ยกเลิกการแก้ไข</button>`
              : ''
          }
        </div>
        <div class="grid gap-3 sm:grid-cols-6">
          <input id="sub-code" type="text" aria-label="รหัสวิชา" value="${escapeHtml(editingSubjectItem?.code ?? '')}" placeholder="รหัสวิชา (เช่น ส22107)" class="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black" required />
          <input id="sub-name" type="text" aria-label="ชื่อรายวิชา" value="${escapeHtml(editingSubjectItem?.name ?? '')}" placeholder="ชื่อรายวิชา" class="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black sm:col-span-2" required />
          <input id="sub-grade" type="text" aria-label="ระดับชั้นที่สอน" value="${escapeHtml(editingSubjectItem?.gradeLevel ?? '')}" placeholder="ระดับชั้น (เช่น ม.2/1–2/12)" class="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black" />
          <input id="sub-semester" type="text" aria-label="ภาคเรียนและปีการศึกษา" value="${escapeHtml(editingSubjectItem?.semester ?? 'ภาคเรียนที่ 2 / 2569')}" placeholder="ภาคเรียน" class="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black" />
          <div class="flex gap-2">
            <input id="sub-credits" type="number" step="0.5" min="0.5" value="${escapeHtml(editingSubjectItem?.credits ?? 1.0)}" aria-label="หน่วยกิต" class="w-16 rounded-lg border border-zinc-300 bg-white px-2 py-2 text-sm text-black tabular-nums" />
            <input id="sub-hours" type="number" min="1" value="${escapeHtml(editingSubjectItem?.hoursPerWeek ?? 2)}" aria-label="ชั่วโมงต่อสัปดาห์" class="w-16 rounded-lg border border-zinc-300 bg-white px-2 py-2 text-sm text-black tabular-nums" />
            <button type="submit" aria-label="${editingSubjectItem ? 'บันทึกการแก้ไขรายวิชา' : 'เพิ่มรายวิชา'}" class="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#742B90] px-3 py-2 text-xs font-semibold text-white hover:bg-[#581E6E] whitespace-nowrap">
              ${editingSubjectItem ? iconSvg('save', 'h-4 w-4') : iconSvg('plus', 'h-4 w-4')}
              <span>${editingSubjectItem ? 'บันทึก' : 'เพิ่ม'}</span>
            </button>
          </div>
        </div>
      </form>`
      }
    </div>`;

    const subForm = container.querySelector('#sub-add-form');
    if (subForm) {
      subForm.onsubmit = (e) => {
        e.preventDefault();
        const code = container.querySelector('#sub-code')?.value.trim() ?? '';
        const name = container.querySelector('#sub-name')?.value.trim() ?? '';
        const grade = container.querySelector('#sub-grade')?.value.trim() ?? '';
        const semester = container.querySelector('#sub-semester')?.value.trim() ?? '';
        const credits = Number(container.querySelector('#sub-credits')?.value) || 1.0;
        const hours = Number(container.querySelector('#sub-hours')?.value) || 2;
        if (!code || !name) return;
        if (editingSubjectId) {
          const targetId = editingSubjectId;
          editingSubjectId = null;
          actions.updateProfile({
            ...profile,
            taughtSubjects: profile.taughtSubjects.map((sub) =>
              sub.id === targetId
                ? {
                    ...sub,
                    code,
                    name,
                    gradeLevel: grade || 'ม.2',
                    credits,
                    hoursPerWeek: hours,
                    semester: semester || 'ภาคเรียนที่ 2 / 2569',
                  }
                : sub
            ),
          });
        } else {
          const nextSub = {
            id: `sub-${Date.now()}`,
            code,
            name,
            gradeLevel: grade || 'ม.2',
            credits,
            hoursPerWeek: hours,
            semester: semester || 'ภาคเรียนที่ 2 / 2569',
          };
          actions.updateProfile({
            ...profile,
            taughtSubjects: [...profile.taughtSubjects, nextSub],
          });
        }
      };
    }

    container.querySelector('#sub-cancel-edit')?.addEventListener('click', () => {
      editingSubjectId = null;
      render();
    });

    container.querySelectorAll('[data-edit-sub]').forEach((btn) => {
      btn.onclick = () => {
        editingSubjectId = btn.dataset.editSub ?? null;
        render();
      };
    });

    container.querySelectorAll('[data-del-sub]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.delSub;
        const target = profile.taughtSubjects.find((s) => s.id === id);
        if (!target) return;
        actions.openConfirm({
          title: 'ยืนยันการลบรายวิชา',
          description: `ต้องการลบรายวิชา "${target.code} ${target.name}" หรือไม่?`,
          onConfirm: () => {
            if (editingSubjectId === target.id) editingSubjectId = null;
            actions.updateProfile({
              ...profile,
              taughtSubjects: profile.taughtSubjects.filter((s) => s.id !== target.id),
            });
          },
        });
      };
    });
  };

  render();
}
