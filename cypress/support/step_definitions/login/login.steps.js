/**
 * @file Contém a implementação (código) dos steps definidos no arquivo login.feature.
 * Este arquivo "cola" as frases em Gherkin com as ações de automação do Cypress.
 */

// Importa os "passos" do Cucumber e os renomeia para português para maior legibilidade
import { Given as Dado, When as Quando, Then as Então } from '@badeball/cypress-cucumber-preprocessor';

// Importa a instância única da LoginPage, garantindo que o nome do arquivo no caminho
// seja exatamente igual ao nome do arquivo físico (UpperCamelCase).

import loginPage from '../../../pages/LoginPage';

// --- Steps Reutilizáveis ---

/**
 * @step Dado que estou na tela de login do sistema Serverest
 */
Dado('que estou na tela de login do sistema Serverest', () => {
    cy.visit('/login');
});

// --- Cenário: Login com credenciais válidas ---

/**
 * @step Quando faço login usando credenciais válidas
 */
Quando('faço login usando credenciais válidas', () => {
    const userEmail = Cypress.env('USER');
    const password = Cypress.env('PASSWORD');
    
    loginPage.doLogin(userEmail, password);
});

/**
 * @step Então sou redirecionado para a tela inicial do sistema
 */
Então('sou redirecionado para a tela inicial do sistema', () => {
    cy.location('pathname', { timeout: 10000 }).should('eq', '/home');
});