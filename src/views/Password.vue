<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { MainService } from '@/services/main.service'
import { AuthService } from '@/services/auth.service'
const currentPassword = ref(''), password = ref(''), repeat = ref(''), error = ref(''), busy = ref(false), router = useRouter()
async function save() {
    if (password.value !== repeat.value) {
        error.value = 'Passwords do not match'
        return
    }
    busy.value = true
    try {
        await MainService.request('/user/password', 'put', { currentPassword: currentPassword.value, password: password.value })
        AuthService.clearAuth()
        await router.push('/login')
    }
    catch (e: any) {
        error.value = e.message
    }
    finally {
        busy.value = false
    }
}
</script>
<template>
    <h1 class="h3">
        Change password
    </h1>
    <div v-if="error" class="alert alert-danger">
        {{error}}
    </div>
    <form class="row g-3" @submit.prevent="save">
        <div class="col-md-6">
            <label class="form-label">
                Current password
            </label>
            <input class="form-control" type="password" autocomplete="current-password" v-model="currentPassword" required>
            <label class="form-label mt-3">
                New password (at least 12 characters)
            </label>
            <input class="form-control" type="password" autocomplete="new-password" v-model="password" minlength="12" required>
            <label class="form-label mt-3">
                Repeat password
            </label>
            <input class="form-control" type="password" autocomplete="new-password" v-model="repeat" required>
            <button class="btn btn-primary mt-3" :disabled="busy">
                Change password
            </button>
        </div>
    </form>
</template>
