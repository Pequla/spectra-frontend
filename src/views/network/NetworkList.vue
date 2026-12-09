<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { MainService } from '@/services/main.service'
const rows = ref<any[]>([]), groups = ref<any[]>([]), search = ref(''), group = ref(''), error = ref('')
const filtered = computed(() => rows.value.filter(r => (!group.value || String(r.groupId) === group.value) && `${r.name} ${r.range} ${r.groupName}`.toLowerCase().includes(search.value.toLowerCase())))
async function load() {
    try {
        [rows.value, groups.value] = await Promise.all([MainService.request('/network'), MainService.request('/group')])
        error.value = ''
    }
    catch (e: any) {
        error.value = e.message
    }
}
async function remove(id: number) {
    if (!confirm('Delete this network?'))
        return
    try {
        await MainService.request(`/network/${id}`, 'delete')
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
        Networks
    </h1>
    <div v-if="error" class="alert alert-danger">
        {{error}}
    </div>
    <div class="row g-2 mb-3">
        <div class="col-12 col-md">
            <input class="form-control" v-model="search" placeholder="Search networks">
        </div>
        <div class="col-12 col-md-3">
            <select class="form-select" v-model="group">
                <option value="">
                    All groups
                </option>
                <option v-for="g in groups" :value="String(g.groupId)" :key="g.groupId">
                    {{g.name}}
                </option>
            </select>
        </div>
        <div class="col-auto">
            <RouterLink class="btn btn-primary" to="/network/new">
                <i class="fa-solid fa-plus">
                </i>
                Add network
            </RouterLink>
        </div>
    </div>
    <div class="table-responsive">
        <table class="table table-striped align-middle">
            <thead>
                <tr>
                    <th>
                        #
                    </th>
                    <th>
                        CIDR
                    </th>
                    <th>
                        Name
                    </th>
                    <th>
                        Group
                    </th>
                    <th>
                        Actions
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="n in filtered" :key="n.networkId">
                    <td>
                        {{n.networkId}}
                    </td>
                    <td>
                        {{n.range}}
                    </td>
                    <td>
                        {{n.name}}
                    </td>
                    <td>
                        {{n.groupName}}
                    </td>
                    <td>
                        <div class="btn-group">
                            <RouterLink class="btn btn-sm btn-primary" :to="`/network/${n.networkId}/address`" title="Addresses">
                                <i class="fa-solid fa-desktop">
                                </i>
                            </RouterLink>
                            <RouterLink class="btn btn-sm btn-outline-secondary" :to="`/network/${n.networkId}`" title="Edit">
                                <i class="fa-solid fa-pen">
                                </i>
                            </RouterLink>
                            <button class="btn btn-sm btn-outline-danger" @click="remove(n.networkId)" title="Delete">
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
