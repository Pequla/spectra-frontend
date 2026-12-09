<script setup lang="ts">
import { marked } from 'marked'
import DOMPurify from 'dompurify'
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
function renderMarkdown(value?: string) {
    return DOMPurify.sanitize(marked.parse(value || '—', {
        async: false,
        breaks: true,
        gfm: true
    }), {
        ALLOWED_TAGS: ['p', 'strong', 'em', 'ul', 'ol', 'li', 'code', 'pre', 'br', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'hr', 'del'],
        ALLOWED_ATTR: []
    })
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
                        Group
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
                        <div class="fw-semibold">{{r.groupName || '—'}}</div>
                        <div class="small text-body-secondary">{{r.nodeName || '—'}}</div>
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
                        <div v-html="renderMarkdown(r.summary)"></div>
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
