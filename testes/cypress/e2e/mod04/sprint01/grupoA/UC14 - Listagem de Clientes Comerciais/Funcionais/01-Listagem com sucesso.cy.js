// UC#14 - Listagem de Clientes Comerciais
// Objetivo: Garantir que exibe uma listagem de clientes comerciais vinculados ao usuário logado.

describe('UC#14 - Listagem de Clientes Comerciais', () => {
    it('Executar a função "Listar" para a tabela clientes comerciais', () => {
        cy.visit('http://localhost:8000/dashboard')
        
        listarClienteComercial('00111897000188', '123456789', "TESTE LISTAGEM", "Contrack TESTES",
            '06170-450', '485', "nenhum", "testelistagem@contrack.com.br", 
            '11912345678', "Testador")

            
        cy.task('dbDeleteTestCliente', {email: "testelistagem@contrack.com.br" });

    })
})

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
