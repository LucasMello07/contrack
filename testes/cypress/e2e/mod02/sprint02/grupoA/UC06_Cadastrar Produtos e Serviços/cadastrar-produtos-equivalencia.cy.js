/// <reference types="cypress" />

describe('Login', () => {

  beforeEach(() => {
    cy.visit('https://contrack.esw.dev.br/')
    cy.contains('Entrar').click()
    cy.get('input[name="email"]').type('mod2@gmail.com')
    cy.get('input[name="senha"]').type('12345678')
    cy.get('button[type="submit"]').click()
  })

    it('Cadastrar produto ou serviço', () => {
          cy.location('pathname').should('include', '/dashboard');
          cy.get(':nth-child(8) > [data-toggle="collapse"] > .menu-title').click();


        cy.visit('/dashboard/produtos');
        cy.get('#produtosServicos > .nav > :nth-child(2) > .nav-link').click();
        cy.get('[name="PDT_NOME"]').type('Testemunhal');
        cy.get('[name="PDT_DESCRICAO"]').type('Produto Testemunhal');
        cy.get('[name="FK_VEICULOS_COMUNICACAO_VCM_ID"]').select('');
        cy.get('.forms-sample > .btn-primary').click();
        
    });


});