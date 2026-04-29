// UC#18 - Desativar Cliente Comercial
// Objetivo: Garantir que o sistema troque o status do cliente comercial de "Ativo" para "Inativo".

describe('UC#18 - Desativar Cliente Comercial', () => {
    it('Executar a função "Desativar" para o status do usuário para a tabela clientes comerciais', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')

        cy.get('table.table-hover tbody tr').first().as('linha');
        cy.get(':nth-child(18) > .btn').click()
        cy.get('.swal2-confirm').click()
        cy.get('.swal2-confirm').click()
    })

    it('Executar a função "Ativar" para o status do usuário para a tabela clientes comerciais', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')

        cy.get('table.table-hover tbody tr').first().as('linha');
        cy.get(':nth-child(18) > .btn').click()
        cy.get('.swal2-confirm').click()
        cy.get('.swal2-confirm').click()
    })
});
