/// <reference types="cypress" />

describe("Editar e Verificar o Visualizar Perfil", () => {
  beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/");
    cy.contains("Entrar").click();
  });

  it("Deve editar e visualizar perfil do administrador corretamente", () => {
    cy.get("#email").type("admin@contrack.com");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    cy.get("#nome").clear().type("Administrador Teste");
    cy.get("#telefone").clear().type("11999998888");
    cy.get("#genero").select("Masculino");

    cy.contains("Atualizar").click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Visualizar perfil").click();

    cy.get("#email").should("have.value", "admin@contrack.com");
    cy.get("#nome").should("have.value", "Administrador Teste");
    cy.get("#telefone")
      .invoke("val")
      .then((val) => {
        expect(val.replace(/\D/g, "")).to.equal("11999998888");
      });
    cy.get("#genero").should("have.value", "Masculino");

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    cy.get("#nome").clear().type("Luis Fernando");
    cy.get("#telefone").clear().type("11912345678");
    cy.get("#genero").select("Outro");

    cy.contains("Atualizar").click();
  });

  it("Deve editar e visualizar perfil do operador corretamente", () => {
    cy.get("#email").type("viktorblask@contrack.com");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    cy.get("#nome").clear().type("Operador Teste");
    cy.get("#telefone").clear().type("11911112222");
    cy.get("#genero").select("Outro");

    cy.contains("Atualizar").click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Visualizar perfil").click();

    cy.get("#email").should("have.value", "viktorblask@contrack.com");
    cy.get("#nome").should("have.value", "Operador Teste");
    cy.get("#telefone")
      .invoke("val")
      .then((val) => {
        expect(val.replace(/\D/g, "")).to.equal("11911112222");
      });
    cy.get("#genero").should("have.value", "Outro");

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    cy.get("#nome").clear().type("Viktor Blasck");
    cy.get("#telefone").clear().type("11987654321");
    cy.get("#genero").select("Masculino");

    cy.contains("Atualizar").click();
  });

  it("Deve editar e visualizar perfil da rádio corretamente", () => {
    cy.get("#email").type("contato@radioviva.com.br");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    // cy.get("#razaoSocial").clear().type("Rádio Teste Ltda");
    cy.get("#telefone").clear().type("1133334444");
    //cy.get("#assinatura").clear().type("123");
    cy.contains("Atualizar").click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Visualizar perfil").click();

    cy.get("#email").should("have.value", "contato@radioviva.com.br");
    // cy.get("#razaoSocial").should("have.value", "Rádio Teste Ltda");
    cy.get("#telefone")
      .invoke("val")
      .then((val) => {
        expect(val.replace(/\D/g, "")).to.equal("1133334444");
      });

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    // cy.get("#razaoSocial").clear().type("Rádio Viva FM Ltda");
    cy.get("#telefone").clear().type("1132109876");

    cy.contains("Atualizar").click();
  });

  it("Deve editar e visualizar perfil da agência de marketing corretamente", () => {
    cy.get("#email").type("contato@impactodigital.com.br");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    cy.on("uncaught:exception", (err, runnable) => false);

    cy.get("#nomeFantasia").clear().type("Agência Teste Ltda");
    cy.get("#telefone").clear().type("1132223344");

    cy.contains("Atualizar").click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Visualizar perfil").click();
    cy.get("#email").should("have.value", "contato@impactodigital.com.br");
    cy.get("#nomeFantasia").should("have.value", "Agência Teste Ltda");
    cy.get("#telefone")
      .invoke("val")
      .then((val) => {
        expect(val.replace(/\D/g, "")).to.equal("1132223344");
      });
    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();
    cy.get("#nomeFantasia").clear().type("Impacto Digital Ltda");
    cy.get("#telefone").clear().type("1134455667");
    cy.contains("Atualizar").click();
  });

  it("Deve editar e visualizar perfil do funcionário da rádio corretamente", () => {
    cy.get("#email").type("bethanyz@gmail.com");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    //cy.get("#nome").clear().type("Funcionária Teste Rádio");
    cy.get("#telefone").clear().type("11955556666");
    cy.get("#genero").select("Outro");

    cy.contains("Atualizar").click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Visualizar perfil").click();

    cy.get("#email").should("have.value", "bethanyz@gmail.com");
    // cy.get("#nome").should("have.value", "Funcionária Teste Rádio");
    cy.get("#telefone")
      .invoke("val")
      .then((val) => {
        expect(val.replace(/\D/g, "")).to.equal("11955556666");
      });
    cy.get("#genero").should("have.value", "Outro");

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    // cy.get("#nome").clear().type("Bethany Sylvatica");
    cy.get("#telefone").clear().type("11933445566");
    cy.get("#genero").select("Feminino");

    cy.contains("Atualizar").click();
  });

  it("Deve editar e visualizar perfil do funcionário da agência corretamente", () => {
    cy.get("#email").type("nicholasmeizikas@gmail.com");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    // cy.get("#nome").clear().type("Funcionário Teste Agência");
    cy.get("#telefone").clear().type("11966667777");
    cy.get("#genero").select("Outro");

    cy.contains("Atualizar").click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Visualizar perfil").click();

    cy.get("#email").should("have.value", "nicholasmeizikas@gmail.com");
    // cy.get("#nome").should("have.value", "Funcionário Teste Agência");
    cy.get("#telefone")
      .invoke("val")
      .then((val) => {
        expect(val.replace(/\D/g, "")).to.equal("11966667777");
      });
    cy.get("#genero").should("have.value", "Outro");

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    // cy.get("#nome").clear().type("Nicholas Meizikas");
    cy.get("#telefone").clear().type("11944556677");
    cy.get("#genero").select("Masculino");

    cy.contains("Atualizar").click();
  });

  it("Deve editar e visualizar perfil do cliente corretamente", () => {
    cy.get("#email").type("contato@novaerapub.com.br");
    cy.get("#senha").type("12345678");
    cy.get('button[type="submit"]').click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    cy.on("uncaught:exception", (err, runnable) => false);

    // cy.get("#razaoSocial").clear().type("Cliente Teste Ltda");
    cy.get("#telefone").clear().type("1130001122");

    cy.contains("Atualizar").click();

    cy.get('img[alt="profile"]').click();
    cy.contains("Visualizar perfil").click();

    cy.get("#email").should("have.value", "contato@novaerapub.com.br");
    // cy.get("#razaoSocial").should("have.value", "Cliente Teste Ltda");
    cy.get("#telefone")
      .invoke("val")
      .then((val) => {
        expect(val.replace(/\D/g, "")).to.equal("1130001122");
      });

    cy.get('img[alt="profile"]').click();
    cy.contains("Editar perfil").click();

    // cy.get("#razaoSocial").clear().type("Nova Era Publicidade Ltda");
    cy.get("#telefone").clear().type("1133557799");

    cy.contains("Atualizar").click();
  });
});
