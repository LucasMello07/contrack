###############################################################
#                                                             #
#                INSERTS DE ACESSO – MÓDULO 1                 #
#                                                             #
###############################################################

/* ============================================================
   PERFIL: ADMINISTRADOR
   -----------------------------------------------------------
Cadastrar Usuário Operador
Autorizar Cadastro de Rádio e Agência
Gerenciar Cadastro de Usuários Empresariais
Excluir Usuário Empresarial
Visualizar Todos os Usuários Cadastrados
Visualizar Usuários de Sua Empresa
Editar Dados de Usuários Cadastrados
Cadastrar Novo Funcionário
Excluir Funcionário
Edição de Perfil (Nome, Gênero, Senha)
Logout
Alterar Plano de Assinatura
Definir Acesso ao Sistema (Privilégios)
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(4, 1),  -- usuariosListagem
(5, 1),  -- usuariosEdicao
(6, 1),  -- usuariosAlterar
(7, 1),  -- usuariosExcluir
(136, 1), -- UsuarioValidar
(109, 1), -- verificaEmail
(41, 1), -- empresasCadastro
(42, 1), -- empresasCadastrar
(47, 1), -- empresasExcluir
(49, 1), -- empresasEdicao
(50, 1), -- empresasAlterar
(48, 1), -- emailConfirmar
(71, 1), -- operadoresListagem
(72, 1), -- operadoresExcluir
(73, 1), -- operadoresCadastrar
(74, 1), -- operadoresCadastro
(75, 1), -- operadoresEdicao
(76, 1), -- operadoresAlterar
(91, 1), -- perfilEditar
(92, 1); -- perfilVisualizar

/* ============================================================
   PERFIL: OPERADOR
   -----------------------------------------------------------
Autorizar Cadastro de Rádio e Agência
Excluir Usuário Empresarial
Visualizar Todos os Usuários Cadastrados
Editar Dados de Usuários Cadastrados
Edição de Perfil (Nome, Gênero, Senha)
Logout
Alterar Plano de Assinatura
Definir Acesso ao Sistema (Privilégios)
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(5, 2),  -- usuariosEdicao
(6, 2),  -- usuariosAlterar
(7, 2),  -- usuariosExcluir
(136, 2), -- UsuarioValidar
(109, 2), -- verificaEmail
(41, 2), -- empresasCadastro
(42, 2), -- empresasCadastrar
(47, 2), -- empresasExcluir
(49, 2), -- empresasEdicao
(50, 2), -- empresasAlterar
(48, 2), -- emailConfirmar
(91, 2), -- perfilEditar
(92, 2); -- perfilVisualizar

/* ============================================================
   PERFIL: VEÍCULO DE COMUNICAÇÃO / GESTOR
   -----------------------------------------------------------
Gerenciar Cadastro de Usuários Empresariais
Excluir Usuário Empresarial
Visualizar Usuários de Sua Empresa
Cadastrar Novo Funcionário
Excluir Funcionário
Edição de Perfil (Nome, Gênero, Senha)
Logout
Alterar Plano de Assinatura
Definir Acesso ao Sistema (Privilégios)
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(18, 3), -- funcionariosListagem
(22, 3), -- funcionariosExcluir
(30, 3), -- funcionariosCadastrar
(31, 3), -- funcionariosCadastro
(51, 3), -- funcionariosEdicao
(52, 3), -- funcionariosAlterar
(91, 3), -- perfilEditar
(92, 3); -- perfilVisualizar

/* ============================================================
   PERFIL: FUNCIONÁRIOS DE VEÍCULO DE COMUNICAÇÃO
   -----------------------------------------------------------
Edição de Perfil (Nome, Gênero, Senha)
Logout
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(91, 4), -- perfilEditar
(92, 4); -- perfilVisualizar

/* ============================================================
   PERFIL: AGÊNCIA DE MARKETING / GESTOR
   -----------------------------------------------------------
Gerenciar Cadastro de Usuários Empresariais
Excluir Usuário Empresarial
Visualizar Usuários de Sua Empresa
Cadastrar Novo Funcionário
Excluir Funcionário
Edição de Perfil (Nome, Gênero, Senha)
Logout
Definir Acesso ao Sistema (Privilégios)
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(18, 5), -- funcionariosListagem
(22, 5), -- funcionariosExcluir
(30, 5), -- funcionariosCadastrar
(31, 5), -- funcionariosCadastro
(51, 5), -- funcionariosEdicao
(52, 5), -- funcionariosAlterar
(91, 5), -- perfilEditar
(92, 5); -- perfilVisualizar

/* ============================================================
   PERFIL: FUNCIONÁRIOS DA AGÊNCIA
   -----------------------------------------------------------
Edição de Perfil (Nome, Gênero, Senha)
Logout
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(91, 6), -- perfilEditar
(92, 6); -- perfilVisualizar

/* ============================================================
   PERFIL: CLIENTE
   -----------------------------------------------------------
Edição de Perfil (Nome, Gênero, Senha)
Logout
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(91, 7), -- perfilEditar
(92, 7); -- perfilVisualizar

###############################################################
#                    FIM DO SCRIPT                            #
###############################################################
