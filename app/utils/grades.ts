export const GRADE_VALUES = [1, 2, 3, 4, 5, 6] as const

export type Grade = (typeof GRADE_VALUES)[number]

export const GRADE_LABELS: Record<Grade, string> = {
  1: "sehr gut",
  2: "gut",
  3: "befriedigend",
  4: "ausreichend",
  5: "mangelhaft",
  6: "ungenügend"
}

const GRADE_TEXT_COLORS: Record<Grade, string> = {
  1: "text-green-700",
  2: "text-emerald-700",
  3: "text-lime-700",
  4: "text-amber-700",
  5: "text-orange-700",
  6: "text-red-700"
}

export function isGrade(value: number | null | undefined): value is Grade {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5 || value === 6
}

export function gradeLabel(level: number | null | undefined) {
  if (!isGrade(level)) return "–"
  return String(level)
}

export function gradeTitle(level: number | null | undefined) {
  if (!isGrade(level)) return "keine Note"
  return `${level} (${GRADE_LABELS[level]})`
}

export function gradeTextClass(level: number | null | undefined) {
  if (!isGrade(level)) return "text-neutral-400"
  return GRADE_TEXT_COLORS[level]
}

export function nextGrade(level: number | null | undefined): Grade {
  if (!isGrade(level) || level >= 6) return 1
  return (level + 1) as Grade
}

export const DEFAULT_ENTRY_GRADE: Grade = 4
