/// <reference types="cypress" />

describe('Login - Cenários Alternativos', () => {
    beforeEach(() => {
        cy.visit('https://contrack.esw.dev.br/')
        cy.contains('Entrar').click()
    })

    it('Não deve logar com campos vazios', () => {
        cy.get('button[type="submit"]').click()
        cy.url().should('not.include', '/dashboard')
    })

    it('Não deve logar com usuário inexistente', () => {
        cy.get('#email').type('naoexiste@gmail.com')
        cy.get('#senha').type('qualquer123')
        cy.get('button[type="submit"]').click()

        cy.url().should('not.include', '/dashboard')
        cy.contains('Credenciais inválidas').should('be.visible')
    })

    it('Não deve logar com senha incorreta', () => {
        cy.get('#email').type('admin@contrack.com')
        cy.get('#senha').type('senhaerrada')
        cy.get('button[type="submit"]').click()

        cy.url().should('not.include', '/dashboard')
        cy.contains('Credenciais inválidas').should('be.visible')
    })

    it('Deve redirecionar para recuperação de senha', () => {
        cy.contains('Esqueci minha senha').click()
        cy.url().should('include', '/recuperarsenha')
    })

    it('Deve redirecionar para cadastro ao clicar em "Cadastre-se"', () => {
        cy.contains('Cadastre-se').click()
        cy.url().should('include', '/registro')
    })

    it('Deve negar login de conta inativada', () => {
        cy.get('#email').type('bloqueado@contrack.com')
        cy.get('#senha').type('12345678')
        cy.get('button[type="submit"]').click()

        cy.contains('Credenciais inválidas').should('be.visible')
    })

})
