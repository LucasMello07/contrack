/// <reference types="cypress" />

describe("Deve trocar de Plano de Assinatura e verificar a alteração", () => {
  beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/");
    cy.contains("Entrar").click();
    cy.get("#email").type("contato@radioviva.com.br");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();
  });
  it("Deve trocar o plano de assinatura para Premium e verificar", () => {
    cy.get('img[alt="profile"]').click();
    cy.contains("Gerenciar Plano de Assinatura").click();
    cy.contains("Assinar Agora").click();
    cy.contains("Confirmar Pagamento").should("exist");
    cy.get('img[alt="profile"]').click();
    cy.contains("Gerenciar Plano de Assinatura").click();

    cy.contains("Continuar no Prata").should("exist");
  });
});
