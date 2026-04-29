/// <reference types="cypress" />

const NomeFantasia = "Rádio Energia FM";
const RazaoSocial = "Energia Comunicação e Entretenimento Ltda.";
const CNPJ = "45.678.912/0001-34";
const InscricaoEstadual = "123.456.789.112";
const Logradouro = "Avenida das Américas";
const Numero = "1450";
const Complemento = "Sala 302 – Torre Norte";
const Bairro = "Centro";
const Cidade = "São Paulo";
const Estado = "SP";
const CEP = "01045-000";
const Telefone = "(11) 3456-7890";
const DataFundacao = "2008-03-12";
const SiteEmpresa = "https://www.radioenergiafm.com.br";
const MidiaKit = "https://www.radioenergiafm.com.br/midiakit.pdf";
const Email = "contato@radioenergia.com";
const Senha = "12345678";

describe("O objetivo desse teste é validar a funcionalidade de cadastro de uma empresa do tipo Rádio", () => {
  beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/");
  });

  it("Realizar o Cadastro de uma empresa do tipo Rádio e verificar o Banco de Dados", () => {
    cy.contains("Entrar").click();
    cy.contains("Cadastre-se").click();

    cy.contains("Rádio").click();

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
    cy.get("#linkMidia").type(MidiaKit);

    cy.get("#termosCondicoes").check();

    cy.get('button[type="submit"]').click();

    cy.wait(2000);
  });
});
