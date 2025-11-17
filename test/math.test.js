const { multiplicar, sumar, restar } = require('../src/utils/math.js');

// Tests empleando .toBe
describe('Test empleando toBe', () => {
    test('debería multiplicar dos números positivos correctamente', () => {
        expect(multiplicar(3, 4)).toBe(12);
    });

    test('Sumar dos números positivos correctamente', () => {
        expect(sumar(3, 4)).toBe(7);
    });

    test('Restar dos números correctamente', () => {
        expect(restar(10, 4)).toBe(6);
    });
});

// Tests empleando .toEqual
describe('Test empleando toEqual', () => {
    test('debería multiplicar dos números positivos correctamente', () => {
        expect(multiplicar(5, 6)).toEqual(30);
    });

    test('Sumar dos números positivos correctamente', () => {
        expect(sumar(5, 6)).toEqual(11);
    });

    test('Restar dos números correctamente', () => {
        expect(restar(15, 5)).toEqual(10);
    });
});

// Tests empleando .not.toBe
describe('Test empleando not.toBe', () => {
    test('debería no multiplicar dos números incorrectamente', () => {
        expect(multiplicar(2, 3)).not.toBe(5);
    });

    test('Sumar dos números positivos incorrectamente', () => {
        expect(sumar(2, 3)).not.toBe(6);
    });

    test('Restar dos números incorrectamente', () => {
        expect(restar(10, 3)).not.toBe(8);
    });
});

// Test empleando toBeTruthy
describe('Test empleando toBeTruthy', () => {
    test('Multiplicar debería devolver un valor truthy', () => {
        expect(multiplicar(4, 5)).toBeTruthy();
    });

    test('Sumar debería devolver un valor truthy', () => {
        expect(sumar(4, 5)).toBeTruthy();
    });

    test('Restar debería devolver un valor truthy', () => {
        expect(restar(3, 5)).toBeTruthy();
    });
});