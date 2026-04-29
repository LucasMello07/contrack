// UC#21 - Confirmar o cadastro dos Clientes Comerciais
// Objetivo: O cliente não confirma o cadastro e o status permanence com um não
describe('UC#21 - Confirmar o cadastro dos Clientes Comerciais', () => {
    

    it('Cliente não confirma cadastro"', () => {
        cy.visit('https://contrack.esw.dev.br/dashboard/clientesComerciais/')

        cy.get('a[data-id="39"]').should('contain', 'Não')


        

    })

        
        

    // })

    // it('So pra deletar o banco"', () => {

    //     cy.task('dbDeleteTestCliente', {email: "marcomberto@gmail.com" });

    // })


});