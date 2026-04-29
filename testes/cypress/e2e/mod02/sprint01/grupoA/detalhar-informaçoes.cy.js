/// <reference types="cypress" />

describe('O objetivo desse teste é validar a funcionalidade de listagem de veículos', () => {
    beforeEach(() => {
            cy.visit('https://contrack.esw.dev.br/')
            cy.contains('Entrar').click()
            cy.get('input[name="email"]').type('mod2@gmail.com')
            cy.get('input[name="senha"]').type('12345678')
            cy.get('button[type="submit"]').click()

    })
  it('Volta para a página original dos Veículos de Comunicação', () => {
    cy.get(':nth-child(1) > :nth-child(7) > .btn-info').click();

  })

});
