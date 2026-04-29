/// <reference types="cypress" />

describe('Testar Cenários Alternativos do Visualizar Perfil', () => {
    beforeEach(() => {

        cy.visit('https://contrack.esw.dev.br/');
        cy.contains('Entrar').click();

        cy.get('#email').type('admin@contrack.com');
        cy.get('#senha').type('12345678');
        cy.get('button[type="submit"]').click();
        cy.get('img[alt="profile"]').click();
        cy.contains('Visualizar perfil').click();

    });
    it('Deve ser possivel sair do sistema', () => {
        cy.get('img[alt="profile"]').click();
        cy.contains('Logout').click();
        cy.url().should('include', '/login');
    });

    it('Deve ser possivel acessar o editar perfil', () => {
        cy.get('img[alt="profile"]').click();
        cy.contains('Editar perfil').click();
        cy.url().should('include', '/editar');
    });

});
