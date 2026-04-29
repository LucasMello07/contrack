// UC#06 - Gerar Novo Contrato
// Objetivo: Garantir que o sistema crie e armazene novos contratos.

describe('UC#06 - Gerar Novo Contrato', () => {
    it('Gerar e armazenar um novo contrato', () => {
        cy.visit('http://localhost:8000/dashboard/contratos/cadastro/cliente')
        
        

    })
})
/* 
function listarClienteComercial(inputCNPJ, inputInscricaoEstadual, inputRazaoSocial, inputNomeFantasia, inputCEP, inputNumero,
    inputComplemento, inputEmail, inputTelefone, inputPessoaContato){
        cy.contains('a', 'Listagem').click({ force: true })

        cy.get('.card-body > .d-flex > .btn').click()
        cy.get('#inputCNPJ').type(inputCNPJ)
        cy.get('#inputInscricaoEstadual').type(inputInscricaoEstadual)
        cy.get('#inputRazaoSocial').type(inputRazaoSocial)
        cy.get('#inputNomeFantasia').type(inputNomeFantasia)
        cy.get('#inputCEP').type(inputCEP)
        cy.get('#inputNumero').type(inputNumero)
        cy.get('#inputComplemento').type(inputComplemento)
        cy.get('#inputDataFundacao').type("2025-01-01")
        cy.get('#inputEmail').type(inputEmail)
        cy.get('#inputTelefone').type(inputTelefone)
        cy.get('#inputPessoaContato').type(inputPessoaContato)

        cy.contains('button', 'Salvar').click()
        cy.contains('button', 'OK').click()

        cy.contains('td', 'TESTE').should('be.visible');
}
*/