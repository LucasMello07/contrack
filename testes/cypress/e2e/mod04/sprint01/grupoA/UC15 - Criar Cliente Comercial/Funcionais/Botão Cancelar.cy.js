// UC#15 - Criar Cliente Comercial
// Objetivo: Garantir que o sistema cancele a ação de cadastrar cliente comercial

describe('UC#15 - Criar Cliente Comercial', () => {
    it('Executar a ação "cancelar" para o cadastro de clientes comerciais', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')
        
        criarClienteComercial('00321897000177', '123456789', "TESTE LISTAGEM", "Contrack TESTES",
            '13870210', '485', "Casa A", "testecadastrar@contrack.com.br", 
            '11912345688', "Testador")
        
    })
});

function criarClienteComercial(inputCNPJ, inputInscricaoEstadual, inputRazaoSocial, inputNomeFantasia, inputCEP, inputNumero,
    inputComplemento, inputEmail, inputTelefone, inputPessoaContato){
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

        cy.contains('a', 'Cancelar').click()
}