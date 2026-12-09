import axios from 'axios'
import { AuthService } from './auth.service'
export const baseURL = import.meta.env.VITE_BACKEND_BASE_URL || '/api'
const client = axios.create({ baseURL })
let refreshing: Promise<any> | null = null
export class MainService {
    static async login(username: string, password: string) {
        return (await client.post('/user/login', { username, password })).data
    }
    static async request(url: string, method = 'get', data?: any): Promise<any> {
        const call = () => client.request({ url, method, data, headers: { Authorization: `Bearer ${AuthService.getAuth()?.access || ''}` } })
        try {
            return (await call()).data
        }
        catch (e: any) {
            if (e.response?.status === 401 && AuthService.hasAuth()) {
                try {
                    if (!refreshing)
                        refreshing = client.post('/user/refresh', {}, { headers: { Authorization: `Bearer ${AuthService.getAuth().refresh}` } }).then(r => AuthService.saveAuth(r.data)).finally(() => refreshing = null)
                    await refreshing
                }
                catch {
                    AuthService.clearAuth()
                    window.location.assign('/login')
                    throw Error('Session expired')
                }
                return (await call()).data
            }
            throw Error(e.response?.data?.message || e.message || 'Request failed')
        }
    }
    static socketURL(path: string) {
        const url = new URL(baseURL, window.location.origin)
        url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:'
        url.pathname = path
        url.search = ''
        return url.toString()
    }
}
