<script setup lang="ts">
import { formatDate } from '@/utils'
import { ref, onMounted } from 'vue'
import { MainService } from '@/services/main.service'
const rows = ref<any[]>([]), error = ref('')
async function load() {
    try {
        rows.value = await MainService.request('/alert')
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
            Alerts
        </h1>
        <button class="btn btn-outline-secondary" @click="load">
            Refresh
        </button>
    </div>
    <div v-if="error" class="alert alert-danger">
        {{error}}
    </div>
    <div class="table-responsive">
        <table class="table table-striped">
            <thead>
                <tr>
                    <th>
                        Time
                    </th>
                    <th>
                        Source
                    </th>
                    <th>
                        Severity
                    </th>
                    <th>
                        Title
                    </th>
                    <th>
                        Message
                    </th>
                    <th>
                        State
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="r in rows" :key="r.alertId">
                    <td>
                        {{formatDate(r.createdAt)}}
                    </td>
                    <td>
                        {{r.source === 'cctv' ? 'Milestone' : r.source}}
                    </td>
                    <td>
                        {{r.severity}}
                    </td>
                    <td>
                        {{r.title}}
                    </td>
                    <td>
                        {{r.message}}
                    </td>
                    <td>
                        {{r.resolvedAt?'Resolved':'Open'}}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    <p v-if="!rows.length" class="text-secondary">
        No alerts.
    </p>
</template>
