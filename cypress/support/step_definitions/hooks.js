/**
 * @file hooks.js
 * @description Este arquivo define "ganchos" (hooks) globais que são executados
 * antes (Before) ou depois (After) de cada cenário de teste.
 * É o local ideal para tarefas de setup (preparação) e teardown (limpeza).
 */

import { Before, After } from '@badeball/cypress-cucumber-preprocessor';

// O hook 'Before' é executado uma vez antes do início de CADA cenário.
Before(() => {
    // Exemplo: Limpar o localStorage para garantir que os testes comecem "limpos",
    // evitando que a sessão de um teste interfira no próximo.
    cy.clearLocalStorage();
    cy.log('Hook Before: Local storage foi limpo.');
});

// O hook 'After' é executado uma vez após a finalização de CADA cenário.
After(() => {
    // Exemplo: Logar uma mensagem ao final de cada cenário para facilitar a depuração.
    cy.log('Hook After: Cenário finalizado.');
});