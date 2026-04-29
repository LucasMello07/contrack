# Testes em Cypress

## 🛠 Ferramentas Necessárias
- Node - Versão v22.18.0

## 🚀 Como Iniciar?
- No VSCode entre na pasta `testes`;
- Digite `npm i`;
- Digite `npx cypress open` para abrir o cypress ou 
    `npx cypress run` para rodas os testes no terminal

## 📁 Estrutura do Projeto

cypress/
└─ e2e
   ├─ mod1
   │  └─ sprint01
   │     ├─ grupoA
   │     │  ├─ UC01
   │     │  │  ├─ teste.cy.js
   │     │  │  └─ teste2.cy.js
   │     │  └─ UC02
   │     └─ grupoB/
   │        └─ ..
   ├─ mod02/
   │  └─ ..
   └─ ..

### e2e:
armazenar os scripts de testes;

### exemplo de nome de arquivo de teste:
visualizar-perfil-principal.cy.js
editar-contrato-alternativo.cy.js
cadastrar-radio-equivalencia.cy.js

### obs.:
para cada it criado no arquivo de teste -> adicionar ele na planilha de testes