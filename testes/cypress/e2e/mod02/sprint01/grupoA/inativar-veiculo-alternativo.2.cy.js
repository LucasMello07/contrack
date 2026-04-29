/// <reference types="cypress" />

describe('O objetivo desse teste é validar a funcionalidade da Inativação de veículos', () => {
    beforeEach(() => {

    cy.visit('https://contrack.esw.dev.br/dashboard/veiculos/');
    cy.get(':nth-child(2) > :nth-child(7) > .btn-danger').click();
    
  })



it('Realizar o cancelamento do Veículo de Comunicação', () => {
cy.get('#btnInativarVeiculo').click();
cy.get('.btn-danger').click();



    
}); });
