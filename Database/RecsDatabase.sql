CREATE DATABASE Recs;

use Recs;

CREATE TABLE PESSOA (
	ID INT PRIMARY KEY IDENTITY NOT NULL,
	NOME VARCHAR(200),
	IDADE INT
);

INSERT INTO PESSOA (NOME, IDADE) VALUES
('Raphael Henrique', 26),
('Ana Souza', 34),
('Carlos Souza', 37),
('Mariana Lima', 29),
('Joao Pereira', 42),
('Fernanda Alves', 31),
('Ricardo Costa', 12),
('Sofia Oliveira', 14),
('Bruno Santos', 11),
('Camila Rodrigues', 15),
('Lucas Ferreira', 17),
('Diego Silva', 10);

CREATE TABLE CATEGORIA (
	ID INT PRIMARY KEY IDENTITY NOT NULL,
	DESCRICAO VARCHAR(400),
	FINALIDADE VARCHAR(10)
);

INSERT INTO CATEGORIA (DESCRICAO, FINALIDADE) VALUES
('Freelance', 'Receita'),
('Aluguel', 'Despesa'),
('Supermercado', 'Despesa'),
('Energia', 'Despesa'),
('Água', 'Despesa'),
('Internet', 'Despesa'),
('Combustível', 'Despesa'),
('Lazer', 'Despesa'),
('Saúde', 'Despesa'),
('Educação', 'Despesa'),
('Investimento', 'Receita'),
('Investimentos (aporte/resgate)', 'Ambas'),
('Carteira digital (carga/saque)', 'Ambas'),
('Reembolsos e estornos', 'Ambas'),
('Transferências entre contas', 'Ambas'),
('Ítens usados (compra/venda)', 'Ambas'),
('Empréstimos familiares', 'Ambas');

CREATE TABLE TRANSACAO (
	ID INT PRIMARY KEY IDENTITY NOT NULL,
	DESCRICAO VARCHAR(400),
	VALOR DECIMAL(10,2),
	TIPO VARCHAR(8),
	ID_PESSOA INT,
	ID_CATEGORIA INT,
	FOREIGN KEY (ID_PESSOA) REFERENCES PESSOA(ID),
	FOREIGN KEY (ID_CATEGORIA) REFERENCES CATEGORIA(ID)
);

INSERT INTO TRANSACAO (DESCRICAO, VALOR, TIPO, ID_PESSOA, ID_CATEGORIA) VALUES
('Freelance de design para cliente local', 1800.00, 'Receita', 1, 1),
('Pagamento de aluguel do mês', 1300.00, 'Despesa', 1, 2),
('Venda de ítem usado online', 450.00, 'Receita', 2, 16),
('Compras no supermercado semanal', 320.00, 'Despesa', 2, 3),
('Resgate parcial de investimento', 900.00, 'Receita', 3, 12),
('Plano de internet residencial', 140.00, 'Despesa', 3, 6),
('Reembolso de compra cancelada', 220.00, 'Receita', 4, 14),
('Consulta médica de rotina', 260.00, 'Despesa', 4, 9),
('Servico de consultoria extra', 2100.00, 'Receita', 5, 1),
('Conta de energia elétrica', 240.00, 'Despesa', 5, 4),
('Lazer em família no fim de semana', 180.00, 'Despesa', 6, 8),
('Empréstimo familiar recebido', 600.00, 'Receita', 6, 17),
('Material escolar do bimestre', 190.00, 'Despesa', 7, 10),
('Lanche na escola', 45.00, 'Despesa', 7, 3),
('Passeio no cinema', 70.00, 'Despesa', 8, 8),
('Compra de livro escolar', 85.00, 'Despesa', 8, 10),
('Consulta pediátrica', 210.00, 'Despesa', 9, 9),
('Recarga de internet para estudos', 60.00, 'Despesa', 9, 6),
('Curso online complementar', 130.00, 'Despesa', 10, 10),
('Atividade de lazer no parque', 55.00, 'Despesa', 10, 8),
('Transporte para curso', 95.00, 'Despesa', 11, 7),
('Compra de livro técnico', 120.00, 'Despesa', 11, 10),
('Compra de material escolar infantil', 75.00, 'Despesa', 12, 10),
('Passeio educativo', 40.00, 'Despesa', 12, 8);
