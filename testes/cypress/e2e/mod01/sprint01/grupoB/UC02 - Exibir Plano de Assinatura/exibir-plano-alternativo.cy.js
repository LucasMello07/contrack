/// <reference types="cypress" />

describe("Caso alternativo - Redirecionar para login ao comprar plano", () => {
  beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/");
  });
  it("Deve redirecionar para login ao comprar plano", () => {
    cy.contains("Comprar Agora").click();

    cy.url().should("include", "/login");
  });
});
