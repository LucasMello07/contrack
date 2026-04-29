// UC#17 - Editar Cliente Comercial
// Objetivo: Garantir o sistema não realize a ação "Editar" para um Email já existente

describe('UC#17 - Editar Cliente Comercial', () => {
    //Não altera o email quando repetido mas quebra a página (ERROR 103).
    it('Não realizar a ação "Editar" para email que ja existe', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')
        
        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputEmail').focus().clear().type('camposincorretos@contrack.com.br')
        cy.contains('button',  'Salvar Alterações').click()
    })
});