<script setup lang="ts">
import { ref } from 'vue'
const props = defineProps<{
    token: string
}>()
const message = ref('')
async function copy() {
    try {
        await navigator.clipboard.writeText(props.token)
        message.value = 'Copied'
    }
    catch {
        message.value = 'Select the token to copy manually'
    }
}
</script>
<template>
    <div class="input-group">
        <input class="form-control font-monospace" :value="token" readonly @focus="($event.target as HTMLInputElement).select()">
        <button class="btn btn-outline-secondary" type="button" @click="copy">
            <i class="fa-solid fa-copy">
            </i>
            Copy
        </button>
    </div>
    <small v-if="message" class="text-secondary">
        {{ message }}
    </small>
</template>
