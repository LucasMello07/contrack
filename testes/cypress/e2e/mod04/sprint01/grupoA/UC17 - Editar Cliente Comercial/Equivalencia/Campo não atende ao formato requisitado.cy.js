// UC#17 - Editar Cliente Comercial
// Objetivo: Garantir que o sistema não realize a ação "Editar" com campos preechidos incorretamente

describe('UC#17 - Editar Cliente Comercial', () => {

    //Permitindo cadastrar com os campos CNPJ, Inscrição Estadual e Telefone fora de formato
    it('Campos não atendem ao formato requisitado ', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')
        
        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').focus().clear()
        cy.get('#inputCNPJ').type('002223330001')
        cy.get('#inputInscricaoEstadual').focus().clear()
        cy.get('#inputTelefone').focus().clear()
        cy.get('#inputTelefone').type('1991234')
        cy.contains('button', 'Salvar Alterações').click()      
    })
});
