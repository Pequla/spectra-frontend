<script setup lang="ts">
import Navigation from '@/components/Navigation.vue'
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
<template>
    <Navigation v-if="route.path !== '/login'" />
    <main class="container">
        <RouterView :key="route.path" />
        <footer class="text-center text-secondary small my-4">&copy; {{ new Date().getFullYear() }} Spectra: Network Management Application</footer>
    </main>
</template>
