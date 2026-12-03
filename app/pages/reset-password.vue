<script setup lang="ts">
definePageMeta({
  layout: false
})

const route = useRoute()

const token = computed(() => {
  const value = route.query.token
  if (Array.isArray(value)) return String(value[0] || "").trim()
  return typeof value === "string" ? value.trim() : ""
})

const password = ref("")
const loading = ref(false)
const success = ref(false)
const errorMsg = ref("")

function errorFromFetch(error: unknown) {
  const e = error as { statusCode?: number; status?: number; data?: { message?: string } }
  const code = e.statusCode ?? e.status
  if (code === 429) return "Es wurden zu viele Anfragen gestellt. Bitte versuche es später noch einmal."
  if (typeof e.data?.message === "string" && e.data.message) return e.data.message
  return "Ein unbekannter Fehler ist aufgetreten. Bitte versuche es später noch einmal."
}

async function requestPasswordReset() {
  errorMsg.value = ""
  if (!token.value) {
    errorMsg.value = "Der Link zum Zurücksetzen ist ungültig. Fordere bitte einen neuen an."
    return
  }
  if (password.value.length < 8) {
    errorMsg.value = "Das Passwort muss mindestens 8 Zeichen haben."
    return
  }

  loading.value = true
  try {
    await $fetch("/api/reset-password", {
      method: "POST",
      body: {
        password: password.value,
        token: token.value
      }
    })
    success.value = true
    await navigateTo("/login")
  } catch (e: unknown) {
    errorMsg.value = errorFromFetch(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-neutral-100 px-8 pt-24">
    <div class="mx-auto max-w-sm rounded-lg border border-neutral-50 bg-white p-8 shadow">
      <h1 class="mb-4 text-center text-2xl font-semibold text-neutral-900">Neues Passwort</h1>

      <form v-if="!success" @submit.prevent="requestPasswordReset" class="flex flex-col gap-4">
        <p class="mb-2 text-sm text-neutral-700">Es muss mindestens 8 Zeichen lang sein.</p>

        <div class="flex flex-col gap-1">
          <DLabel for="password">Passwort</DLabel>
          <DInput
            v-model="password"
            type="password"
            autocomplete="new-password"
            id="password"
            name="password"
            required
            minlength="8"
            placeholder="Dein neues Passwort"
          />
        </div>
        <div v-if="errorMsg" class="rounded-md bg-red-100 px-4 py-2 text-center text-sm text-red-600">
          {{ errorMsg }}
        </div>
        <div class="flex flex-col gap-2">
          <DButton type="submit" :loading text-center>Passwort zurücksetzen</DButton>
          <DButton to="/login" variant="secondary" text-center>Zurück zur Anmeldung</DButton>
        </div>
      </form>
      <div v-else class="flex flex-col gap-2">
        <div class="rounded-md bg-green-100 p-4">
          <p class="text-sm text-green-900">Du hast erfolgreich dein Passwort zurückgesetzt.</p>
        </div>
        <DButton to="/login" text-center>Zurück zur Anmeldung</DButton>
      </div>
    </div>
  </div>
</template>
