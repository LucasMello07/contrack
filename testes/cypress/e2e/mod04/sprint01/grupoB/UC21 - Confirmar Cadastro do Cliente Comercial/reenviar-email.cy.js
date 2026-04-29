// UC#21 - Confirmar o cadastro dos Clientes Comerciais
// Objetivo: O sistema deve criar um cliente para a realização do cadastro e mandar um email de confirmação ao cliente.

describe('UC#21 - Confirmar o cadastro dos Clientes Comerciais', () => {
    

    it('Reenvio de email"', () => {
        cy.visit('https://contrack.esw.dev.br/dashboard/clientesComerciais/')

        cy.get(':nth-child(5) > :nth-child(16) > .btn').click()
        cy.get('.swal2-confirm').click()
        cy.get('#swal2-title').should("have.text", "Sucesso!")

        

    })

        
        

    // })

    // it('So pra deletar o banco"', () => {

    //     cy.task('dbDeleteTestCliente', {email: "marcomberto@gmail.com" });

    // })


});

