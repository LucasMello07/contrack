/// <reference types="cypress" />

describe('Login e Acesso à Listagem de Veículos de Comunicação', () => {

  beforeEach(() => {
    cy.visit('https://contrack.esw.dev.br/')
    cy.contains('Entrar').click()
    cy.get('input[name="email"]').type('mod2@gmail.com')
    cy.get('input[name="senha"]').type('12345678')
    cy.get('button[type="submit"]').click()
  })

 it('Deve logar como Administrador e acessar a listagem de veículos', () => {


  cy.location('pathname').should('include', '/dashboard');
  cy.get(':nth-child(8) > [data-toggle="collapse"] > .menu-title').click();


       cy.visit('/dashboard/veiculos');
  cy.get('table tbody tr', { timeout: 10000 }).should('have.length', 9);
});
  




})
