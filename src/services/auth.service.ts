import type { AuthModel } from '@/models/auth.model'
export class AuthService {
    static saveAuth(model: AuthModel) {
        localStorage.setItem('auth', JSON.stringify(model))
    }
    static getAuth(): AuthModel {
        return JSON.parse(localStorage.getItem('auth') || 'null')
    }
    static hasAuth() {
        return Boolean(this.getAuth())
    }
    static clearAuth() {
        localStorage.removeItem('auth')
    }
}
