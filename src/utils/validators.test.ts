import {
    validatePhoneNumber,
    validateOTP,
    validateAmount,
    validateEmail,
} from '@/utils/validators';

describe('validatePhoneNumber', () => {
    it('accepte un mobile marocain (+212) commençant par 6 ou 7', () => {
        expect(validatePhoneNumber('612345678', '+212')).toBe(true);
        expect(validatePhoneNumber('712345678', '+212')).toBe(true);
    });

    it('ignore les espaces', () => {
        expect(validatePhoneNumber('6 12 34 56 78', '+212')).toBe(true);
    });

    it('rejette un mobile marocain invalide (mauvais préfixe ou longueur)', () => {
        expect(validatePhoneNumber('512345678', '+212')).toBe(false);
        expect(validatePhoneNumber('61234567', '+212')).toBe(false);
    });

    it('accepte un mobile guinéen (+224) commençant par 6', () => {
        expect(validatePhoneNumber('612345678', '+224')).toBe(true);
    });

    it('rejette un indicatif pays non supporté', () => {
        expect(validatePhoneNumber('612345678', '+33')).toBe(false);
    });
});

describe('validateOTP', () => {
    it('accepte 6 chiffres', () => {
        expect(validateOTP('123456')).toBe(true);
    });
    it('rejette longueur incorrecte ou non-numérique', () => {
        expect(validateOTP('12345')).toBe(false);
        expect(validateOTP('1234567')).toBe(false);
        expect(validateOTP('12a456')).toBe(false);
    });
});

describe('validateAmount', () => {
    it('valide un montant MAD dans les bornes', () => {
        expect(validateAmount(100, 'MAD').isValid).toBe(true);
        expect(validateAmount(50000, 'MAD').isValid).toBe(true);
    });

    it('rejette en dessous du minimum', () => {
        const res = validateAmount(50, 'MAD');
        expect(res.isValid).toBe(false);
        expect(res.error).toContain('minimum');
    });

    it('rejette au dessus du maximum', () => {
        const res = validateAmount(60000, 'MAD');
        expect(res.isValid).toBe(false);
        expect(res.error).toContain('maximum');
    });

    it('applique les bornes GNF', () => {
        expect(validateAmount(9999, 'GNF').isValid).toBe(false);
        expect(validateAmount(10000, 'GNF').isValid).toBe(true);
    });
});

describe('validateEmail', () => {
    it('accepte un email valide', () => {
        expect(validateEmail('user@example.com')).toBe(true);
    });
    it('rejette un email invalide', () => {
        expect(validateEmail('user@')).toBe(false);
        expect(validateEmail('userexample.com')).toBe(false);
        expect(validateEmail('user @example.com')).toBe(false);
    });
});
