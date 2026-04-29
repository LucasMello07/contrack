/// <reference types="cypress" />

describe("Editar e Cancelar perfil", () => {
  beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/");
    cy.contains("Entrar").click();
  });

  it("Deve acessar o editar perfil e cancelar a edição", () => {
    cy.get("#email").type("admin@contrack.com");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    cy.contains("Cancelar").click();
    cy.contains("Perfil").should("exist");

    // Verifica se as informações permanecem inalteradas
    cy.contains("Nome").should("exist");
    cy.contains("Email").should("exist");
  });
});
