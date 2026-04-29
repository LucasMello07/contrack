// UC#17 - Editar Cliente Comercial
// Objetivo: Garantir que a tela permita edições nas informações de cadastro do clientes comerciais.

describe('UC#17 - Editar Cliente Comercial', () => {
    const CNPJ_ORIGINAL = '00222333000199';

    before(() => {
        cy.task('dbSnapshotClienteComercial', { cnpj: CNPJ_ORIGINAL })
            .then((snap) => {
                expect(snap, 'cliente existente para snapshot').to.not.be.null;
                cy.wrap(snap).as('snapAnterior');
            });
    });

    it('Executar a função "Editar" para um cadastro de clientes comerciais', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')

        editarClienteComercial('00999777000155', '987654321', "TESTE EDITAR CONTRACK", "CONTRACK",
            '13870210', '480', "Nenhum", "Casa B", '11912348765', "Testador")
    });

    after(() => {
        cy.get('@snapAnterior').then((snap) => {
            cy.task('dbRestoreClienteComercial', { before: snap })
                .then((ok) => expect(ok, 'restore executado').to.be.true);
        });
    });
});

function editarClienteComercial(inputCNPJ, inputInscricaoEstadual, inputRazaoSocial, inputNomeFantasia, inputCEP, inputNumero,
    inputComplemento, inputEmail, inputTelefone, inputPessoaContato) {

    cy.get(':nth-child(19) > .btn').click()
    cy.get('#inputCNPJ').clear()
    cy.get('#inputCNPJ').type(inputCNPJ)

    cy.get('#inputInscricaoEstadual').clear()
    cy.get('#inputInscricaoEstadual').type(inputInscricaoEstadual)

    cy.get('#inputRazaoSocial').clear()
    cy.get('#inputRazaoSocial').type(inputRazaoSocial)

    cy.get('#inputNomeFantasia').clear()
    cy.get('#inputNomeFantasia').type(inputNomeFantasia)

    cy.get('#inputCEP').clear()
    cy.get('#inputCEP').type(inputCEP)

    cy.get('#inputNumero').clear()
    cy.get('#inputNumero').type(inputNumero)

    cy.get('#inputComplemento').clear()
    cy.get('#inputComplemento').type(inputComplemento)

    cy.get('#inputDataFundacao').type("2025-01-01")
    cy.get('#inputEmail').focus()

    cy.get('#inputTelefone').clear()
    cy.get('#inputTelefone').type(inputTelefone)

    cy.get('#inputPessoaContato').clear()
    cy.get('#inputPessoaContato').type(inputPessoaContato)

    cy.contains('button', 'Salvar Alterações').click()
    cy.contains('button', 'OK').click()
}
