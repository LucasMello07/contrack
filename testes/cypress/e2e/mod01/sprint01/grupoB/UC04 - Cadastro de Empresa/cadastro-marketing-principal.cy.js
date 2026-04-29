/// <reference types="cypress" />

const NomeFantasia = "Impacto Marketing Digital";
const RazaoSocial = "Impacto Estratégias de Comunicação Ltda.";
const CNPJ = "38.921.654 /0001 - 77";
const InscricaoEstadual = "256.478.912.005";
const Logradouro = "Rua da Inovação";
const Numero = "820";
const Complemento = "Conjunto 45 – Edifício Vision Tower";
const Bairro = "Vila Olímpia";
const Cidade = "São Paulo";
const Estado = "SP";
const CEP = "04546 - 100";
const Telefone = "(11) 4002 - 8922";
const DataFundacao = "2015-09-05";
const SiteEmpresa = "https://www.impactomkt.com.br";
const Email = "contato@impactomkt.com";
const Senha = "12345678";

describe("O objetivo desse teste é validar a funcionalidade de cadastro de uma empresa do tipo Marketing", () => {
  beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/");
  });

  it("Realizar o Cadastro de uma empresa do tipo Marketing e verificar o Banco de Dados", () => {
    cy.contains("Entrar").click();
    cy.contains("Cadastre-se").click();

    cy.contains("Agência de Marketing").click();

    cy.get("#email").type(Email);
    cy.get("#senha").type(Senha);

    cy.get("#nomeFantasia").type(NomeFantasia);
    cy.get("#razaoSocial").type(RazaoSocial);
    cy.get("#cnpj").type(CNPJ);
    cy.get("#inscricaoEstadual").type(InscricaoEstadual);

    cy.get("#logradouro").type(Logradouro);
    cy.get("#numero").type(Numero);
    cy.get("#complemento").type(Complemento);
    cy.get("#bairro").type(Bairro);
    cy.get("#cidade").type(Cidade);
    cy.get("#estado").select(Estado);
    cy.get("#cep").type(CEP);
    cy.get("#telefone").type(Telefone);
    cy.get("#dataFundacao").type(DataFundacao);
    cy.get("#site").type(SiteEmpresa);

    cy.get("#termosCondicoes").check();

    cy.get('button[type="submit"]').click();

    cy.wait(2000);
  });
});
