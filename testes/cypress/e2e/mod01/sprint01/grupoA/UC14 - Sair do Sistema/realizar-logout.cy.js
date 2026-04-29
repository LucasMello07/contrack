// UC#14 - Sair do Sistema
// Objetivo: Executar o botão de Logout.

describe('UC#14 - Sair do Sistema', () => {
    it('Executar a função "Logout"', () => {
        cy.visit('https://contrack.esw.dev.br/dashboard')
        

        cy.get('#profileDropdown > img').click()
        cy.contains('a', 'Logout').click()
    
    })
})
