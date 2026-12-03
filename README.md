# Cenários E2E — SauceDemo

Projeto de automação de testes end-to-end para a aplicação web [SauceDemo](https://www.saucedemo.com), usando Playwright e TypeScript. Desenvolvido como referência para prática de testes de interface escaláveis e manuteníveis, com foco em boas práticas de automação.

## Pré-requisitos para automação

- Os testes ficam em `src/ui/tests` e o Playwright está configurado para Chromium, Firefox e WebKit.
- O `playwright.config.ts` usa `ENV.UI_BASE_URL` como `baseURL` (padrão: `https://www.saucedemo.com`) e `data-test` como atributo dos test IDs.
- Os cenários TC-AUTH-01 a TC-AUTH-05 da seção de autenticação estão automatizados em `src/ui/tests/login.spec.ts`.
- Os cenários TC-INV-01 a TC-INV-05 da seção de inventário estão automatizados em `src/ui/tests/inventory.spec.ts`.

## Autenticação

| ID | Cenário | Ação | Resultado esperado |
|---|---|---|---|
| TC-AUTH-01 | Login com credenciais válidas | Entrar com o usuário padrão e a senha configurada. | A página de inventário é exibida com o título `Products` e a URL `/inventory.html`. |
| TC-AUTH-02 | Login com usuário bloqueado | Entrar com `locked_out_user` e a senha configurada. | O login não é concluído e é exibida a mensagem `Epic sadface: Sorry, this user has been locked out.` |
| TC-AUTH-03 | Login com credenciais inválidas | Entrar com o usuário e a senha inválidos definidos em `USERS.invalid`. | O login não é concluído e é exibida a mensagem `Epic sadface: Username and password do not match any user in this service`. |
| TC-AUTH-04 | Login sem usuário | Deixar o usuário vazio e preencher a senha padrão. | O login não é concluído e é exibida a mensagem `Epic sadface: Username is required`. |
| TC-AUTH-05 | Login sem senha | Preencher o usuário padrão e deixar a senha vazia. | O login não é concluído e é exibida a mensagem `Epic sadface: Password is required`. |

## Inventário

Os testes autenticam com o usuário padrão antes de cada cenário. A quantidade esperada e os nomes iniciais após a ordenação vêm de `src/data/ui-data.json`.

| ID | Cenário | Ação | Resultado esperado |
|---|---|---|---|
| TC-INV-01 | Exibir produtos | Abrir a página de inventário após o login. | São exibidos seis produtos. |
| TC-INV-02 | Ordenar de A a Z | Selecionar a ordenação `az`. | O primeiro produto é `Sauce Labs Backpack`. |
| TC-INV-03 | Ordenar de Z a A | Selecionar a ordenação `za`. | O primeiro produto é `Test.allTheThings() T-Shirt (Red)`. |
| TC-INV-04 | Ordenar por preço crescente | Selecionar a ordenação `lohi`. | O primeiro produto é `Sauce Labs Onesie`. |
| TC-INV-05 | Ordenar por preço decrescente | Selecionar a ordenação `hilo`. | O primeiro produto é `Sauce Labs Fleece Jacket`. |

## Execução

### Pré-requisitos

Antes de executar o projeto, certifique-se de possuir:

- [Node.js](https://nodejs.org/) versão 18 ou superior;
- npm instalado;
- Git instalado (opcional, para clonar o repositório).

### 1. Instalação e configuração

Clone o repositório e acesse a pasta do projeto. Em seguida, instale as dependências:

```bash
npm install
```
### 2. Instalação dos navegadores suportados

```bash
npx playwright install
```

### 3. Configuração do ambiente

```bash
cp .env.example .env
```
Edite o arquivo `.env` e insira os valores necessários para a execução dos testes.

### 4. Execução dos testes

````bash
# Executar todos os testes
npm run test

# Executar testes em modo headed
npm run test:headed

# Executar testes em modo ui
npm run test:ui

# Executar testes em modo debug
npm run test:debug
````


Na UI, selecione um teste e clique no ícone de **Run** para executá-lo; use o modo de depuração para acompanhar as ações e os resultados passo a passo.
