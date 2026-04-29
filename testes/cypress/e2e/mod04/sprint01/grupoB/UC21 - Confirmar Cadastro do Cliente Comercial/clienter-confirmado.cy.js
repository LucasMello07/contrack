// UC#21 - Confirmar o cadastro dos Clientes Comerciais
// Objetivo: O sistema não deve permitir o envio de um novo toker pois a coluna verificado está marcada com sim.

describe('UC#21 - Confirmar o cadastro dos Clientes Comerciais', () => {
    it('Deve exibir uma mensagem que o email já foi verificado', () => {
        cy.visit('https://contrack.esw.dev.br/dashboard/clientesComerciais/')

        cy.get(':nth-child(1) > :nth-child(16) > .btn').click()
        cy.get('#swal2-title').should("have.text", "Email já confirmado")

        

         })

       

});