/**
 * @file cypress.config.js
 * @description
 * Este é o arquivo de configuração central do Cypress.
 * Ele controla o comportamento do test runner, define padrões de arquivos,
 * integra plugins e gerencia variáveis de ambiente.
 * * 📚 @see https://docs.cypress.io/guides/references/configuration
 */

const { defineConfig } = require("cypress");

// --- Importações para o Pré-processador do Cucumber ---
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

// --- Importação para Variáveis de Ambiente ---
// Carrega as variáveis definidas no arquivo .env para o 'process.env' do Node.js
require("dotenv").config();

// ------------------------------------------------------------------------------------

module.exports = defineConfig({
  e2e: {
    // --- Configurações Gerais de Testes E2E ---

    /**
     * Arquivo de suporte principal, executado antes de todos os testes.
     * É aqui que importamos comandos customizados (`commands.js`).
     */
    supportFile: "cypress/support/e2e.js",

    /**
     * Padrão de busca dos arquivos de teste.
     * Para o Cucumber, especificamos que o Cypress deve procurar por arquivos com a extensão `.feature`.
     */
    specPattern: "cypress/e2e/features/**/*.feature",

    /**
     * URL base da aplicação.
     * Permite usar comandos como `cy.visit('/')` em vez de `cy.visit('https://meusite.com/')`,
     * facilitando a troca de ambientes (dev, homologação, produção).
     */
    baseUrl: process.env.CYPRESS_BASE_URL,

    /**
     * Define o tamanho padrão da janela do navegador durante a execução dos testes.
     */
    viewportWidth: 1280,
    viewportHeight: 720,

    /**
     * `setupNodeEvents` é uma função especial que roda no ambiente Node.js do Cypress.
     * É aqui que configuramos plugins, pré-processadores e gerenciamos variáveis de ambiente
     * antes que os testes sejam executados no navegador.
     */
    async setupNodeEvents(on, config) {
      // 1. Registra o plugin do Cucumber no Cypress.
      await addCucumberPreprocessorPlugin(on, config);

      // 2. Configura o pré-processador de arquivos.
      // Ele é responsável por "traduzir" os arquivos .feature (Gherkin) para
      // algo que o Cypress consiga executar, usando o ESBuild para ser mais rápido.
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      // 3. Mapeia variáveis de ambiente para o Cypress.
      // Esta seção atua como uma "ponte", passando valores do `process.env` (carregados do .env)
      // para o objeto `config.env` do Cypress. Assim, podemos acessá-los nos testes
      // de forma segura usando `Cypress.env('NOME_DA_VARIAVEL')`.
      config.env.USER = process.env.CYPRESS_USER;
      config.env.PASSWORD = process.env.CYPRESS_PASSWORD;

      // É crucial retornar o objeto 'config' modificado para que o Cypress aplique as alterações.
      return config;
    },
  },
});