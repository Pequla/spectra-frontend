<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { MainService } from '@/services/main.service'
import { AuthService } from '@/services/auth.service'
const username = ref(''), password = ref(''), error = ref(''), busy = ref(false)
const router = useRouter()
async function login() {
    busy.value = true
    error.value = ''
    try {
        AuthService.saveAuth(await MainService.login(username.value, password.value))
        await router.push('/')
    }
    catch {
        error.value = 'Sign-in failed'
    }
    finally {
        busy.value = false
    }
}
</script>
<template>
    <div class="row justify-content-center mt-5">
        <div class="col-12 col-md-6 col-lg-4">
            <h1 class="h3 text-center mb-4"><i class="fa-solid fa-network-wired me-2"></i>Spectra</h1>
            <div class="card"><form class="card-body" @submit.prevent="login">
                <div v-if="error" class="alert alert-danger">{{ error }}</div>
                <label class="form-label" for="username">Username</label><input id="username" v-model="username" class="form-control mb-3" autocomplete="username" required>
                <label class="form-label" for="password">Password</label><input id="password" v-model="password" class="form-control mb-3" type="password" autocomplete="current-password" required>
                <button class="btn btn-primary w-100" :disabled="busy">Sign in</button>
            </form></div>
        </div>
    </div>
</template>
