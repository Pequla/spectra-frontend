<script setup lang="ts">
import { formatDate } from '@/utils'
import { ref, onMounted, onUnmounted } from 'vue'
import { MainService } from '@/services/main.service'
const data = ref<any>(), alerts = ref<any[]>([]), error = ref('')
async function load() {
    try {
        [data.value, alerts.value] = await Promise.all([MainService.request('/dashboard'), MainService.request('/alert')])
        error.value = ''
    }
    catch (e: any) {
        error.value = e.message
    }
}
let timer: ReturnType<typeof setInterval>
onMounted(() => {
    void load()
    timer = setInterval(load, 30000)
})
onUnmounted(() => clearInterval(timer))
</script>
<template>
    <div class="d-flex justify-content-between align-items-center mb-3">
        <h1 class="h3 mb-0">
            Dashboard
        </h1>
        <button class="btn btn-outline-secondary" @click="load">
            <i class="fa-solid fa-rotate">
            </i>
            Refresh
        </button>
    </div>
    <div v-if="error" class="alert alert-danger">
        {{error}}
    </div>
    <div v-if="data" class="row g-3 mb-4">
        <div v-for="item in [{label:'Active devices',value:data.activeDevices,icon:'fa-desktop'},{label:'Online nodes',value:`${data.onlineNodes} / ${data.totalNodes}`,icon:'fa-server'},{label:'Open alerts',value:data.alerts,icon:'fa-bell'},{label:'Known cameras',value:data.cameras.reduce((n:number,c:any)=>n+Number(c.count),0),icon:'fa-video'}]" :key="item.label" class="col-6 col-lg-3">
            <div class="card h-100">
                <div class="card-body">
                    <div class="text-secondary">
                        <i class="fa-solid me-1" :class="item.icon">
                        </i>
                        {{item.label}}
                    </div>
                    <div class="display-6">
                        {{item.value}}
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div v-if="data" class="card mb-4">
        <div class="card-header">
            Milestone status (received events)
        </div>
        <div class="card-body d-flex flex-wrap gap-4">
            <div v-for="c in data.cameras" :key="c.status" class="text-capitalize">
                {{c.status}}:
                <strong>
                    {{c.count}}
                </strong>
            </div>
            <span v-if="!data.cameras.length" class="text-secondary">
                No camera events received.
            </span>
        </div>
    </div>
    <h2 class="h5">
        Recent alerts
    </h2>
    <div class="table-responsive">
        <table class="table table-striped">
            <thead>
                <tr>
                    <th>
                        Time
                    </th>
                    <th>
                        Severity
                    </th>
                    <th>
                        Title
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="a in alerts.slice(0,10)" :key="a.alertId">
                    <td>
                        {{formatDate(a.createdAt)}}
                    </td>
                    <td>
                        {{a.severity}}
                    </td>
                    <td>
                        {{a.title}}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
