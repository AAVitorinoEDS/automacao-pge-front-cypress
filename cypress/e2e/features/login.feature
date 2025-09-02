# language: pt

Funcionalidade: Autenticação de usuário
    Como um usuário teste,
    Eu quero efetuar login o sistema Serverest
    E visualizar a tela inicial do sistema

Cenário: Login co credenciais válidas
    Dado que estou na tela de login do sistema Serverest
    Quando faço login usando credenciais válidas
    Então sou redirecionado para a tela inicial do sistema