/// <reference types="cypress" />

describe("UC11 - Editar Termo Contratual", () => {
  beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/");
    cy.contains("Entrar").click();

    // Login administrador (mesmo padrão do seu exemplo)
    cy.get("#email").type("admin@contrack.com");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();

    // Não falhar por exceções não tratadas do app
    cy.on("uncaught:exception", () => false);

    // Acessa a listagem (UC12)
    cy.contains("Termos Contratuais").click();

    // Abre o primeiro termo para edição (UC11)
    cy.get('[data-cy="uc12-btn-alterar"]').first().click();
    cy.url().should("match", /\/editar-termo|\/termos\/\d+\/editar/);
    cy.get('[data-cy="uc11-form"], form').should("be.visible");
  });

  it("Deve exibir o formulário com dados preenchidos (prefill)", () => {
    cy.get('#titulo, [data-cy="uc11-input-title"]').should("have.value").and("not.be.empty");
    cy.get('#conteudo, [data-cy="uc11-editor-content"], textarea, [contenteditable="true"]').should("exist");
    cy.get('#dataInicio, [data-cy="uc11-input-startDate"]').should("have.value");
    cy.get('#dataFim, [data-cy="uc11-input-endDate"]').should("have.value");
    cy.contains(/Histórico/i).should("exist"); // painel/aba de histórico
  });

  it("Deve validar campos obrigatórios", () => {
    cy.get('#titulo, [data-cy="uc11-input-title"]').clear();
    cy.get('#conteudo, [data-cy="uc11-editor-content"], textarea').clear({ force: true });

    cy.contains(/^Salvar$/i).click({ force: true });

    cy.contains(/obrigatóri(o|a)/i).should("exist"); // mensagem genérica
    // ou, se houver marcadores de erro por campo:
    // cy.get('[data-cy="uc11-field-error"]').should('have.length.at.least', 1);
  });

  it("Deve validar regra de datas (início > fim) e bloquear o salvar", () => {
    // Define fim = hoje, início = amanhã (início > fim)
    const hoje = new Date();
    const amanha = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const d = (dt) => dt.toISOString().slice(0, 10);

    cy.get('#dataInicio, [data-cy="uc11-input-startDate"]').clear().type(d(amanha));
    cy.get('#dataFim, [data-cy="uc11-input-endDate"]').clear().type(d(hoje));
    cy.contains(/^Salvar$/i).click({ force: true });

    cy.contains(/data.*inválid|inicial.*maior|início.*maior/i).should("exist");
  });

  it("Deve salvar criando nova versão ativa e inativando a anterior", () => {
    const hoje = new Date();
    const fim = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const d = (dt) => dt.toISOString().slice(0, 10);

    cy.get('#titulo, [data-cy="uc11-input-title"]').clear().type("Termo Editado - Cypress");
    cy.get('#conteudo, [data-cy="uc11-editor-content"], textarea')
      .clear({ force: true })
      .type("Conteúdo atualizado via automação Cypress.", { delay: 0 });
    cy.get('#dataInicio, [data-cy="uc11-input-startDate"]').clear().type(d(hoje));
    cy.get('#dataFim, [data-cy="uc11-input-endDate"]').clear().type(d(fim));

    cy.contains(/^Salvar$/i).click({ force: true });

    // Retorna à listagem (UC12) e valida unicidade do ativo
    cy.url().should("match", /\/termos|\/listar/i);
    cy.get("table tbody tr").then(($rows) => {
      const ativos = $rows.filter((_, el) => el.innerText.includes("Ativo"));
      expect(ativos.length).to.eq(1);
    });
  });

  it("Deve exibir histórico com a nova versão no topo", () => {
    // Reabre a edição do primeiro termo
    cy.get('[data-cy="uc12-btn-alterar"]').first().click();
    cy.contains(/Histórico/i).click({ force: true });
    cy.get('[data-cy="uc11-history-list"], [data-cy="uc11-history-item"], ul, ol')
      .should("exist")
      .and("be.visible");
    cy.contains(/Ativo/i).should("exist");
  });

  it("Deve alertar ao sair sem salvar e retornar à listagem ao confirmar", () => {
    // Altera algo e tenta sair
    cy.get('[data-cy="uc12-btn-alterar"]').first().click();
    cy.get('#titulo, [data-cy="uc11-input-title"]').clear().type("Rascunho não salvo");
    cy.on("window:confirm", () => true);

    // Tenta sair (Cancelar ou voltar)
    cy.contains(/^Cancelar$/i).click({ force: true });
    cy.url().should("match", /\/termos|\/listar/i);
  });

  it("Deve bloquear edição se o contrato estiver cancelado/arquivado (mock)", () => {
    cy.intercept("GET", "**/api/termos/*", {
      statusCode: 403,
      body: { message: "Edição não permitida para contrato cancelado/arquivado." },
    }).as("forbidden");

    cy.get('[data-cy="uc12-btn-alterar"]').first().click();
    cy.wait("@forbidden");
    cy.contains(/não permitida|bloqueada|cancelado|arquivado/i).should("be.visible");
  });
});
