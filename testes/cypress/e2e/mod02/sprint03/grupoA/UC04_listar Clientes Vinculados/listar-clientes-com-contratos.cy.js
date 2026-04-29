/// <reference types="cypress" />

describe('Login', () => {

  beforeEach(() => {
    cy.visit('https://contrack.esw.dev.br/')
    cy.contains('Entrar').click()
    cy.get('input[name="email"]').type('mod2@gmail.com')
    cy.get('input[name="senha"]').type('12345678')
    cy.get('button[type="submit"]').click()
  })

  it('Listar Clientes com Contratos vinculados', () => {
    cy.get(':nth-child(2) > [data-toggle="collapse"] > .menu-title').click()
    cy.get('#exemplo > .nav > :nth-child(3) > .nav-link').click()
    cy.get(':nth-child(7) > [data-toggle="collapse"] > .menu-title').click()
    cy.get('#termosContratuais > .nav > .nav-item > .nav-link').click()
    cy.get(':nth-child(1) > .d-flex > .btn-info').click()
    cy.get('.mt-3 > .btn').click()

  })
}); 