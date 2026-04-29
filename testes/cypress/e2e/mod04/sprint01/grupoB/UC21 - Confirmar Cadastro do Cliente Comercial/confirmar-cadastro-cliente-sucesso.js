// UC#21 - Confirmar o cadastro dos Clientes Comerciais
// Objetivo: O sistema deve criar um cliente para a realização do cadastro e mandar um email de confirmação ao cliente.

describe('UC#21 - Confirmar o cadastro dos Clientes Comerciais', () => {
    it('Criar um cliente"', () => {
        cy.visit('https://contrack.esw.dev.br/dashboard/clientesComerciais/')

        criarClienteComercial('0032189123467', '123456789', "TESTE Confirm Cadastro", "Marco",
            '13874000', '485', "casa", "marcomberto@gmail.com", 
            '11912345688', "Testador")

        

    })

    // it('Cliente confirma cadastro via token de cadastro"', () => {
    //     cy.visit('https://contrack.esw.dev.br/dashboard/clientesComerciais/confirmacao/68e3aef372a16')

    //     cy.get('[name="senha"]').type("123mudar")
    //     cy.get('[name="confirmar_senha"]').type("123mudar")
    //     cy.get('.btn').click()

        

        

    // })

    // it('Cliente entra no contrack com sucesso"', () => {
    //     cy.visit('https://contrack.esw.dev.br/login')

    //     cy.get('[name="email"]').type("marcomberto@gmail.com")
    //     cy.get('[name="senha"]').type("123mudar")
    //     cy.get('.btn').click()

        

        

    // })

    // it('So pra deletar o banco"', () => {

    //     cy.task('dbDeleteTestCliente', {email: "marcomberto@gmail.com" });

    // })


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
        cy.get('#inputDataFundacao').type("2003-07-01")
        cy.get('#inputEmail').type(inputEmail)
        cy.get('#inputTelefone').type(inputTelefone)
        cy.get('#inputPessoaContato').type(inputPessoaContato)

        cy.contains('button', 'Salvar').click()
        cy.contains('button', 'OK').click()
}