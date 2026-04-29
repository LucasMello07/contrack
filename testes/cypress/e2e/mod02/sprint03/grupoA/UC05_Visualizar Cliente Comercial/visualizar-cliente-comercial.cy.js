/// <reference types="cypress" />

describe('Login', () => {

  beforeEach(() => {
    cy.visit('https://contrack.esw.dev.br/')
    cy.contains('Entrar').click()
    cy.get('input[name="email"]').type('mod2@gmail.com')
    cy.get('input[name="senha"]').type('12345678')
    cy.get('button[type="submit"]').click()
  })

  

});