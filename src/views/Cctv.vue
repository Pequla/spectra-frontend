<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { MainService } from '@/services/main.service'
import Status from '@/components/Status.vue'
const data = ref<any>({ cameras: [], events: [] }), error = ref('')
async function load() {
    try {
        data.value = await MainService.request('/cctv')
        error.value = ''
    }
    catch (e: any) {
        error.value = e.message
    }
}
onMounted(load)
</script>
<template>
    <div class="d-flex justify-content-between mb-3">
        <h1 class="h3">
            CCTV · XProtect
        </h1>
        <button class="btn btn-outline-secondary" @click="load">
            Refresh
        </button>
    </div>
    <div v-if="error" class="alert alert-danger">
        {{error}}
    </div>
    <p class="text-secondary">
        Camera inventory and last known status from received webhooks only.
    </p>
    <div class="table-responsive">
        <table class="table table-striped">
            <thead>
                <tr>
                    <th>
                        Camera
                    </th>
                    <th>
                        External ID
                    </th>
                    <th>
                        Status
                    </th>
                    <th>
                        Last event
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="c in data.cameras" :key="c.cctvCameraId">
                    <td>
                        {{c.name}}
                    </td>
                    <td>
                        {{c.externalId}}
                    </td>
                    <td>
                        <Status :status="c.status"/>
                    </td>
                    <td>
                        {{c.lastEventAt?new Date(c.lastEventAt).toLocaleString():'—'}}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    <h2 class="h5 mt-4">
        Recent events
    </h2>
    <div class="table-responsive">
        <table class="table table-striped">
            <thead>
                <tr>
                    <th>
                        Time
                    </th>
                    <th>
                        Camera
                    </th>
                    <th>
                        Event
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="e in data.events" :key="e.cctvEventId">
                    <td>
                        {{new Date(e.createdAt).toLocaleString()}}
                    </td>
                    <td>
                        {{e.cameraName}}
                    </td>
                    <td>
                        {{e.eventType}}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
