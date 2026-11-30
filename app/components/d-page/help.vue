<script setup lang="ts">
import { CircleHelpIcon, XIcon } from "lucide-vue-next"

const route = useRoute()
const open = useSessionStorage("help-panel-open", false)
const help = computed(() => pageHelpFor(route.path))
</script>

<template>
  <div>
    <button
      v-if="!open"
      type="button"
      class="fixed top-24 right-0 z-30 flex items-center gap-1.5 rounded-l-md border border-r-0 border-neutral-200 bg-white px-2 py-1.5 text-sm text-neutral-600 shadow-sm hover:bg-neutral-50"
      aria-expanded="false"
      aria-controls="dokedu-help-panel"
      @click="open = true"
    >
      <CircleHelpIcon class="size-4" />
      <span>Hilfe</span>
    </button>

    <aside
      v-else
      id="dokedu-help-panel"
      class="fixed inset-y-0 right-0 z-30 flex w-[min(100%,20rem)] flex-col border-l border-neutral-200 bg-neutral-50 shadow-lg"
      aria-label="Seitenhilfe"
    >
      <header class="flex items-start justify-between gap-2 border-b border-neutral-200 px-4 py-3">
        <div>
          <div class="text-xs font-medium tracking-wide text-neutral-500 uppercase">Hilfe</div>
          <h2 class="text-base font-medium text-neutral-900">{{ help.title }}</h2>
        </div>
        <DButton :icon-left="XIcon" variant="secondary" aria-label="Hilfe schließen" @click="open = false" />
      </header>

      <div class="flex-1 overflow-y-auto px-4 py-3 text-sm text-neutral-700">
        <p class="mb-3 leading-relaxed">{{ help.lead }}</p>
        <ul v-if="help.items?.length" class="mb-3 list-disc space-y-1.5 pl-4 leading-relaxed">
          <li v-for="item in help.items" :key="item">{{ item }}</li>
        </ul>
        <p v-if="help.hint" class="rounded-md bg-amber-50 px-2.5 py-2 text-xs leading-relaxed text-amber-900">
          {{ help.hint }}
        </p>
      </div>
    </aside>
  </div>
</template>
