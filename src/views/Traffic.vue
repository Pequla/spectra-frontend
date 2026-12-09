<script setup lang="ts">
import { formatDate } from '@/utils'
import { ref, onMounted } from 'vue'
import { MainService } from '@/services/main.service'
const rows = ref<any[]>([]), error = ref('')
async function load() {
    try {
        rows.value = await MainService.request('/traffic')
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
            Traffic analysis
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
                        Node
                    </th>
                    <th>
                        Status
                    </th>
                    <th>
                        Severity
                    </th>
                    <th>
                        Model
                    </th>
                    <th>
                        Summary
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="r in rows" :key="r.trafficAnalysisId">
                    <td>
                        {{formatDate(r.createdAt)}}
                    </td>
                    <td>
                        {{r.nodeId}}
                    </td>
                    <td>
                        {{r.status}}
                    </td>
                    <td>
                        {{r.severity}}
                    </td>
                    <td>
                        {{r.method==='rules'?'Rules':r.model||'Rules'}}
                    </td>
                    <td>
                        {{r.summary||'—'}}
                        <div v-if="r.error" class="small text-warning-emphasis">
                            {{r.error}}
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    <p v-if="!rows.length" class="text-secondary">
        No analysis records.
    </p>
</template>
