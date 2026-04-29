// UC#08 - Gerenciamneto de contrato
// Objetivo: Garantir que o sistema crie e armazene novos contratos.

describe('UC#08 - Gerenciamneto de contrato', () => {
    it('acessar o contrack e ir nos contratos', () => {
        //logando no contrack
        cy.visit('https://contrack.esw.dev.br/')
        cy.get('.btn-getstarted').click()
        cy.get('[name="email"]').type("testecliente@contrack.com.br")
        cy.get('[name="senha"]').type("123123123")
        cy.get('.btn').click()

        //indo em editar contratos
        cy.visit('https://contrack.esw.dev.br/dashboard/contratos/editar/5/cliente')

        //navegando o editar de um contrato
        cy.get('.mt-4 > .btn').click()
        cy.get('.card-body > .nav > :nth-child(3) > .nav-link').click()
        cy.get(':nth-child(1) > .nav > :nth-child(4) > .nav-link').click()
        cy.get(':nth-child(1) > .nav > :nth-child(5) > .nav-link').click()
        
        

    })
})
