# Automação de Testes Front-End (PGE-RJ) com Cypress

Projeto de automação de testes E2E para o front-end do **[Nome do Projeto]** da PGE-RJ, utilizando Cypress e Cucumber (BDD).

## 📋 Tabela de Conteúdos

  - [Pré-requisitos](https://www.google.com/search?q=%23-pr%C3%A9-requisitos)
  - [Instalação](https://www.google.com/search?q=%23-instala%C3%A7%C3%A3o)
  - [Como Executar os Testes](https://www.google.com/search?q=%23%EF%B8%8F-como-executar-os-testes)
  - [Relatórios de Teste](https://www.google.com/search?q=%23-relat%C3%B3rios-de-teste)
  - [Estrutura do Projeto](https://www.google.com/search?q=%23-estrutura-do-projeto)
  - [Fluxo para Escrita de Testes](https://www.google.com/search?q=%23-fluxo-para-escrita-de-testes)
  - [Convenções e Boas Práticas](https://www.google.com/search?q=%23-conven%C3%A7%C3%B5es-e-boas-pr%C3%A1ticas)

## 🔧 Pré-requisitos

É necessário ter o **Node.js** e um gerenciador de pacotes (**NPM** ou **Yarn**) instalados.

> Este projeto foi desenvolvido e testado com as versões `v22.19.0` do Node.js e `10.9.3` do NPM. É recomendado utilizar versões compatíveis.

## 🚀 Instalação

Siga os passos abaixo para configurar o ambiente de desenvolvimento localmente.

1.  **Clone o repositório:**

    ```bash
    git clone https://github.com/ngqqa/seu-repositorio.git
    cd seu-repositorio
    ```

2.  **Instale as dependências:**

    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    Copie o arquivo de exemplo `env.example` e renomeie-o para `.env`.

    ```bash
    cp env.example .env
    ```

    Depois, abra o arquivo `.env` e preencha com os valores corretos para o seu ambiente.

4.  **(Opcional) Configure o `package.json`:**
    Ajuste as informações do projeto, como `name`, `version` e `author` no arquivo `package.json`, se necessário.

## ▶️ Como Executar os Testes

### Modo Interativo (Test Runner)

Ideal para desenvolver e depurar testes, pois abre a interface gráfica do Cypress.

```bash
npx cypress open
```

Na interface, selecione o tipo de teste (E2E) e o navegador para iniciar a execução.

### Modo Headless

Executa todos os testes em segundo plano, sem abrir o navegador. Ideal para validações completas e integração contínua (CI/CD).

```bash
npm run test
```

## 📊 Relatórios de Teste

Após a execução em modo *headless* (`npm run test`), o relatório de testes em HTML é gerado automaticamente. O caminho para o relatório será exibido no console ao final da execução. Geralmente, ele se encontra em: `cypress/e2e/reports/index.html`.

## 📂 Estrutura do Projeto

```
/
├── .vscode/                     # Configurações do VS Code
├── cypress/
│   ├── cucumber-json/           # Destino dos relatórios brutos em JSON
│   ├── e2e/
│   │   ├── features/
│   │   │   └── login.feature    # Arquivos Gherkin com os cenários
│   │   ├── pages/
│   │   │   └── LoginPage.js     # Page Objects com seletores e métodos
│   │   └── reports/             # Destino dos relatórios HTML gerados
│   ├── fixtures/                # Massa de dados estática (fixtures)
│   └── support/
│       ├── step_definitions/
│       │   ├── login/
│       │   │   └── login.steps.js # Implementação dos passos (steps)
│       │   └── hooks.js           # Hooks (Before, After) para os testes
│       ├── commands.js          # Comandos customizados do Cypress
│       └── e2e.js               # Configurações globais de suporte
│
├── node_modules/                # Dependências do projeto
├── .cypress-cucumber-preprocessorrc.json # Configs do pré-processador do Cucumber
├── .env                         # Arquivo com variáveis de ambiente (local)
├── .gitignore                   # Arquivos e pastas ignorados pelo Git
├── cypress.config.js            # Arquivo principal de configuração do Cypress
├── env.example                  # Exemplo de arquivo de variáveis de ambiente
├── generate-report.js           # Script para gerar o relatório HTML
├── package.json                 # Dependências e scripts do projeto
└── run-tests.js                 # (Opcional) Script para executar testes via código
```

## ✍️ Fluxo para Escrita de Testes

1.  **Crie ou edite a `.feature`:** Adicione um novo cenário em um arquivo Gherkin existente ou crie um novo arquivo em `cypress/e2e/features/`.
2.  **Mapeie a página:** Na classe `Page.js` correspondente (em `cypress/e2e/pages/`), adicione os seletores dos elementos e os métodos de ação necessários para o seu cenário.
3.  **Implemente os Steps:** No arquivo `.steps.js` correspondente (em `cypress/support/step_definitions/`), implemente o código para cada passo (Given, When, Then) do seu cenário, utilizando os métodos criados no Page Object.

## ✨ Convenções e Boas Práticas

> **Nomenclatura de Arquivos:**
> Utilize o mesmo nome base da *feature* para seus arquivos relacionados.
>
>   * **Exemplo:** `minhaFeature.feature` terá os arquivos `MinhaFeaturePage.js` e `minhaFeature.steps.js`.

> **Padrão de Nomenclatura (Case):**
>
>   * **lowerCamelCase** para arquivos `.feature` e `.steps.js` (ex: `loginUsuario.feature`).
>   * **UpperCamelCase** para classes `Page.js` (ex: `LoginUsuarioPage.js`).

> **Separação de Responsabilidades:**
>
>   * Classes `Page.js` devem conter apenas seletores e métodos de interação com a página (clicar, preencher, etc.).
>   * **Nunca** implemente asserções (`expect`, `should`) dentro das classes `Page.js`. O local correto para as validações é nos arquivos `steps.js`.

>**Segurança:**
>
> Adicionar qualquer pasta/arquivo que contenha dados sensíveis ao arquivo .gitignore
>   * conexão com banco de dados
>   
>   * use variáveis de ambiente para dados sensíveis