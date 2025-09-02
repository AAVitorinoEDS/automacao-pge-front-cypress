const { execSync } = require('child_process');

try {
  execSync('npx cypress run', { stdio: 'inherit' });
} catch (error) {
  console.warn('Um ou mais testes falharam. Verifique o relatório!');
}

console.log('Gerando relatório...');
require('./generate-report.js');
console.log('Relatório gerado com sucesso!');
