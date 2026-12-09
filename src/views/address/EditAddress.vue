<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { MainService } from '@/services/main.service'
import CopyToken from '@/components/CopyToken.vue'
const id = useRoute().params.id, router = useRouter(), model = ref<any>(), error = ref(''), busy = ref(false)
onMounted(async () => {
    try {
        model.value = await MainService.request(`/address/${id}`)
    }
    catch (e: any) {
        error.value = e.message
    }
})
async function save() {
    busy.value = true
    try {
        await MainService.request(`/address/${id}`, 'put', model.value)
        await router.push(`/network/${model.value.networkId}/address`)
    }
    catch (e: any) {
        error.value = e.message
    }
    finally {
        busy.value = false
    }
}
async function rotate() {
    if (!confirm('Replace token? Existing integrations will stop working.'))
        return
    try {
        model.value.token = (await MainService.request(`/address/${id}/token`, 'post')).token
    }
    catch (e: any) {
        error.value = e.message
    }
}
</script>
<template>
    <h1 class="h3">
        Edit address {{model?.value}}
    </h1>
    <div v-if="error" class="alert alert-danger">
        {{error}}
    </div>
    <form v-if="model" class="row g-3" @submit.prevent="save">
        <div v-for="field in ['label','device','mac']" :key="field" class="col-md-4">
            <label class="form-label text-capitalize">
                {{field}}
            </label>
            <input class="form-control" v-model="model[field]">
        </div>
        <div class="col-12">
            <label class="form-label">
                Note
            </label>
            <textarea class="form-control" v-model="model.note">
            </textarea>
        </div>
        <div v-for="field in ['tracking','verified','wol','notifications']" :key="field" class="col-auto">
            <label class="form-check text-capitalize">
                <input type="checkbox" class="form-check-input" v-model="model[field]">
                {{field}}
            </label>
        </div>
        <div class="col-12">
            <button class="btn btn-primary me-2" :disabled="busy">
                Save
            </button>
            <RouterLink class="btn btn-outline-secondary" :to="`/network/${model.networkId}/address`">
                Cancel
            </RouterLink>
        </div>
    </form>
    <div v-if="model" class="card mt-4">
        <div class="card-body">
            <h2 class="h5">
                Device integration
            </h2>
            <p>
                GET /api/public/device/status · Send the token in the X-Token header.
            </p>
            <CopyToken :token="model.token"/>
            <button type="button" class="btn btn-outline-danger mt-3" @click="rotate">
                Rotate token
            </button>
        </div>
    </div>
</template>
