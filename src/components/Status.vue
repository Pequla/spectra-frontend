<script setup lang="ts">
defineProps<{
    status: string
}>()
</script>
<template><span class="text-capitalize"><i class="fa-solid fa-circle me-1" :class="status==='online'?'text-success':status==='offline'||status==='error'?'text-danger':'text-secondary'"></i>{{status}}</span></template>
