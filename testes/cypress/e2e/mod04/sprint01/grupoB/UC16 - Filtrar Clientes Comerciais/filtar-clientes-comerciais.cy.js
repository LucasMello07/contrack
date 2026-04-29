// UC#16 - Filtrar Clientes Comerciais
// Objetivo: O sistema deve realizar uma busca dinâmica e exibir automaticamente os textos 
// correspondentes contidos na listagem a medida que se digita palavras no campo "Pesquisar", 
// atualizando os resultados em tempo real conforme a entrada do usuário.

describe('UC#16 - Filtrar Clientes Comerciais', () => {
    it('Verificar se o filtro exibe os clientes comerciais com endereço em Osasco', () => {
        cy.visit('https://contrack.esw.dev.br/dashboard/clientesComerciais/')

        cy.get('#id-table-clientes-comerciais_filter > label > .form-control').type("Osasco")
        cy.get(':nth-child(3) > :nth-child(5)').should("have.text", "Osasco")
    })

});
