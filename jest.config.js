module.exports = {
  // Entorno de testing
  testEnvironment: 'node',
  
  // Patrones para encontrar archivos de test
  testMatch: [
    '**/test/**/*.test.js',
    '**/tests/**/*.test.js',
    '**/*.test.js'
  ],
  
  // Configuración de matchers
  verbose: true,
  
  // Configuración para ES modules (si necesitas usarlos)
  // transform: {},
  // extensionsToTreatAsEsm: ['.js'],
  // globals: {
  //   'ts-jest': {
  //     useESM: true
  //   }
  // }
};