export const SCHEDULE_DAYS = [
  'จันทร์',
  'อังคาร',
  'พุธ',
  'พฤหัสบดี',
  'ศุกร์',
];

export const SCHEDULE_PERIODS = [
  { num: 0, time: '07:40–08:35' },
  { num: 1, time: '08:35–09:30' },
  { num: 2, time: '09:30–10:25' },
  { num: 3, time: '10:25–11:20' },
  { num: 4, time: '11:20–12:15' },
  { num: 5, time: '12:15–13:10' },
  { num: 6, time: '13:10–14:05' },
  { num: 7, time: '14:05–15:00' },
  { num: 8, time: '15:00–15:55' },
];

export function getScheduleSlot(schedule, day, period) {
  return schedule.find((s) => s.day === day && s.period === period);
}

const WEEKDAYS = SCHEDULE_DAYS;

export function buildBriefScheduleRows(schedule, maxRows = 9) {
  const sorted = [...schedule].sort((a, b) => a.period - b.period);
  const timeOrder = [];
  const rowMap = new Map();

  for (const slot of sorted) {
    if (!WEEKDAYS.includes(slot.day)) continue;
    const key = slot.timeRange.trim();
    if (!key) continue;
    if (!rowMap.has(key)) {
      timeOrder.push(key);
      rowMap.set(key, {
        period: slot.period,
        timeSlot: key,
        days: {
          จันทร์: null,
          อังคาร: null,
          พุธ: null,
          พฤหัสบดี: null,
          ศุกร์: null,
        },
      });
    }
    const row = rowMap.get(key);
    const subjectCode = slot.subjectCode?.trim() || slot.subjectName?.trim() || '-';
    row.days[slot.day] = {
      subjectCode,
      classroom: slot.classroom?.trim() || '',
      room: slot.room?.trim() || '',
      isActivity: slot.isActivity,
    };
  }

  return timeOrder.slice(0, maxRows).map((t) => rowMap.get(t));
}

export function collectHomeActivityPhotos(topics, maxItems = 5) {
  const seenUrls = new Set();
  const results = [];

  for (const topic of topics) {
    for (const att of topic.attachments) {
      if (att.kind !== 'image' || !att.url || seenUrls.has(att.url)) continue;
      seenUrls.add(att.url);
      results.push({
        id: att.id,
        url: att.url,
        caption: att.caption || att.name || topic.menuTitle,
        topicId: topic.id,
        topicTitle: topic.menuTitle,
      });
      if (results.length >= maxItems) {
        return results;
      }
    }
  }

  return results;
}
