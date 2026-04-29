// UC#15 - Criar Cliente Comercial
// Objetivo: Garantir o sistema não realize a ação "Cadastrar" para um Email já existente

describe('UC#15 - Criar Cliente Comercial', () => {
    //Não cadastra o email repetido mas quebra a página (ERROR 103).
    it('Não realizar a ação "cadastrar" para email que ja existe', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')
        
        criarClienteComercial('00321897000177', '123456789', "TESTE LISTAGEM", "Contrack TESTES",
            '13870210', '485', "Casa A", "listagem@contrack.com.br", 
            '11912345688', "Testador")

        cy.task('dbDeleteTestCliente', {email: "listagem@contrack.com.br" });
        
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

        cy.contains('button', 'Salvar').click()
        cy.contains('button', 'OK').click()
}