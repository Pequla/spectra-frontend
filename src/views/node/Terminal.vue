<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import '@xterm/xterm/css/xterm.css'
import { MainService } from '@/services/main.service'
import { AuthService } from '@/services/auth.service'
const id = useRoute().params.id, host = ref<HTMLDivElement>(), name = ref(''), status = ref('Disconnected'), error = ref('')
let ws: WebSocket | undefined, terminal: Terminal, fit: FitAddon, observer: ResizeObserver
let disposed = false
function send(data: any) {
    if (ws?.readyState === WebSocket.OPEN)
        ws.send(JSON.stringify(data))
}
async function connect() {
    if (ws && ws.readyState < 2)
        return
    status.value = 'Connecting'
    error.value = ''
    try {
        const { ticket } = await MainService.request(`/node/${id}/terminal`, 'post')
        if (disposed)
            return
        ws = new WebSocket(MainService.socketURL('/ws/terminal'))
        ws.onopen = () => send({ ticket, access: AuthService.getAuth().access })
        ws.onmessage = e => {
            const m = JSON.parse(e.data)
            if (m.type === 'ready') {
                status.value = 'Connected'
                fit.fit()
                send({ type: 'resize', cols: terminal.cols, rows: terminal.rows })
                terminal.focus()
            }
            if (m.type === 'output')
                terminal.write(m.data)
            if (m.type === 'closed')
                status.value = m.reason || 'Disconnected'
        }
        ws.onclose = () => status.value = 'Disconnected'
        ws.onerror = () => error.value = 'WebSocket connection failed'
    }
    catch (e: any) {
        error.value = e.message
        status.value = 'Disconnected'
    }
}
onMounted(async () => {
    terminal = new Terminal({ cursorBlink: true, convertEol: false, scrollback: 2000 })
    fit = new FitAddon()
    terminal.loadAddon(fit)
    terminal.open(host.value!)
    fit.fit()
    terminal.onData(data => {
        if (status.value === 'Connected')
            send({ type: 'input', data })
    })
    terminal.onResize(({ cols, rows }) => send({ type: 'resize', cols, rows }))
    observer = new ResizeObserver(() => fit.fit())
    observer.observe(host.value!)
    try {
        name.value = (await MainService.request(`/node/${id}`)).name
    }
    catch (e: any) {
        error.value = e.message
    }
})
onUnmounted(() => {
    disposed = true
    ws?.close()
    observer?.disconnect()
    terminal?.dispose()
})
</script>
<template>
    <RouterLink to="/node">
        Nodes
    </RouterLink>
    <h1 class="h3 mt-2">
        Terminal · {{name}}
    </h1>
    <div v-if="error" class="alert alert-danger">
        {{error}}
    </div>
    <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
        <button class="btn btn-primary" @click="connect" :disabled="status==='Connecting'||status==='Connected'">
            Connect
        </button>
        <button class="btn btn-outline-secondary" @click="ws?.close()">
            Disconnect
        </button>
        <span>
            {{status}}
        </span>
    </div>
    <div ref="host" class="bg-dark p-2 terminal-host">
    </div>
    <div class="d-flex flex-wrap gap-2 mt-2">
        <button v-for="key in [{label:'Ctrl+C',data:'\u0003'},{label:'Tab',data:'\t'},{label:'Esc',data:'\u001b'},{label:'↑',data:'\u001b[A'},{label:'↓',data:'\u001b[B'}]" :key="key.label" class="btn btn-outline-secondary btn-sm" @click="send({type:'input',data:key.data})">
            {{key.label}}
        </button>
    </div>
</template>
<style scoped>.terminal-host { height: 55vh; min-height: 240px }</style>
