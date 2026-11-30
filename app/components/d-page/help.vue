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
      class="fixed right-4 bottom-4 z-30 flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white py-2 pr-3.5 pl-3 text-sm text-neutral-700 shadow-md hover:bg-neutral-50"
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
      class="fixed inset-y-0 right-0 z-30 flex w-[min(100%,22rem)] flex-col border-l border-neutral-200 bg-neutral-50 shadow-lg"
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
        <p class="mb-4 leading-relaxed">{{ help.lead }}</p>

        <section v-for="section in help.sections" :key="section.heading" class="mb-4">
          <h3 class="mb-1.5 text-xs font-semibold tracking-wide text-neutral-500 uppercase">{{ section.heading }}</h3>
          <ul class="list-disc space-y-1.5 pl-4 leading-relaxed">
            <li v-for="item in section.items" :key="item">{{ item }}</li>
          </ul>
        </section>

        <p v-if="help.hint" class="rounded-md bg-amber-50 px-2.5 py-2 text-xs leading-relaxed text-amber-900">
          {{ help.hint }}
        </p>
      </div>
    </aside>
  </div>
</template>
