// cypress.config.js (CommonJS)
const { defineConfig } = require('cypress');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://contrack.esw.dev.br/',
    video: false,

    async setupNodeEvents(on, config) {
      const makeConn = async () => {
        return mysql.createConnection({
          host: process.env.DB_HOST,
          user: process.env.DB_USER,
          password: process.env.DB_PASS,
          database: process.env.DB_NAME,
          port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
        });
      };

      on('task', {
        async verificarCadastro({ cnpj, nomeFantasia }) {
          const conn = await makeConn();
          try {
            const sql = `
              SELECT 1
              FROM VEICULOS_COMUNICACAO
              WHERE REPLACE(REPLACE(REPLACE(VCM_CNPJ, '.', ''), '/', ''), '-', '') = ?
                AND VCM_NOME_FANTASIA = ?
              LIMIT 1
            `;
            const [rows] = await conn.execute(sql, [cnpj, nomeFantasia]);
            return Array.isArray(rows) && rows.length > 0;
          } finally {
            await conn.end();
          }
        },

        async dbSnapshotClienteComercial({ cnpj }) {
          const conn = await makeConn();
          try {
            const [rows] = await conn.execute(
              `
              SELECT 
                CLC_ID,
                CLC_CNPJ,
                CLC_INSCRICAO_ESTADUAL,
                CLC_RAZAO_SOCIAL,
                CLC_NOME_FANTASIA,
                CLC_CEP,
                CLC_NUMERO,
                CLC_COMPLEMENTO,
                CLC_TELEFONE,
                CLC_PESSOA_CONTATO
              FROM CLIENTES_COMERCIAIS
              WHERE REPLACE(REPLACE(REPLACE(CLC_CNPJ, '.', ''), '/', ''), '-', '') = ?
              LIMIT 1
              `,
              [cnpj]
            );
            if (!rows.length) return null;
            return rows[0];
          } finally {
            await conn.end();
          }
        },

        // Desfazer ação 'Editar' para Cliente Comercial
        async dbRestoreClienteComercial({ before }) {
          if (!before || !before.CLC_ID) return false;
          const conn = await makeConn();
          try {
            await conn.beginTransaction();

            await conn.execute(
              `
              UPDATE CLIENTES_COMERCIAIS
                 SET 
                   CLC_CNPJ               = ?,
                   CLC_INSCRICAO_ESTADUAL = ?,
                   CLC_RAZAO_SOCIAL       = ?,
                   CLC_NOME_FANTASIA      = ?,
                   CLC_CEP                = ?,
                   CLC_NUMERO             = ?,
                   CLC_COMPLEMENTO        = ?,
                   CLC_TELEFONE           = ?,
                   CLC_PESSOA_CONTATO     = ?
               WHERE CLC_ID = ?
              `,
              [
                before.CLC_CNPJ,
                before.CLC_INSCRICAO_ESTADUAL,
                before.CLC_RAZAO_SOCIAL,
                before.CLC_NOME_FANTASIA,
                before.CLC_CEP,
                before.CLC_NUMERO,
                before.CLC_COMPLEMENTO,
                before.CLC_TELEFONE,
                before.CLC_PESSOA_CONTATO,
                before.CLC_ID,
              ]
            );

            await conn.commit();
            return true;
          } catch (e) {
            try { await conn.rollback(); } catch {}
            throw e;
          } finally {
            await conn.end();
          }
        },

        async dbDeleteTestCliente({ email }) {
          if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
            throw new Error('ENV faltando: cheque DB_HOST, DB_USER, DB_PASS, DB_NAME');
          }

          const conn = await makeConn();
          let inTx = false;
          try {
            const [u] = await conn.execute(
              'SELECT USU_ID FROM USUARIOS WHERE USU_EMAIL = ?',
              [email]
            );

            if (u.length) {
              await conn.beginTransaction();
              inTx = true;

              await conn.execute('DELETE FROM USUARIOS WHERE USU_ID = ?', [u[0].USU_ID]);

              await conn.commit();
            }
            return true;
          } catch (e) {
            if (inTx) {
              try { await conn.rollback(); } catch {}
            }
            throw e;
          } finally {
            await conn.end();
          }
        },
      });

      return config;
    },
  },
});
