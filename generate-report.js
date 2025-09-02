const reporter = require('multiple-cucumber-html-reporter');

console.log('Gerando relatório HTML...');

reporter.generate({
  jsonDir: './cypress/cucumber-json',
  reportPath: './cypress/reports/cucumber-htmlreport',
  reportName: 'Relatório de Testes Automatizados - Benefícios',
  pageTitle: 'Resultados dos Testes - Benefícios',
  metadata: {
    browser: {
      name: 'chrome',
      version: '137'
    },
    device: 'Local test machine',
    platform: {
      name: 'windows',
      version: '11'
    }
  },
  customData: {
    title: 'Informações do Projeto',
    data: [
      { label: 'Projeto', value: 'EDS - Benefícios-PGE' },
      { label: 'Ambiente', value: 'Desenvolvimento' },
      { label: 'Executado em', value: new Date().toLocaleString('pt-BR') }
    ]
  }
});