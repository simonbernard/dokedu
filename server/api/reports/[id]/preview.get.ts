import { organisations, reports } from "~~/server/database/schema"
import { de } from "date-fns/locale"
import { formatDate } from "date-fns"
import { z } from "zod"
import sharp from "sharp"
import { competences, userCompetences } from "~~/server/database/schema"
import { colors } from "~~/packages/report_generation/utils/color.json"
import { and, eq, inArray, isNull, desc, gte, lte } from "drizzle-orm"
import { typstRenderTemplate } from "~~/server/utils/typst"

const querySchema = z.object({
  updatedAt: z.coerce.date().optional()
})

// Helper function to get hex color from color name and shade
function getHexColor(colorName: string, shade: keyof typeof colors): string {
  const colorShade = colors[shade]
  return colorShade[colorName as keyof typeof colorShade] || colorShade.blue
}

export default defineEventHandler(async (event) => {
  const { user, secure } = await requireUserSession(event)
  if (!secure) throw createError({ statusCode: 401, message: "Unauthorized" })

  const id = getRouterParam(event, "id")
  if (!id) throw createError({ statusCode: 404, message: "Not found" })

  const school = await useDrizzle().query.organisations.findFirst({
    where: and(eq(organisations.id, secure.organisationId))
  })

  const report = await useDrizzle().query.reports.findFirst({
    with: {
      student: true
    },
    where: and(eq(reports.id, id), eq(reports.organisationId, secure.organisationId))
  })
  if (!report) throw createError({ statusCode: 404, message: "Not found" })

  // Fetch competences data if selected in report
  let competencesData: any[] = []
  const selectedCompetenceIds = (report.content as any)?.competences || []

  if (selectedCompetenceIds.length > 0) {
    const selectedCompetences = await useDrizzle()
      .select()
      .from(competences)
      .where(and(inArray(competences.id, selectedCompetenceIds), eq(competences.organisationId, secure.organisationId), isNull(competences.deletedAt)))

    // Fetch latest subject levels for this student
    // Build the where conditions
    const whereConditions = [
      eq(userCompetences.userId, report.studentId),
      isNull(userCompetences.deletedAt),
      eq(userCompetences.organisationId, secure.organisationId)
    ]

    // Apply optional date filtering if enabled
    const reportContentTyped = report.content as any
    if (reportContentTyped?.enableDateFilter && reportContentTyped?.startDate && reportContentTyped?.endDate) {
      const filterStart = new Date(reportContentTyped.startDate)
      const filterEnd = new Date(reportContentTyped.endDate)
      // Make it end of day
      filterEnd.setHours(23, 59, 59, 999)

      whereConditions.push(gte(userCompetences.createdAt, filterStart))
      whereConditions.push(lte(userCompetences.createdAt, filterEnd))
    }

    const userCompetenceLevels = await useDrizzle()
      .select({
        competenceId: userCompetences.competenceId,
        level: userCompetences.level,
        createdAt: userCompetences.createdAt
      })
      .from(userCompetences)
      .where(and(...whereConditions))
      .orderBy(desc(userCompetences.createdAt))

    // Create a map of competenceId to latest level
    const competenceLevels = new Map<string, number>()
    const processedCompetences = new Set<string>()

    userCompetenceLevels.forEach((uc) => {
      if (!processedCompetences.has(uc.competenceId)) {
        competenceLevels.set(uc.competenceId, uc.level)
        processedCompetences.add(uc.competenceId)
      }
    })

    const subjects = selectedCompetences
      .filter((comp) => comp.competenceType === "subject" || !comp.competenceId)
      .map((subject) => {
        const rawLevel = competenceLevels.get(subject.id)
        const level = rawLevel && rawLevel >= 1 && rawLevel <= 6 ? rawLevel : 0
        if (reportContentTyped?.onlyLearnedCompetences && level === 0) {
          return null
        }

        const gradeNames: Record<number, string> = {
          1: "sehr gut",
          2: "gut",
          3: "befriedigend",
          4: "ausreichend",
          5: "mangelhaft",
          6: "ungenügend"
        }

        return {
          id: subject.id,
          name: subject.name,
          color: getHexColor(subject.color || "blue", "100"),
          color200: getHexColor(subject.color || "blue", "200"),
          color900: getHexColor(subject.color || "blue", "900"),
          competences: [
            {
              id: subject.id,
              name: level > 0 ? gradeNames[level] : "ohne Note",
              level,
              grade_text: level > 0 ? String(level) : "–",
              type: "competence"
            }
          ]
        }
      })
      .filter((subject) => subject !== null)
      .sort((a, b) => a.name.localeCompare(b.name))

    competencesData = subjects
  }

  // Fetch organization logo from storage if it exists
  let processedLogo: Buffer | undefined
  if (school?.logoFileId) {
    const logoBuffer = toBuffer(await useStorage("files").getItemRaw(school.logoFileId))
    if (logoBuffer) {
      processedLogo = await sharp(logoBuffer)
        .resize(512, 512, {
          fit: "contain",
          background: { r: 255, g: 255, b: 255, alpha: 0 }
        })
        .png()
        .toBuffer()
    }
  }

  // Prepare the template content
  const templateContent = competencesData.length > 0 ? TEMPLATE + "\n\n" + TEMPLATE_COMPETENCES : TEMPLATE

  // Prepare the data
  const reportContentTyped2 = report?.content as any
  const templateData = {
    student_first_name: report?.student.firstName,
    student_last_name: report?.student.lastName,
    student_birthday: report?.student.studentBirthday,
    student_birthplace: report?.student.studentBirthplace,
    student_grade: report?.student.studentGrade,
    student_birth_date: report?.student.studentBirthday ? formatDate(report.student.studentBirthday, "dd. MMMM yyyy", { locale: de }) : "N/A",
    student_birth_place: report?.student.studentBirthplace ?? "N/A",
    school_year: (report?.content as any)?.schoolYear ?? "N/A",
    student_class: report?.student.studentGrade,
    description: (report?.content as any)?.introduction ?? "N/A",
    school_name: school?.name ?? "N/A",
    school_subtitle: school?.subtitle ?? "",
    has_logo: !!processedLogo,
    show_cover_page: reportContentTyped2?.showCoverPage ?? true,
    show_grades: reportContentTyped2?.showGrades ?? true,
    competences: competencesData
  }

  // Render the PDF using the utility function
  const pdfBuffer = await typstRenderTemplate(templateContent, templateData, {
    logo: processedLogo
  })

  setHeader(event, "Content-Type", "application/pdf")
  return new Response(pdfBuffer)
})

const TEMPLATE = `#let data = json("data.json")

#let first_name = data.student_first_name
//#let middle_name = data.student_middle_name
#let last_name = data.student_last_name

#let full_name = ""

#let full_name = first_name + " " + last_name

// #if data.student_middle_name == "" {
//   full_name = first_name + " " + last_name
// } else {
//   full_name = first_name + " " + middle_name + " " + last_name
// }

#let school_year = data.school_year
#let student_class = data.student_grade
#let birth_date = data.student_birth_date
#let birth_place = data.student_birth_place

#set text(font: "Inter", lang: "de")

#set page(
paper: "a4",
margin: (
  top: 1.5cm,
  bottom: 1.5cm,
  x: 1.5cm,
),
  footer: context [
    #set text(size: 8pt)
    #grid(
      columns: (1fr, auto),
      align: left,
      [
        Lernstandsbericht für #full_name
      ],
      [
   
        #align(right, [Seite #counter(page).display("1 von 1", both: true)])
      ],
    )
  ]
)

#if data.show_cover_page [
  #v(10%)


  #if data.has_logo {
    align(center, image("logo.png", width: 25%))
  }

  #v(1em)

  #align(center, text(size: 16pt, weight: "medium", data.school_name))

  #if data.school_subtitle != "" [
    #align(center, text(size: 12pt, weight: "regular", data.school_subtitle))
  ]

  #show heading: set block(above: 1.3em, below: 0.9em)

  #align(center, text(size: 20pt, weight: "medium", heading(upper("Lernstandsbericht"))))

  // Remove deprecated syntax - just use set par directly
  #set par(spacing: 1em)

  #grid(
    columns: (1fr, 1fr),
    align: center,
    [Schuljahr #school_year],
    [Jahrgang #student_class],
  )

  \

  #align(center, text(size: 14pt, weight: "bold", full_name))

  #align(center, text(size: 10pt, weight: "regular", [
      geboren am #birth_date in #birth_place
  ]))

  \

  #pagebreak()
]

// Remove deprecated show par: set block syntax
#set par(spacing: 1.25em)
#set text(size: 11pt)
#set par(justify: true)



#if data.description != "N/A" and data.description != "" [
  #pagebreak()

  #data.description
]
`

const TEMPLATE_COMPETENCES = `
#set text(size: 9pt)

#let count = counter("count")
#let n = 0

#for subject in data.competences [
  #count.step()

  #if data.show_grades [
    #table(
      columns: (1fr, auto),
      inset: 6pt,
      fill: (_, row) => if calc.even(row) { rgb(subject.color) } else { white },
      stroke: rgb(subject.color200),
      align: horizon,
      text(size: 9pt + 2pt, fill: rgb(subject.color900), [*#subject.name*]), text(size: 9pt + 2pt, fill: rgb(subject.color900),[*Note*]),
      ..subject.competences.map(row => (
        text(fill: rgb(subject.color900),[#row.name]),
        align(center, text(size: 12pt, weight: "medium", fill: rgb(subject.color900), [#row.grade_text])),
        )
      ).flatten(),
    )
  ] else [
    #block(
      width: 100%,
      inset: 8pt,
      fill: rgb(subject.color),
      stroke: rgb(subject.color200),
      text(size: 11pt, fill: rgb(subject.color900), [*#subject.name*])
    )
  ]

  #context [
      #if data.competences.len() > count.get().first() [
        #pagebreak()
    ]
  ]
]`
