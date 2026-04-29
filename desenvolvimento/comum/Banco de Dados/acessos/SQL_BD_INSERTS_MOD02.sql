###############################################################
#                                                             #
#                INSERTS DE ACESSO – MÓDULO 2                 #
#                                                             #
###############################################################

/* ============================================================
   PERFIL: ADMINISTRADOR
   -----------------------------------------------------------
Listar Veículos de Comunicação
Inativar Veículo de Comunicação
Detalhar informações Veículo de Comunicação
Listar Clientes com Contratos Vinculados
Visualizar Detalhes do Cliente Comercial
Cadastrar Produtos e Serviços
Editar Produtos e Serviços
Listar Produtos e Serviços
Inativar Produtos e Serviços
Cadastrar Termo Contratual
Editar Termo Contratual
Listar Termos Contratuais
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(15, 1), -- veiculosListagem
(44, 1), -- veiculosVisualizacao
(45, 1), -- veiculosDesativacao
(46, 1); -- veiculosInativar

/* ============================================================
   PERFIL: OPERADOR
   -----------------------------------------------------------
Editar Produtos e Serviços
Listar Produtos e Serviços
Inativar Produtos e Serviços
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(21, 2), -- produtosEdicao
(113, 2), -- produtosALterar
(68, 2); -- produtosDesativar

/* ============================================================
   PERFIL: VEÍCULO DE COMUNICAÇÃO / GESTOR
   -----------------------------------------------------------
Detalhar informações Veículo de Comunicação
Listar Clientes com Contratos Vinculados
Visualizar Detalhes do Cliente Comercial
Cadastrar Produtos e Serviços
Editar Produtos e Serviços
Listar Produtos e Serviços
Inativar Produtos e Serviços
Cadastrar Termo Contratual
Editar Termo Contratual
Listar Termos Contratuais
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(20, 3), -- clientesListagem
(19, 3), -- produtosCadastro
(21, 3), -- produtosEdicao
(36, 3), -- produtosListagem
(110, 3), -- produtosCadastrar
(113, 3), -- produtosALterar
(68, 3), -- produtosDesativar
(34, 3), -- termosContratuaisCadastro
(39, 3), -- termosContratuaisEdicao
(64, 3), -- termosContratuaisListagem
(84, 3), -- termosContratuaisHistorico
(89, 3), -- termosContratuaisCadastrar
(90, 3); -- termosContratuaisEditar

/* ============================================================
   PERFIL: FUNCIONÁRIOS DE VEÍCULO DE COMUNICAÇÃO
   -----------------------------------------------------------
Visualizar Detalhes do Cliente Comercial
Listar Produtos e Serviços
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(69, 4); -- clientesVisualizacao

/* ============================================================
   PERFIL: AGÊNCIA DE MARKETING / GESTOR
   -----------------------------------------------------------
Visualizar Detalhes do Cliente Comercial
Cadastrar Produtos e Serviços
Editar Produtos e Serviços
Listar Produtos e Serviços
Inativar Produtos e Serviços
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(19, 5), -- produtosCadastro
(110, 5), -- produtosCadastrar
(36, 5), -- produtosListagem
(69, 5); -- clientesVisualizacao

/* ============================================================
   PERFIL: FUNCIONÁRIOS DA AGÊNCIA
   -----------------------------------------------------------
Visualizar Detalhes do Cliente Comercial
Cadastrar Produtos e Serviços
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(19, 6), -- produtosCadastro
(110, 6), -- produtosCadastrar
(69, 6); -- clientesVisualizacao

/* ============================================================
   PERFIL: CLIENTE
   -----------------------------------------------------------
Nenhuma funcionalidade atribuída
------------------------------------------------------------ */

###############################################################
#                    FIM DO SCRIPT                            #
###############################################################
