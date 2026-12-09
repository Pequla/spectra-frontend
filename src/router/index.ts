import { createRouter, createWebHistory } from 'vue-router'
import { AuthService } from '@/services/auth.service'
import Login from '@/views/Login.vue'
import Dashboard from '@/views/Dashboard.vue'
import NetworkList from '@/views/network/NetworkList.vue'
import EditNetwork from '@/views/network/EditNetwork.vue'
import AddressList from '@/views/address/AddressList.vue'
import EditAddress from '@/views/address/EditAddress.vue'
import NodeList from '@/views/node/NodeList.vue'
import Terminal from '@/views/node/Terminal.vue'
import Password from '@/views/Password.vue'
import Traffic from '@/views/Traffic.vue'
import Alerts from '@/views/Alerts.vue'
import Milestone from '@/views/Milestone.vue'
const router = createRouter({ history: createWebHistory(import.meta.env.BASE_URL), routes: [
        { path: '/', component: Dashboard },
        { path: '/login', component: Login },
        { path: '/network', component: NetworkList },
        { path: '/network/new', component: EditNetwork },
        { path: '/network/:id', component: EditNetwork },
        { path: '/network/:id/address', component: AddressList },
        { path: '/address/:id', component: EditAddress },
        { path: '/node', component: NodeList },
        { path: '/node/:id', component: Terminal },
        { path: '/password', component: Password },
        { path: '/traffic', component: Traffic },
        { path: '/alert', component: Alerts },
        { path: '/milestone', component: Milestone },
        { path: '/cctv', redirect: '/milestone' },
        { path: '/:pathMatch(.*)*', redirect: '/' }
    ] })
router.beforeEach(to => {
    if (to.path !== '/login' && !AuthService.hasAuth())
        return '/login'
    if (to.path === '/login' && AuthService.hasAuth())
        return '/'
})
export default router
