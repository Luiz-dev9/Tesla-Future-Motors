# 🚗 Projeto Tesla – Plataforma de Venda de Veículos

Este repositório contém o **Projeto Tesla**, uma aplicação **Full Stack** desenvolvida com o objetivo de simular uma plataforma de venda de carros elétricos, permitindo visualizar veículos, consultar detalhes e realizar o processo de compra.

---

## 📌 Objetivo do Projeto

O projeto foi criado para fins **educacionais**, com foco em:

* Aprender a estruturar um sistema **Front-end + Back-end**
* Consumir uma **API REST**
* Integrar **React + Node.js + MySQL**
* Aplicar boas práticas de organização de código

---

## 🛠️ Tecnologias Utilizadas

### Front-end

* React
* TypeScript
* React Router DOM
* Axios / Fetch API
* CSS / CSS Modules

### Back-end

* Node.js
* Express
* TypeScript
* MySQL
* Cors
* Dotenv

---

## 📂 Estrutura do Projeto

```bash
Projeto-Tesla/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── database/
│   │   ├── server.ts
│   │   └── app.ts
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── types/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── components/
│   │   ├── services/
│   │   ├── assets/
│   │   └── App.tsx
│   └── package.json
│
└── README.md
```

---

## 🗄️ Banco de Dados

O banco de dados utilizado é o **MySQL**.

### Tabela de Clientes

```sql
CREATE TABLE cadastro_cliente (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  formasDePagamento VARCHAR(255)
);
```

---

## 🔗 Rotas da API

### Carros

* **GET** `/carros` → Lista todos os carros
* **GET** `/carros/:id` → Busca um carro por ID
* **POST** `/carros` → Cadastra um novo carro
* **PUT** `/carros/:id` → Atualiza um carro
* **DELETE** `/carros/:id` → Remove um carro

### Clientes

* **POST** `/clientes` → Cadastro de cliente

---

## 🖥️ Funcionalidades do Front-end

* Listagem de veículos
* Página de detalhes do carro
* Página de compra
* Página de cadastro para um teste drive
* Formulário de cadastro do cliente
* Comunicação com a API

---

## ▶️ Como Rodar o Projeto

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 📌 Melhorias Futuras

* Upload de múltiplas imagens por veículo
* Sistema de autenticação
* Carrinho de compras
* Dashboard administrativo

---

## 👨‍💻 Autor

Projeto desenvolvido por **Luiz Fernando**

---

## 📄 Licença

Este projeto é de uso educacional e livre para estudos e adaptações.
