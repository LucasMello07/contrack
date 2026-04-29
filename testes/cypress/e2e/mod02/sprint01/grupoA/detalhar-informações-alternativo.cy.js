/// <reference types="cypress" />

describe('O objetivo desse teste é validar a funcionalidade de listagem de veículos', () => {
    beforeEach(() => {
        cy.visit('https://contrack.esw.dev.br/dashboard/veiculos')

    })
  it('Volta para a página original dos Veículos de Comunicação', () => {
    cy.get(':nth-child(1) > :nth-child(7) > .btn-info').click();
   cy.get('.forms-sample > .btn').click();

  })
})