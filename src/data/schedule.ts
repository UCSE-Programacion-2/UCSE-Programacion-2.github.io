import rawSchedule from './cronograma-2027-scraped.json';

export interface RawClassItem {
  fecha: string;
  tema: string;
  urlClase: string | null;
  subtemas: string[];
  hitoPI: string | null;
  urlHitoPI: string | null;
}

export type ScheduleFilter =
  | 'all'
  | 'mod-1'
  | 'mod-2'
  | 'mod-3'
  | 'mod-4'
  | 'exam'
  | 'sprint'
  | 'holiday';

export interface ScheduleEntry extends RawClassItem {
  dayName: string;
  modKey: 'mod-1' | 'mod-2' | 'mod-3' | 'mod-4';
  category: 'mod-1' | 'mod-2' | 'mod-3' | 'mod-4' | 'exam' | 'holiday';
  hasSprint: boolean;
  badgeClass: string;
  tagText: string;
  searchBlob: string;
}

export const VALID_FILTERS: readonly ScheduleFilter[] = [
  'all',
  'mod-1',
  'mod-2',
  'mod-3',
  'mod-4',
  'exam',
  'sprint',
  'holiday',
] as const;

const DAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

function classifyEntry(item: RawClassItem): ScheduleEntry {
  const [dd, mm] = item.fecha.split('/').map(Number);
  const dateObj = new Date(2027, mm - 1, dd);
  const dayName = DAYS_ES[dateObj.getDay()];
  const lower = item.tema.toLowerCase();

  const isHoliday =
    lower.includes('jueves santo') ||
    lower.includes('fundación de san salvador') ||
    lower.includes('guemes') ||
    lower.includes('mesas de exámenes') ||
    lower.includes('receso de invierno') ||
    lower.includes('san martín') ||
    lower.includes('éxodo jujeño') ||
    lower.includes('virgen del rosario') ||
    lower.includes('día de la raza');

  const isConsultation = lower.includes('consulta');

  const isExam =
    !isConsultation &&
    (lower.includes('evaluación') ||
      lower.includes('recuperación') ||
      lower.includes('recuperatorio') ||
      lower.includes('demo day'));

  // Determinar módulo cronológico
  const monthDay = mm * 100 + dd;
  let modKey: ScheduleEntry['modKey'] = 'mod-1';
  let modLabel = 'Módulo 1';
  if (monthDay >= 513 && monthDay <= 701) {
    modKey = 'mod-2';
    modLabel = 'Módulo 2';
  } else if (monthDay >= 802 && monthDay <= 906) {
    modKey = 'mod-3';
    modLabel = 'Módulo 3';
  } else if (monthDay >= 909) {
    modKey = 'mod-4';
    modLabel = 'Módulo 4';
  }

  let badgeClass = `badge-${modKey}`;
  let category: ScheduleEntry['category'] = modKey;
  let tagText = modLabel;

  if (isExam) {
    badgeClass = 'badge-exam';
    category = 'exam';
    tagText = lower.includes('demo day') ? 'Demo Day' : 'Evaluación';
  } else if (isHoliday) {
    badgeClass = 'badge-holiday';
    category = 'holiday';
    if (lower.includes('mesas de exámenes')) {
      tagText = 'Mesas de Julio (05/07–17/07)';
    } else if (lower.includes('receso')) {
      tagText = 'Receso Invernal (19/07–31/07)';
    } else {
      tagText = 'Feriado';
    }
  }

  return {
    ...item,
    dayName,
    modKey,
    category,
    hasSprint: Boolean(item.hitoPI),
    badgeClass,
    tagText,
    searchBlob: [item.fecha, item.tema, item.hitoPI || '', ...(item.subtemas || [])].join(' ').toLowerCase(),
  };
}

export const SCHEDULE_ITEMS: ScheduleEntry[] = (rawSchedule as RawClassItem[]).map(classifyEntry);

export const SCHEDULE_COUNTS: Record<ScheduleFilter, number> = {
  all: SCHEDULE_ITEMS.length,
  'mod-1': SCHEDULE_ITEMS.filter((r) => r.modKey === 'mod-1' && r.category !== 'holiday').length,
  'mod-2': SCHEDULE_ITEMS.filter((r) => r.modKey === 'mod-2' && r.category !== 'holiday').length,
  'mod-3': SCHEDULE_ITEMS.filter((r) => r.modKey === 'mod-3' && r.category !== 'holiday').length,
  'mod-4': SCHEDULE_ITEMS.filter((r) => r.modKey === 'mod-4' && r.category !== 'holiday').length,
  exam: SCHEDULE_ITEMS.filter((r) => r.category === 'exam').length,
  sprint: SCHEDULE_ITEMS.filter((r) => r.hasSprint).length,
  holiday: SCHEDULE_ITEMS.filter((r) => r.category === 'holiday').length,
};
