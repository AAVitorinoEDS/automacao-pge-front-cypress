/**
 * @file commands.js
 * @description
 * Este arquivo é o local para criar comandos customizados e reutilizáveis do Cypress.
 * Comandos customizados ajudam a abstrair lógicas complexas ou repetitivas,
 * tornando seus testes mais limpos, legíveis e fáceis de manter.
 *
 * Exemplo prático: em vez de repetir os passos de login em vários testes,
 * criamos um único comando `cy.login()` que faz todo o trabalho.
 *
 * @see https://on.cypress.io/custom-commands
 */

// --- Comandos de Autenticação ---

/**
 * Realiza o login na aplicação via requisição de API.
 * @memberof Cypress.Chainable
 * @name loginViaApi
 * @description
 * Este comando faz uma requisição POST diretamente para o endpoint de login,
 * obtém o token de autenticação e o armazena no Local Storage.
 *
 * É a forma mais rápida e estável de autenticar um usuário, ideal para ser
 * usada em hooks (Before) ou no início de testes que requerem um usuário logado.
 *
 * @param {string} email - O e-mail do usuário a ser logado.
 * @param {string} password - A senha do usuário.
 *
 * @example
 * // Uso dentro de um teste ou hook
 * cy.loginViaApi('fulano@qa.com', 'teste');
 * cy.visit('/home'); // Visita a página já autenticado
 */
Cypress.Commands.add('loginViaApi', (email, password) => {
    cy.log(`Fazendo login via API com o usuário: ${email}`);

    // cy.request() faz uma requisição HTTP.
    cy.request({
        method: 'POST',
        // A URL do endpoint de login deve ser a URL completa.
        // É uma boa prática construí-la a partir da `baseUrl`.
        url: `${Cypress.config('baseUrl')}/login`,
        // O corpo da requisição com as credenciais do usuário.
        body: {
            email: email,
            password: password
        }
    }).then((response) => {
        // Valida se a requisição foi bem-sucedida.
        expect(response.status).to.equal(200);

        // Após a requisição, o Cypress extrai o token da resposta
        // e o armazena no Local Storage, simulando o que o front-end faria.
        // A chave ('serverest/userToken') pode variar dependendo da sua aplicação.
        cy.window().then((win) => {
            win.localStorage.setItem('serverest/userToken', response.body.authorization);
        });
    });
});

// Lembre-se de importar este arquivo no arquivo `cypress/support/e2e.js`
// para que os comandos fiquem disponíveis globalmente.
// Geralmente, a linha `import './commands'` já está presente lá.