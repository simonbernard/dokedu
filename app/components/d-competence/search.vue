<script setup lang="ts">
import { CircleCheckIcon, CircleIcon } from "lucide-vue-next"
import type { DCompetence } from "~/types/models"

const emit = defineEmits(["toggle"])

interface Props {
  selected: string[]
}

defineProps<Props>()

const search = ref("")

const { data: competences } = useFetch("/api/competences", {
  params: {
    search: useDebounce(search, 100)
  }
})

function levels(competence: DCompetence) {
  const grades = Array.isArray(competence.grades) ? (competence.grades as number[]) : []
  if (grades.length === 0) return ""
  const first = grades[0]
  const last = grades[grades.length - 1]
  if (first === last) return `${first}`
  return `${first} - ${last}`
}
</script>

<template>
  <div class="flex h-[500px] w-full flex-col">
    <div class="w-full border-b border-neutral-200">
      <input
        type="text"
        name="search"
        id="search"
        class="w-full border-none px-4 py-2 pb-1.5 text-sm outline-none focus:border-neutral-300 focus:ring-0 focus:outline-0"
        placeholder="Suche..."
        v-model="search"
      />
    </div>
    <div class="flex-1 divide-y divide-neutral-200 overflow-auto">
      <div
        v-for="competence in competences"
        :key="competence.id"
        class="flex cursor-default items-start justify-between gap-2 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
        @click="emit('toggle', competence)"
      >
        <div class="flex items-start gap-1.5">
          <CircleCheckIcon v-if="selected.includes(competence.id)" class="mt-0.5 size-4 text-blue-600" />
          <CircleIcon v-else class="mt-0.5 size-4 text-neutral-400" />
          <div class="flex-1">{{ competence.name }}</div>
        </div>
        <div class="cursor-default whitespace-nowrap text-neutral-500">
          {{ levels(competence) }}
        </div>
      </div>
      <div v-show="!competences || competences.length === 0" class="px-4 py-2">
        <div class="text-sm text-neutral-500">Keine Fächer...</div>
      </div>
    </div>
  </div>
</template>
