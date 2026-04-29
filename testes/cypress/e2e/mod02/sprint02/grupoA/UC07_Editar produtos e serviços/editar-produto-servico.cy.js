/// <reference types="cypress" />

describe('Login', () => {

  beforeEach(() => {
    cy.visit('https://contrack.esw.dev.br/')
    cy.contains('Entrar').click()
    cy.get('input[name="email"]').type('mod2@gmail.com')
    cy.get('input[name="senha"]').type('12345678')
    cy.get('button[type="submit"]').click()
  })

 it('Editar produto ou serviço', () => {


  cy.location('pathname').should('include', '/dashboard');
  cy.get(':nth-child(8) > [data-toggle="collapse"] > .menu-title').click();

 cy.visit('/dashboard/produtos');
  cy.get(':nth-child(5) > [data-toggle="collapse"] > .menu-title').click();
  cy.get(':nth-child(6) > .btn-primary').click();
  cy.get('[name="PDT_NOME"]').clear().type('Teste E2E Cypress.');
  cy.get('[name="PDT_DESCRICAO"]').clear().type('Funcionamento.');
  cy.get('form > .btn-primary').click();


});

   

});
