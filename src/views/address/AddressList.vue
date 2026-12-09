<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { MainService } from '@/services/main.service'
import Status from '@/components/Status.vue'
const id = useRoute().params.id, network = ref<any>(), rows = ref<any[]>([]), error = ref(''), search = ref(''), status = ref('')
const filtered = computed(() => rows.value.filter(r => (!status.value || r.status === status.value) && `${r.value} ${r.label || ''} ${r.device || ''} ${r.mac || ''}`.toLowerCase().includes(search.value.toLowerCase())))
async function load() {
    try {
        [network.value, rows.value] = await Promise.all([MainService.request(`/network/${id}`), MainService.request(`/network/${id}/address`)])
        error.value = ''
    }
    catch (e: any) {
        error.value = e.message
    }
}
onMounted(load)
</script>
<template>
    <RouterLink to="/network">
        Networks
    </RouterLink>
    <h1 class="h3 mt-2">
        {{network?.name}} · {{network?.range}}
    </h1>
    <div v-if="error" class="alert alert-danger">
        {{error}}
    </div>
    <div class="row g-2 mb-3">
        <div class="col">
            <input class="form-control" v-model="search" placeholder="Search addresses">
        </div>
        <div class="col-auto">
            <select class="form-select" v-model="status">
                <option value="">
                    All statuses
                </option>
                <option v-for="s in ['online','offline','unknown']" :key="s">
                    {{s}}
                </option>
            </select>
        </div>
        <div class="col-auto">
            <button class="btn btn-outline-secondary" @click="load">
                <i class="fa-solid fa-rotate">
                </i>
            </button>
        </div>
    </div>
    <div class="table-responsive">
        <table class="table table-striped align-middle">
            <thead>
                <tr>
                    <th>
                        Address
                    </th>
                    <th>
                        Label
                    </th>
                    <th>
                        Device
                    </th>
                    <th>
                        MAC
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
                <tr v-for="a in filtered" :key="a.addressId">
                    <td>
                        {{a.value}}
                    </td>
                    <td>
                        {{a.label}}
                    </td>
                    <td>
                        {{a.device}}
                    </td>
                    <td>
                        {{a.mac}}
                    </td>
                    <td>
                        <Status :status="a.status" />
                    </td>
                    <td>
                        <RouterLink class="btn btn-sm btn-outline-primary" :to="`/address/${a.addressId}`">
                            <i class="fa-solid fa-pen">
                            </i>
                            Edit
                        </RouterLink>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
