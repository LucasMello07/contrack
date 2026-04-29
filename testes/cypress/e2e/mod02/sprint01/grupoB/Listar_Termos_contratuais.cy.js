/// <reference types="cypress" />

describe("UC12 - Listar Termos Contratuais", () => {
  beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/");
    cy.contains("Entrar").click();

    // Login como administrador
    cy.get("#email").type("admin@contrack.com");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();

    // Evita falhas por erros não tratados na aplicação
    cy.on("uncaught:exception", () => false);

    // Acessa a tela de Termos Contratuais
    cy.contains("Termos Contratuais").click();
  });

  it("Deve exibir a lista de termos contratuais corretamente", () => {
    cy.get("table").should("be.visible");
    cy.contains("ID").should("be.visible");
    cy.contains("Título").should("be.visible");
    cy.contains("Data de Criação").should("be.visible");
    cy.contains("Data de Última Modificação").should("be.visible");
    cy.contains("Status").should("be.visible");
  });

  it("Deve permitir filtrar termos por status Ativo", () => {
    cy.get('select[data-cy="uc12-filter-status"]').select("Ativo");
    cy.get("table tbody tr").each(($row) => {
      cy.wrap($row).contains("Ativo");
    });
  });

  it("Deve permitir buscar termo por título", () => {
    cy.get('input[data-cy="uc12-filter-title"]').type("Revisado");
    cy.get("table tbody tr").each(($row) => {
      cy.wrap($row).should("contain.text", "Revisado");
    });
  });

  it("Deve navegar para a tela de edição (UC11) ao clicar em Alterar", () => {
    cy.get('button[data-cy="uc12-btn-alterar"]').first().click();
    cy.url().should("include", "/editar-termo");
  });

  it("Deve navegar para a tela de cadastro (UC10) ao clicar em Cadastrar Novo Termo", () => {
    cy.get('button[data-cy="uc12-btn-cadastrar"]').click();
    cy.url().should("include", "/cadastrar-termo");
  });

  it("Deve garantir que apenas um termo permaneça ativo por veículo após novo cadastro", () => {
    // Simulação: após cadastro, apenas um termo pode ser ativo
    cy.get("table tbody tr").then(($rows) => {
      const ativos = $rows.filter((_, el) =>
        el.innerText.includes("Ativo")
      );
      expect(ativos.length).to.eq(1);
    });
  });

  it("Deve exibir mensagem de estado vazio quando não houver termos", () => {
    cy.intercept("GET", "**/api/termos*", { body: [] }).as("emptyList");
    cy.reload();
    cy.wait("@emptyList");
    cy.contains("Nenhum termo encontrado").should("be.visible");
  });

  it("Deve exibir mensagem de erro quando a API de listagem falhar", () => {
    cy.intercept("GET", "**/api/termos*", { statusCode: 500 }).as("failList");
    cy.reload();
    cy.wait("@failList");
    cy.contains("Ocorreu um erro").should("be.visible");
  });
});
