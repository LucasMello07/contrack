// UC#16 - Filtrar Clientes Comerciais
// Objetivo: O sistema não deve realizar uma busca, exibindo a 
// lista em ordem numerica e alfabetica do Campo Razão Social

describe('UC#16 - Filtrar Clientes Comerciais', () => {
    it('Verificar se o filtro exibe primeiro a razão social: 1111 e em terceiro: Empresa Fictícia Ltda', () => {
        cy.visit('https://contrack.esw.dev.br/dashboard/clientesComerciais/')

        cy.get(':nth-child(1) > .sorting_1').should("have.text", "1111")
        cy.get(':nth-child(3) > .sorting_1').should("have.text", "Empresa Fictícia Ltda")

         })

       

});