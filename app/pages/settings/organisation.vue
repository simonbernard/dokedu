<script setup lang="ts">
import { UploadIcon, SaveIcon } from "lucide-vue-next"

definePageMeta({
  layout: "settings"
})

const { data: organisation, refresh } = await useFetch("/api/organisation")

// Track the original name to detect changes
const originalName = ref(organisation.value?.name || "")
const organisationName = ref(organisation.value?.name || "")
const originalSubtitle = ref(organisation.value?.subtitle || "")
const organisationSubtitle = ref(organisation.value?.subtitle || "")
const isSaving = ref(false)

const hasChanges = computed(() => {
  return organisationName.value !== originalName.value || organisationSubtitle.value !== originalSubtitle.value
})

// Save function to update the organisation name
async function saveOrganisation() {
  isSaving.value = true

  try {
    await $fetch("/api/organisation", {
      method: "PATCH",
      body: {
        name: organisationName.value,
        subtitle: organisationSubtitle.value
      }
    })

    originalName.value = organisationName.value
    originalSubtitle.value = organisationSubtitle.value

    // Show success message (you can add a toast/notification here if you have one)
    await refresh()
  } catch (error) {
    console.error("Failed to save organisation:", error)
    // Reset to original name on error
    organisationName.value = originalName.value
    organisationSubtitle.value = originalSubtitle.value
  } finally {
    isSaving.value = false
  }
}

// Update local state when organisation data changes
watch(
  () => organisation.value,
  (org) => {
    if (!org) return
    organisationName.value = org.name || ""
    originalName.value = org.name || ""
    organisationSubtitle.value = org.subtitle || ""
    originalSubtitle.value = org.subtitle || ""
  }
)

const isUploading = ref(false)
const uploadError = ref("")
const logoBroken = ref(false)

const { open, reset, onChange } = useFileDialog({
  accept: "image/png,image/jpeg,image/webp,image/gif",
  directory: false
})

async function uploadLogo() {
  uploadError.value = ""
  open()
}

onChange(async (files) => {
  if (!files || files.length !== 1) return

  const file = files[0]
  const formData = new FormData()
  formData.append("file", file)

  isUploading.value = true
  uploadError.value = ""
  try {
    await $fetch("/api/organisation/logo", {
      method: "POST",
      body: formData
    })
    logoBroken.value = false
    await refresh()
  } catch (error: any) {
    console.error("Failed to upload logo:", error)
    uploadError.value =
      error?.statusCode === 403 ? "Nur Admins dürfen das Logo ändern." : error?.data?.message || "Logo konnte nicht hochgeladen werden."
  } finally {
    reset()
    isUploading.value = false
  }
})
</script>

<template>
  <DPage>
    <DHeader>
      <DHeaderTitle>Organisation</DHeaderTitle>
    </DHeader>

    <DPageContent>
      <div v-if="organisation" class="flex flex-col gap-4">
        <div class="flex flex-col gap-2">
          <DLabel>Name</DLabel>
          <DInput v-model="organisationName" />
        </div>
        <div class="flex flex-col gap-2">
          <DLabel>Untertitel (Bericht-Deckblatt)</DLabel>
          <DInput v-model="organisationSubtitle" placeholder="z. B. Ersatzschule in freier Trägerschaft" />
        </div>
        <div class="flex gap-2">
          <DButton :icon-left="SaveIcon" :disabled="!hasChanges || isSaving" @click="saveOrganisation">
            {{ isSaving ? "Speichern..." : "Speichern" }}
          </DButton>
        </div>
        <div v-if="organisation.logo && !logoBroken">
          <img
            class="size-36 rounded-md border border-neutral-200 bg-white object-contain"
            :src="`/api/organisation/logo?v=${organisation.logo}`"
            alt="Logo"
            @error="logoBroken = true"
          />
        </div>
        <p v-else-if="organisation.logo && logoBroken" class="text-sm text-red-700">
          Logo ist hinterlegt, konnte aber nicht geladen werden. Bitte erneut hochladen.
        </p>
        <p v-if="uploadError" class="text-sm text-red-700">{{ uploadError }}</p>
        <div>
          <DButton :icon-left="UploadIcon" :disabled="isUploading" @click="uploadLogo">
            {{ isUploading ? "Wird hochgeladen..." : organisation.logo ? "Logo ersetzen" : "Logo hochladen" }}
          </DButton>
        </div>
      </div>
    </DPageContent>
  </DPage>
</template>
