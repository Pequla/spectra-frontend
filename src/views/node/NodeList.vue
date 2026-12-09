<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { MainService } from '@/services/main.service'
import Status from '@/components/Status.vue'
import CopyToken from '@/components/CopyToken.vue'
const rows = ref<any[]>([]), groups = ref<any[]>([]), search = ref(''), group = ref(''), error = ref(''), model = ref<any>(), busy = ref(false)
const filtered = computed(() => rows.value.filter(r => (!group.value || String(r.groupId) === group.value) && `${r.name} ${r.address || ''} ${r.groupName}`.toLowerCase().includes(search.value.toLowerCase())))
async function load() {
    try {
        [rows.value, groups.value] = await Promise.all([MainService.request('/node'), MainService.request('/group')])
        error.value = ''
    }
    catch (e: any) {
        error.value = e.message
    }
}
async function edit(row?: any) {
    try {
        model.value = row ? await MainService.request(`/node/${row.nodeId}`) : { name: '', groupId: '' }
    }
    catch (e: any) {
        error.value = e.message
    }
}
async function save() {
    busy.value = true
    try {
        const editing = Boolean(model.value.nodeId)
        const result = await MainService.request(editing ? `/node/${model.value.nodeId}` : '/node', editing ? 'put' : 'post', model.value)
        model.value = editing ? null : { ...model.value, ...result }
        await load()
    }
    catch (e: any) {
        error.value = e.message
    }
    finally {
        busy.value = false
    }
}
async function remove(row: any) {
    if (!confirm('Delete this node?'))
        return
    try {
        await MainService.request(`/node/${row.nodeId}`, 'delete')
        await load()
    }
    catch (e: any) {
        error.value = e.message
    }
}
onMounted(load)
</script>
<template>
    <h1 class="h3">
        Nodes
    </h1>
    <div v-if="error" class="alert alert-danger">
        {{error}}
    </div>
    <div class="row g-2 mb-3">
        <div class="col-12 col-md">
            <input v-model="search" class="form-control" placeholder="Search nodes">
        </div>
        <div class="col-12 col-md-3">
            <select v-model="group" class="form-select">
                <option value="">
                    All groups
                </option>
                <option v-for="g in groups" :key="g.groupId" :value="String(g.groupId)">
                    {{g.name}}
                </option>
            </select>
        </div>
        <div class="col-auto">
            <button class="btn btn-primary" @click="edit()">
                <i class="fa-solid fa-plus">
                </i>
                Add node
            </button>
        </div>
    </div>
    <div v-if="model" class="card mb-3">
        <form class="card-body row g-3" @submit.prevent="save">
            <div class="col-md-6">
                <label class="form-label">
                    Name
                </label>
                <input class="form-control" v-model="model.name" required>
            </div>
            <div class="col-md-6">
                <label class="form-label">
                    Group
                </label>
                <select class="form-select" v-model="model.groupId" :disabled="!!model.nodeId" required>
                    <option disabled value="">
                        Select group
                    </option>
                    <option v-for="g in groups" :key="g.groupId" :value="g.groupId">
                        {{g.name}}
                    </option>
                </select>
            </div>
            <div v-if="model.token" class="col-12">
                <label class="form-label">
                    Node token
                </label>
                <CopyToken :token="model.token"/>
            </div>
            <div class="col-12">
                <button class="btn btn-primary me-2" :disabled="busy">
                    Save
                </button>
                <button class="btn btn-outline-secondary" type="button" @click="model=null">
                    Cancel
                </button>
            </div>
        </form>
    </div>
    <div class="table-responsive">
        <table class="table table-striped align-middle">
            <thead>
                <tr>
                    <th>
                        Name
                    </th>
                    <th>
                        Group
                    </th>
                    <th>
                        Address
                    </th>
                    <th>
                        Status
                    </th>
                    <th>
                        Actions
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="n in filtered" :key="n.nodeId">
                    <td>
                        {{n.name}}
                    </td>
                    <td>
                        {{n.groupName}}
                    </td>
                    <td>
                        {{n.address||'—'}}
                    </td>
                    <td>
                        <Status :status="n.online?'online':'offline'"/>
                    </td>
                    <td>
                        <div class="btn-group">
                            <RouterLink class="btn btn-sm btn-primary" :to="`/node/${n.nodeId}`" title="Terminal">
                                <i class="fa-solid fa-terminal">
                                </i>
                            </RouterLink>
                            <button class="btn btn-sm btn-outline-secondary" @click="edit(n)" title="Options">
                                <i class="fa-solid fa-gear">
                                </i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" @click="remove(n)" title="Delete">
                                <i class="fa-solid fa-trash">
                                </i>
                            </button>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
