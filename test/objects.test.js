const {returnString, returnArray} = require('../src/utils/objects.js');

// Tests empleando .toBe
describe('Test empleando toBe', () => {
    test('debería devolver la cadena correcta', () => {
        expect(returnString()).toBe("Hello, World!");
    });
});

// Tests empleando .toEqual
describe('Test empleando toEqual', () => {
    test('debería devolver la cadena correcta', () => {
        expect(returnString()).toEqual("Hello, World!");
    });
    test('debería devolver el array correcto', () => {
        expect(returnArray()).toEqual([1, 2, 3, 4, 5]);
    });
}); 

// Tests empleando .not.toBe
describe('Test empleando not.toBe', () => {
    test('debería no devolver una cadena incorrecta', () => {
        expect(returnString()).not.toBe("Hola, Mundo!");
    });
    test('debería no devolver un array incorrecto', () => {
        expect(returnArray()).not.toBe([5, 4, 3, 2, 1]);
    });
});
// Test empleando toBeTruthy
describe('Test empleando toBeTruthy', () => {
    test('returnString debería devolver un valor Verdadero', () => {
        expect(returnString()).toBeTruthy();
    });
    test('returnArray debería devolver un valor Verdadero', () => {
        expect(returnArray()).toBeTruthy();
    });
});

// Test empleando toBeFalsy
describe('Test empleando toBeFalsy', () => {
    test('returnString no debería devolver un valor falso', () => {
        expect(returnString()).not.toBeFalsy();
    });
    test('returnArray no debería devolver un valor falso', () => {
        expect(returnArray()).not.toBeFalsy();
    });
});

//Test empleando matchers de strings 
describe('Test empleando toMatch', () => {
    test('Se espera que la cadena coincida', () => {
        expect(returnString()).toMatch("Hello, World!");
    });
    test('Se espera que la cadena contenga la palabra \'World\'', () => {
        expect(returnString()).toContain("World");
    });
})