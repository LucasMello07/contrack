// UC#12 - Clausulas adicionais no contrato
// Objetivo: Conseguir adicionar qualquer entrada no campo clasulas adicionais.

describe('UC#12 - Clausulas adicionais no contrato', () => {
    it('acessar o contrack e adicionar um texto na clausula dos contratos', () => {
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
        cy.get('[name="clausulas_adicionais"]').type(`Entradas aleatórias: @#$%¨&*()|?/ musica: 
        Pane no sistema, alguém me desconfigurou
        Aonde estão meus olhos de robô?
        Eu não sabia, eu não tinha percebido
        Eu sempre achei que era vivo
        Parafuso e fluído em lugar de articulação
        Até achava que aqui batia um coração
        Nada é orgânico, é tudo programado
        E eu achando que tinha me libertado
        Mas lá vem eles novamente
        Eu sei o que vão fazer
        Reinstalar o sistema

        Pense, fale, compre, beba
        Leia, vote, não se esqueça
        Use, seja, ouça, diga
        Tenha, more, gaste, viva
        Pense, fale, compre, beba
        Leia, vote, não se esqueça
        Use, seja, ouça, diga
        Não senhor, sim senhor
        Não senhor, sim senhor

        Pane no sistema, alguém me desconfigurou
        Aonde estão meus olhos de robô?
        Eu não sabia, eu não tinha percebido
        Eu sempre achei que era vivo
        Parafuso e fluído em lugar de articulação
        Até achava que aqui batia um coração
        Nada é orgânico, é tudo programado
        E eu achando que tinha me libertado
        Mas lá vem eles novamente
        Eu sei o que vão fazer
        Reinstalar o sistema

        Pense, fale, compre, beba
        Leia, vote, não se esqueça
        Use, seja, ouça, diga
        Tenha, more, gaste, viva
        Pense, fale, compre, beba
        Leia, vote, não se esqueça
        Use, seja, ouça, diga
        Não senhor, sim senhor
        Não senhor, sim senhor

        Mas lá vem eles novamente
        Eu sei o que vão fazer
        Reinstalar o sistema`);
        //salvar
        cy.get('.mt-4 > .btn-primary').click()
        //verificar se salvou
         cy.get('.card-body > .nav > :nth-child(4) > .nav-link').click()
        
        

    })
})
