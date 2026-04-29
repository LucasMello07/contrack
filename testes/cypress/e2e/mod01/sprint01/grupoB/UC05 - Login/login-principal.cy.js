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
  })

})
