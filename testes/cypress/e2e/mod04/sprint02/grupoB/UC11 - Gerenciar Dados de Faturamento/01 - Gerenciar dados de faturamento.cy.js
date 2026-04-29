// UC#11 - Gerenciar Dados de Faturamento
// Objetivo: Aletrar o campo clasulas adicionais e não salvar.

// não concluí pois está bloqueado

describe('UC#12 - Clausulas adicionais no contrato', () => {
    it('acessar o contrack e limpar o campo texto na clausula dos contratos', () => {
        //logando no contrack
        cy.visit('https://contrack.esw.dev.br/')
        cy.get('.btn-getstarted').click()
        cy.get('[name="email"]').type("contato@radioviva.com.br")
        cy.get('[name="senha"]').type("12345678")
        cy.get('.btn').click()

        //indo em editar contratos
        cy.visit('https://contrack.esw.dev.br/dashboard/contratos/editar/5/cliente')

        //navegando o editar de um contrato e ir em clausulas adicionais pra inserir um texto
        cy.get('.card-body > .nav > :nth-child(4) > .nav-link').click()
        cy.get('[name="clausulas_adicionais"]').type("AHHHHHH")
        //não salvar
        cy.get('.btn-light').click()
        //verificar se não salvou
         cy.get('.card-body > .nav > :nth-child(4) > .nav-link').click()
        
        

    })
})
