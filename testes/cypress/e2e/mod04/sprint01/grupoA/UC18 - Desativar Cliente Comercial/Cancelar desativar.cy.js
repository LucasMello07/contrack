// UC#18 - Desativar Cliente Comercial
// Objetivo: Garantir que o sistema cancele a ação de Ativar/Desativar

describe('UC#18 - Desativar Cliente Comercial', () => {
    it('Executar a ação "cancelar" para o button Desativar', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')

        cy.get('tbody tr.odd td a').contains('Desativar').click()
        cy.contains('button', 'Cancelar').click()
    })

    it('Executar a ação "cancelar" para o button Ativar', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')

        cy.get('tbody tr.odd td a').contains('Ativar').click()
        cy.contains('button', 'Cancelar').click()

    })
});