// LoginPage.js

class LoginPage {

    // --- Mapeamento de Elementos ---
    
    // Localiza o campo de e-mail pelo ID '#email'
    iptEmail = () => cy.get('#email');
    
    // Localiza o campo de senha pelo atributo 'data-testid'
    iptSenha = () => cy.get('[data-testid="senha"]');
    
    // Localiza o botão que contém o texto "Entrar"
    btnEntrar = () => cy.contains('button', 'Entrar');

    // --- Ações na Página ---

    /**
     * Realiza o login completo na aplicação.
     * Este método encapsula a sequência de ações do usuário (preencher campos e clicar no botão),
     * mas não contém validações (asserções). As validações devem ser feitas nos arquivos de steps.
     */
    doLogin(userEmail, password) {
        this.iptEmail().clear().type(userEmail);
        this.iptSenha().clear().type(password);
        this.btnEntrar().click();
    }
}

export default new LoginPage(); // Exporta uma instância da classe para ser usada nos steps