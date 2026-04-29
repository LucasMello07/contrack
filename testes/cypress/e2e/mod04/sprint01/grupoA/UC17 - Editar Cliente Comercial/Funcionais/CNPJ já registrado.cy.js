// UC#17 - Editar Cliente Comercial
// Objetivo: Garantir o sistema não realize a ação "Editar" para um CNPJ já existente

describe('UC#17 - Editar Cliente Comercial', () => {
    //Permitindo editar para CNPJ já cadastrado.
    it('Não realizar a ação "Editar" para CNPJ que ja existe', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')
        
        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').focus().clear().type('87.654.321/0001-77')
        cy.contains('button',  'Salvar Alterações').click()
    })
});