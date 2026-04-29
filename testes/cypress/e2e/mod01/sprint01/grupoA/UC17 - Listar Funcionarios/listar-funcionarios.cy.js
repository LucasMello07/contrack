/// <reference types="cypress" />

describe('Login - Cenário Principal', () => {
  beforeEach(() => {
    cy.visit('https://contrack.esw.dev.br/')
    cy.contains('Entrar').click()
  })

  it('Deve logar com sucesso', () => {
    cy.get('#email').type('admin@contrack.com')
    cy.get('#senha').type('12345678')
    cy.get('button[type="submit"]').click()

    cy.url().should('include', '/dashboard')

        cy.get('a.nav-link[data-toggle="collapse"][aria-controls="funcionarios"]')
      .should('be.visible')
      .click();

    // Garante que o submenu abriu
    cy.get('#funcionarios').should('have.class', 'show');

    // Clica no item "Funcionarios" dentro do submenu
    cy.contains('#funcionarios a.nav-link', 'Funcionarios')
      .should('be.visible')
      .click();

    // Valida a URL da listagem
    cy.url().should('match', /\/dashboard\/funcionarios(\/)?$/);

    // Valida elementos-chave da tela
    cy.contains('h4.card-title', 'Tabela de Funcionários').should('be.visible');
    cy.get('#funcionarios-table').should('exist'); // a tabela está presente
  });
});



