/// <reference types="cypress" />

describe("Deve exibir o plano de assinatura", () => {
  beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/");
  });
  it("Deve mostrar os planos", () => {
    cy.contains("Free").should("exist");
    cy.contains("Bronze").should("exist");
    cy.contains("Prata").should("exist");
    cy.contains("Ouro").should("exist");
    cy.contains("Diamante").should("exist");
  });
});
