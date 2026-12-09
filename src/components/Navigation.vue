<script setup lang="ts">
import { AuthService } from '@/services/auth.service'
import { useRouter } from 'vue-router'
const router = useRouter()
function logout() {
    AuthService.clearAuth()
    router.push('/login')
}
</script>
<template>
    <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom mb-4">
        <div class="container-fluid">
            <RouterLink class="navbar-brand fw-bold" to="/"><i class="fa-solid fa-network-wired me-2"></i>Spectra</RouterLink>
            <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
            <div id="menu" class="collapse navbar-collapse">
                <div class="navbar-nav me-auto">
                    <RouterLink class="nav-link" to="/">Dashboard</RouterLink>
                    <RouterLink class="nav-link" to="/network">Networks</RouterLink>
                    <RouterLink class="nav-link" to="/node">Nodes</RouterLink>
                    <RouterLink class="nav-link" to="/traffic">Traffic</RouterLink>
                    <RouterLink class="nav-link" to="/cctv">CCTV</RouterLink>
                    <RouterLink class="nav-link" to="/alert">Alerts</RouterLink>
                </div>
                <div class="navbar-nav">
                    <RouterLink class="nav-link" to="/password"><i class="fa-solid fa-user me-1"></i>{{ AuthService.getAuth()?.name }}</RouterLink>
                    <button class="btn btn-outline-secondary btn-sm" @click="logout">Sign out</button>
                </div>
            </div>
        </div>
    </nav>
</template>
