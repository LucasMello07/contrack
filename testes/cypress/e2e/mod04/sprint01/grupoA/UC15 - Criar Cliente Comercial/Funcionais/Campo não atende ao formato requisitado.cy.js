// UC#15 - Criar Cliente Comercial
// Objetivo: Garantir que o sistema não realize a ação "Cadastrar" com campos preechidos incorretamente

describe('UC#15 - Criar Cliente Comercial', () => {

    //Permitindo cadastrar com os campos CNPJ, Inscrição Estadual e Telefone fora de formato
    it('Campos não atendem ao formato requisitado ', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')
        
        criarClienteComercial('876543210001', '12345', "TESTE PREENCHIMENTO", "Contrack TESTES",
            '13870210', '485', "Casa A", "camposincorretos@contrack.com.br", 
            '11989', "Testador")    
        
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
}