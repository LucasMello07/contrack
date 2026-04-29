// UC#18 - Desativar Cliente Comercial
// Objetivo: Garantir que o sistema troque o status do cliente comercial de "Ativo" para "Inativo".

describe('UC#18 - Desativar Cliente Comercial', () => {
    it('Executar a função "Desativar" para o status do usuário para a tabela clientes comerciais', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')

        cy.get('tbody tr.odd td a').contains('Desativar').click()
        cy.contains('button', 'Sim, desativar!').click()
        cy.contains('button', 'OK').click()
    })

    it('Executar a função "Ativar" para o status do usuário para a tabela clientes comerciais', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')

        cy.get('tbody tr.odd td a').contains('Ativar').click()
        cy.contains('button', 'Sim, ativar!').click()
        cy.contains('button', 'OK').click()
    })
});
