/// <reference types="cypress" />

describe('Verificar o Visualizar Perfil', () => {
    beforeEach(() => {

        cy.visit('https://contrack.esw.dev.br/');
        cy.contains('Entrar').click();
    });

    it('Deve visualizar perfil do administrador corretamente', () => {

        cy.get('#email').type('admin@contrack.com');
        cy.get('#senha').type('12345678');
        cy.get('button[type="submit"]').click();

        cy.get('img[alt="profile"]').click();
        cy.contains('Visualizar perfil').should('be.visible').click();

        cy.get('#email').should('have.value', 'admin@contrack.com');
        cy.get('#nome').should('have.value', 'Luis Fernando');
        cy.get('#cpf').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('12345678909');
        });
        cy.get('#telefone').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('11912345678');
        });
        cy.get('#genero').should('have.value', 'Outro');
    });

    it('Deve visualizar perfil do operador corretamente', () => {

        cy.get('#email').type('viktorblask@contrack.com');
        cy.get('#senha').type('12345678');
        cy.get('button[type="submit"]').click();

        cy.get('img[alt="profile"]').click();
        cy.contains('Visualizar perfil').should('be.visible').click();

        cy.get('#email').should('have.value', 'viktorblask@contrack.com');
        cy.get('#nome').should('have.value', 'Viktor Blasck');
        cy.get('#cpf').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('74219835600');
        });
        cy.get('#telefone').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('11987654321');
        });
        cy.get('#genero').should('have.value', 'Masculino');
    });

    it('Deve visualizar perfil da rádio corretamente', () => {
        cy.get('#email').type('contato@radioviva.com.br');
        cy.get('#senha').type('12345678');
        cy.get('button[type="submit"]').click();

        cy.get('img[alt="profile"]').click();
        cy.contains('Visualizar perfil').click();

        cy.get('#email').should('have.value', 'contato@radioviva.com.br');
        cy.get('#razaoSocial').should('have.value', 'Rádio Viva FM Ltda');
        cy.get('#cnpj').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('45678912000134');
        });
        cy.get('#inscricaoEstadual').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('987654321');
        });
        cy.get('#cep').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('04012001');
        });
        cy.get('#estado').should('have.value', 'SP');
        cy.get('#cidade').should('have.value', 'São Paulo');
        cy.get('#bairro').should('have.value', 'Vila Mariana');
        cy.get('#logradouro').should('have.value', 'Avenida Domingos de Morais');
        cy.get('#ruaNumero').should('have.value', '1500');
        cy.get('#complemento').should('have.value', 'Sala 302');
        cy.get('#telefone').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('1132109876');
        });
        cy.get('#linkSite').should('have.value', 'https://www.radioviva.com.br');
        cy.get('#linkMidia').should('have.value', 'https://www.radioviva.com.br/midiakit.pdf');
        cy.get('#fundacao').should('have.value', '1998-03-12');
    });

    it('Deve visualizar perfil da agência de marketing corretamente', () => {
        cy.get('#email').type('contato@impactodigital.com.br');
        cy.get('#senha').type('12345678');
        cy.get('button[type="submit"]').click();

        cy.get('img[alt="profile"]').click();
        cy.contains('Visualizar perfil').click();

        cy.get('#email').should('have.value', 'contato@impactodigital.com.br');
        cy.get('#razaoSocial').should('have.value', 'Impacto Digital Marketing');
        cy.get('#nomeFantasia').should('have.value', 'Impacto Digital');
        cy.get('#cnpj').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('12345678000190');
        });
        cy.get('#inscricaoEstadual').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('123456789114');
        });
        cy.get('#cep').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('01310200');
        });
        cy.get('#estado').should('have.value', 'SP');
        cy.get('#cidade').should('have.value', 'São Paulo');
        cy.get('#bairro').should('have.value', 'Bela Vista');
        cy.get('#logradouro').should('have.value', 'Avenida Paulista');
        cy.get('#ruaNumero').should('have.value', '1500');
        cy.get('#complemento').should('have.value', '12 andar');

        cy.get('#linkSite').should('have.value', 'https://www.impactodigital.com.br');
        cy.get('#fundacao').should('have.value', '2015-08-12');

        cy.get('#telefone').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('11987654321');
        });
    });

    it('Deve visualizar perfil do funcionário da rádio corretamente', () => {
        cy.get('#email').type('bethanyz@gmail.com');
        cy.get('#senha').type('12345678');
        cy.get('button[type="submit"]').click();

        cy.get('img[alt="profile"]').click();
        cy.contains('Visualizar perfil').click();

        cy.get('#email').should('have.value', 'bethanyz@gmail.com');

        cy.get('#nome').should('have.value', 'Bethany Sylvatica');
        cy.get('#cpf').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('32165498700');
        });
        cy.get('#cep').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('04012002');
        });
        cy.get('#estado').should('have.value', 'SP');
        cy.get('#cidade').should('have.value', 'São Paulo');
        cy.get('#bairro').should('have.value', 'Vila Mariana');
        cy.get('#logradouro').should('have.value', 'Avenida Domingos de Morais');
        cy.get('#ruaNumero').should('have.value', '78');
        cy.get('#complemento').should('have.value', 'Apartamento 45');
        cy.get('#telefone').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('11933445566');
        });
        cy.get('#genero').should('have.value', 'Feminino');
    });

    it('Deve visualizar perfil do funcionário da agência corretamente', () => {
        cy.get('#email').type('nicholasmeizikas@gmail.com');
        cy.get('#senha').type('12345678');
        cy.get('button[type="submit"]').click();

        cy.get('img[alt="profile"]').click();
        cy.contains('Visualizar perfil').click();


        cy.get('#email').should('have.value', 'nicholasmeizikas@gmail.com');

        cy.get('#nome').should('have.value', 'Nicholas Meizikas');
        cy.get('#cpf').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('65498732100');
        });
        cy.get('#cep').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('01310201');
        });
        cy.get('#estado').should('have.value', 'SP');
        cy.get('#cidade').should('have.value', 'São Paulo');
        cy.get('#bairro').should('have.value', 'Bela Vista');
        cy.get('#logradouro').should('have.value', 'Avenida Paulista');
        cy.get('#ruaNumero').should('have.value', '1520');
        cy.get('#complemento').should('have.value', 'Conjunto 1204');
        cy.get('#telefone').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('11944556677');
        });
        cy.get('#genero').should('have.value', 'Masculino');
    });

    it('Deve visualizar perfil do cliente corretamente', () => {

        cy.get('#email').type('contato@novaerapub.com.br');
        cy.get('#senha').type('12345678');
        cy.get('button[type="submit"]').click();

        cy.get('img[alt="profile"]').click();
        cy.contains('Visualizar perfil').click();

        cy.on('uncaught:exception', (err, runnable) => {
            return false;
        });


        cy.get('#email').should('have.value', 'contato@novaerapub.com.br');
        cy.get('#razaoSocial').should('have.value', 'Nova Era Publicidade Ltda');
        cy.get('#nomeFantasia').should('have.value', 'Nova Era Publicidade');
        cy.get('#cnpj').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('55987123000145');
        });
        cy.get('#inscricaoEstadual').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('554433221');
        });
        cy.get('#cep').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('04012010');
        });
        cy.get('#estado').should('have.value', 'SP');
        cy.get('#cidade').should('have.value', 'São Paulo');
        cy.get('#bairro').should('have.value', 'Vila Mariana');
        cy.get('#logradouro').should('have.value', 'Rua Vergueiro');
        cy.get('#ruaNumero').should('have.value', '2020');
        cy.get('#complemento').should('have.value', 'Conjunto 804');
        cy.get('#telefone').invoke('val').then(val => {
            expect(val.replace(/\D/g, '')).to.equal('1133557799');
        });
        cy.get('#linkSite').should('have.value', 'https://www.novaerapub.com.br');
        cy.get('#fundacao').should('have.value', '2012-06-18');

    });


});
