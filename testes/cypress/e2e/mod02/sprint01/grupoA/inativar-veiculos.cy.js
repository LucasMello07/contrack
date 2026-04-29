/// <reference types="cypress" />

describe('Login e Acesso à Listagem de Veículos de Comunicação', () => {

  beforeEach(() => {
    cy.visit('https://contrack.esw.dev.br/')
    cy.contains('Entrar').click()
    cy.get('input[name="email"]').type('mod2@gmail.com')
    cy.get('input[name="senha"]').type('12345678')
    cy.get('button[type="submit"]').click()
  })

 it('Deve inativar um veículo de comunicação', () => {


  cy.location('pathname').should('include', '/dashboard');
  cy.get(':nth-child(8) > [data-toggle="collapse"] > .menu-title').click();


       cy.visit('/dashboard/veiculos');
       cy.get(':nth-child(8) > [data-toggle="collapse"] > .menu-title').click();
     cy.get('#veiculos > .nav > .nav-item > .nav-link').click();
     cy.get(':nth-child(3) > :nth-child(7) > .btn-danger').click();
       cy.get('[name="VCM_OBSERVACAO_STATUS"]').type('Inativando veículo para teste E2E Cypress.');
       cy.get('#btnInativarVeiculo').click();
       cy.get('.swal2-confirm').click();
       cy.get('.swal2-confirm').click();
 
});
  




})