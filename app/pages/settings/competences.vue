<script setup lang="ts">
import { PlusIcon, PencilIcon, Trash2Icon } from "lucide-vue-next"
import type { DCompetence } from "~/types/models"

definePageMeta({
  layout: "settings"
})

const { user } = useUserSession()
const canEdit = computed(() => user.value?.role === "admin" || user.value?.role === "owner")

const { data: items, refresh } = await useFetch("/api/competences")

const colors = useTailwindColors().map((c) => ({ value: c.key, display: c.title }))

const showForm = ref(false)
const formMode = ref<"create" | "edit">("create")
const formName = ref("")
const formColor = ref("blue")
const formGradeFrom = ref(1)
const formGradeTo = ref(13)
const editing = ref<DCompetence | null>(null)
const formError = ref("")
const isSaving = ref(false)

function gradesFromRange(from: number, to: number) {
  const start = Math.min(from, to)
  const end = Math.max(from, to)
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
}

function openCreate() {
  formMode.value = "create"
  formName.value = ""
  formColor.value = "blue"
  formGradeFrom.value = 1
  formGradeTo.value = 13
  editing.value = null
  formError.value = ""
  showForm.value = true
}

function openEdit(item: DCompetence) {
  formMode.value = "edit"
  formName.value = item.name
  formColor.value = item.color || "blue"
  const grades = Array.isArray(item.grades) ? (item.grades as number[]) : [1, 13]
  formGradeFrom.value = grades[0] ?? 1
  formGradeTo.value = grades[grades.length - 1] ?? 13
  editing.value = item
  formError.value = ""
  showForm.value = true
}

const formTitle = computed(() => (formMode.value === "create" ? "Fach anlegen" : "Fach bearbeiten"))

async function saveForm() {
  if (!formName.value.trim()) {
    formError.value = "Name fehlt."
    return
  }
  isSaving.value = true
  formError.value = ""
  try {
    const grades = gradesFromRange(Number(formGradeFrom.value), Number(formGradeTo.value))
    if (formMode.value === "create") {
      await $fetch("/api/competences", {
        method: "POST",
        body: {
          name: formName.value.trim(),
          competenceType: "subject",
          color: formColor.value,
          grades
        }
      })
    } else if (editing.value) {
      await $fetch(`/api/competences/${editing.value.id}`, {
        method: "PUT",
        body: {
          name: formName.value.trim(),
          color: formColor.value,
          grades
        }
      })
    }
    showForm.value = false
    await refresh()
  } catch (error: any) {
    formError.value = error?.statusCode === 403 ? "Nur Admins dürfen Fächer ändern." : "Speichern fehlgeschlagen."
  } finally {
    isSaving.value = false
  }
}

const deleteTarget = ref<DCompetence | null>(null)

async function confirmDelete() {
  if (!deleteTarget.value) return
  try {
    await $fetch(`/api/competences/${deleteTarget.value.id}`, { method: "DELETE" })
    deleteTarget.value = null
    await refresh()
  } catch (error) {
    console.error(error)
  }
}
</script>

<template>
  <DPage>
    <DHeader>
      <DHeaderTitle>Fächer</DHeaderTitle>
      <template #right>
        <DButton v-if="canEdit" :icon-left="PlusIcon" @click="openCreate">Fach anlegen</DButton>
      </template>
    </DHeader>

    <DPageContent>
      <div v-if="!canEdit" class="mb-4 rounded-md bg-neutral-50 px-3 py-2 text-sm text-neutral-600">Nur Admins können Fächer ändern.</div>

      <div v-for="item in items" :key="item.id" class="flex items-center justify-between gap-3 rounded px-2 py-2 hover:bg-neutral-100">
        <button class="flex min-w-0 flex-1 items-center gap-2 text-left" @click="canEdit && openEdit(item)">
          <DTag class="w-fit" :color="item.color ? item.color : 'gray'">{{ item.name }}</DTag>
        </button>
        <div v-if="canEdit" class="flex shrink-0 items-center gap-1">
          <DButton variant="secondary" class="!p-1" :icon-left="PencilIcon" @click="openEdit(item)" />
          <DButton variant="danger-light" class="!p-1" :icon-left="Trash2Icon" @click="deleteTarget = item" />
        </div>
      </div>

      <div v-if="!items || items.length === 0" class="py-8 text-center text-sm text-neutral-500">Noch keine Fächer. Lege hier den Katalog an — er startet leer.</div>
    </DPageContent>
  </DPage>

  <DModal v-if="showForm" :titel="formTitle" :confirm-text="isSaving ? 'Speichern...' : 'Speichern'" @close="showForm = false" @confirm="saveForm">
    <div class="flex flex-col gap-3 p-4">
      <div class="flex flex-col gap-1">
        <DLabel>Name</DLabel>
        <DInput v-model="formName" />
      </div>
      <div class="flex flex-col gap-1">
        <DLabel>Farbe</DLabel>
        <DSelect v-model="formColor" :options="colors" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div class="flex flex-col gap-1">
          <DLabel>Klassenstufe von</DLabel>
          <DInput v-model="formGradeFrom" type="number" />
        </div>
        <div class="flex flex-col gap-1">
          <DLabel>bis</DLabel>
          <DInput v-model="formGradeTo" type="number" />
        </div>
      </div>
      <p v-if="formError" class="text-sm text-red-700">{{ formError }}</p>
    </div>
  </DModal>

  <DModal v-if="deleteTarget" titel="Löschen" confirm-text="Löschen" @close="deleteTarget = null" @confirm="confirmDelete">
    <div class="p-4 text-sm text-neutral-600">{{ deleteTarget.name }} wird archiviert. Bereits gesetzte Noten in Einträgen bleiben erhalten.</div>
  </DModal>
</template>
