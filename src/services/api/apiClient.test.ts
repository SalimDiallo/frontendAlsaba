import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiClient } from '@/services/api/apiClient';

// On récupère le handler "fulfilled" du request interceptor défini dans apiClient.ts
const requestInterceptor = (apiClient.interceptors.request as any).handlers[0].fulfilled as (
    config: any
) => Promise<any>;

const ACCESS_TOKEN_KEY = '@alsax_access_token';

describe('apiClient — request interceptor', () => {
    beforeEach(async () => {
        await AsyncStorage.clear();
    });

    it('attache un Idempotency-Key sur une requête POST', async () => {
        const cfg = await requestInterceptor({ method: 'post', url: '/api/wallet/deposit/', headers: {} });
        expect(typeof cfg.headers['Idempotency-Key']).toBe('string');
        expect(cfg.headers['Idempotency-Key'].length).toBeGreaterThan(0);
    });

    it('préserve un Idempotency-Key déjà présent (cas du rejeu après refresh de token)', async () => {
        const cfg = await requestInterceptor({
            method: 'post',
            url: '/api/wallet/deposit/',
            headers: { 'Idempotency-Key': 'fixed-key' },
        });
        expect(cfg.headers['Idempotency-Key']).toBe('fixed-key');
    });

    it("n'ajoute pas d'Idempotency-Key sur une requête GET", async () => {
        const cfg = await requestInterceptor({ method: 'get', url: '/api/wallet/', headers: {} });
        expect(cfg.headers['Idempotency-Key']).toBeUndefined();
    });

    it('attache le Bearer token pour un endpoint non-auth', async () => {
        await AsyncStorage.setItem(ACCESS_TOKEN_KEY, 'tok123');
        const cfg = await requestInterceptor({ method: 'get', url: '/api/wallet/', headers: {} });
        expect(cfg.headers.Authorization).toBe('Bearer tok123');
    });

    it("n'attache PAS le token sur les endpoints d'authentification", async () => {
        await AsyncStorage.setItem(ACCESS_TOKEN_KEY, 'tok123');
        const cfg = await requestInterceptor({
            method: 'post',
            url: '/api/accounts/auth/verify/',
            headers: {},
        });
        expect(cfg.headers.Authorization).toBeUndefined();
    });

    it("ajoute l'en-tête Accept application/json", async () => {
        const cfg = await requestInterceptor({ method: 'get', url: '/x', headers: {} });
        expect(cfg.headers.Accept).toBe('application/json');
    });
});
