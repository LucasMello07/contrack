// UC#16 - Filtrar Clientes Comerciais
// Objetivo: O sistema deve realizar uma busca e não exibir nada.

describe('UC#16 - Filtrar Clientes Comerciais', () => {
    it('Verificar se o filtro não bota nenhum cliente na listagem e exibe a mensagem "Nenhum registro encontrado"', () => {
        cy.visit('https://contrack.esw.dev.br/dashboard/clientesComerciais/')

        cy.get('#id-table-clientes-comerciais_filter > label > .form-control').type("lindão")
        cy.get('.dataTables_empty').should("have.text", "Nenhum registro encontrado")
       

    })

});