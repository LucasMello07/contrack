/// <reference types="cypress" />

describe("Deve cancelar a troca de plano", () => {
  beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/");
    cy.contains("Entrar").click();
    cy.get("#email").type("contato@radioviva.com.br");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();
  });
  it("Deve cancelar a troca de plano e verificar", () => {
    cy.get('img[alt="profile"]').click();
    cy.contains("Gerenciar Plano de Assinatura").click();
    cy.contains("Continuar no Prata").click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Gerenciar Plano de Assinatura").click();
    cy.contains("Continuar no Prata").should("exist");
  });
});
