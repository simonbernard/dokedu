<script setup lang="ts">
const search = ref("")

const { user } = useUserSession()
const canEditCatalog = computed(() => user.value?.role === "admin" || user.value?.role === "owner")

const { data: subjects } = await useFetch("/api/competences", {
  params: {
    search: search
  }
})
</script>

<template>
  <DPage>
    <DHeader>
      <DHeaderTitle>Fächer</DHeaderTitle>
      <DInputSearch v-model="search" />
    </DHeader>

    <div class="block min-h-0 px-4 pt-2.5">
      <div class="grid grid-cols-2 items-center justify-between gap-4 border-b border-neutral-200 px-2 pb-2" :style="{ gridTemplateColumns: '1fr 110px' }">
        <div class="border-r border-neutral-200 text-sm font-medium text-neutral-900">Name</div>
        <div class="border-r border-neutral-200 text-sm font-medium text-neutral-900">Klassenstufen</div>
      </div>
    </div>

    <DPageContent>
      <div
        v-if="!search && (!subjects || subjects.length === 0)"
        class="flex flex-col items-start gap-3 rounded-md border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600"
      >
        <p>Noch keine Fächer. Admins legen sie unter Einstellungen → Fächer an.</p>
        <DButton v-if="canEditCatalog" to="/settings/competences">Fächer bearbeiten</DButton>
      </div>

      <div
        v-for="subject in subjects"
        :key="subject.id"
        class="grid grid-cols-2 items-center justify-between gap-4 rounded px-2 py-2"
        :style="{ gridTemplateColumns: '1fr 110px' }"
      >
        <div class="line-clamp-1 text-sm text-neutral-700">
          <DTag class="w-fit" :color="subject.color ? subject.color : 'gray'">{{ subject.name }}</DTag>
        </div>
        <div class="line-clamp-1 text-right text-sm text-neutral-700">
          <template v-if="subject.grades"> {{ subject.grades[0] }} - {{ subject.grades[subject.grades.length - 1] }} </template>
        </div>
      </div>
    </DPageContent>
  </DPage>
</template>
