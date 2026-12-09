<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { MainService } from '@/services/main.service'
const route = useRoute(), router = useRouter(), id = route.params.id
const editing = Boolean(id), model = ref<any>({ name: '', range: '', groupId: '' }), groups = ref<any[]>([]), error = ref(''), busy = ref(false)
onMounted(async () => {
    try {
        groups.value = await MainService.request('/group')
        if (editing)
            model.value = await MainService.request(`/network/${id}`)
    }
    catch (e: any) {
        error.value = e.message
    }
})
async function save() {
    busy.value = true
    try {
        await MainService.request(editing ? `/network/${id}` : '/network', editing ? 'put' : 'post', model.value)
        await router.push('/network')
    }
    catch (e: any) {
        error.value = e.message
    }
    finally {
        busy.value = false
    }
}
</script>
<template>
    <h1 class="h3">
        {{editing?'Edit':'Add'}} network
    </h1>
    <div v-if="error" class="alert alert-danger">
        {{error}}
    </div>
    <form class="row g-3" @submit.prevent="save">
        <div class="col-md-6">
            <label class="form-label">
                Name
            </label>
            <input class="form-control" v-model="model.name" required>
        </div>
        <div class="col-md-6">
            <label class="form-label">
                CIDR
            </label>
            <input class="form-control" v-model="model.range" placeholder="192.168.1.0/24" :disabled="editing" required>
        </div>
        <div class="col-md-6">
            <label class="form-label">
                Group
            </label>
            <select class="form-select" v-model="model.groupId" :disabled="editing" required>
                <option value="" disabled>
                    Select group
                </option>
                <option v-for="g in groups" :value="g.groupId" :key="g.groupId">
                    {{g.name}}
                </option>
            </select>
        </div>
        <div class="col-12">
            <button class="btn btn-primary me-2" :disabled="busy">
                Save
            </button>
            <RouterLink class="btn btn-outline-secondary" to="/network">
                Cancel
            </RouterLink>
        </div>
    </form>
</template>
