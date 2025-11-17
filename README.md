# 🔐 Sistema de Login Fake

Uma página de login moderna e responsiva com validações completas, máscaras de input e design inspirado em Figma. Projeto desenvolvido para demonstração de boas práticas de desenvolvimento front-end.

![Status](https://img.shields.io/badge/status-conclu%C3%ADdo-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Como Executar](#como-executar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Validações](#validações)
- [Máscaras](#máscaras)
- [Design](#design)
- [Capturas de Tela](#capturas-de-tela)

## 🎯 Sobre o Projeto

Este projeto é uma implementação completa de uma página de login fake (simulada) que demonstra:

- Validações robustas de formulário
- Máscaras automáticas para inputs
- Design responsivo e moderno
- Feedback visual em tempo real
- Animações suaves e intuitivas
- Código limpo e bem documentado

**Nota**: Este é um projeto de demonstração. Nenhum dado é enviado ou armazenado.

## ✨ Funcionalidades

### 🔍 Validações

- **E-mail**: Validação de formato usando regex
- **CPF**: Validação completa com verificação de dígitos verificadores
- **Telefone**: Validação de formato (10 ou 11 dígitos)
- **Senha**:
  - Validação de tamanho mínimo (6 caracteres)
  - Indicador de força da senha (fraca, média, forte)
  - Toggle para mostrar/ocultar senha
- **Feedback em tempo real**: Mensagens de erro específicas para cada campo

### 🎭 Máscaras

- **CPF**: Formato automático `000.000.000-00`
- **Telefone**: Formato automático `(00) 00000-0000` ou `(00) 0000-0000`

### 🎨 Design

- **Layout responsivo**: Adaptável a diferentes tamanhos de tela
- **Animações suaves**: Transições e efeitos visuais
- **Tema moderno**: Gradientes e cores vibrantes
- **Iconografia**: Ícones SVG personalizados
- **Acessibilidade**: Foco visível e semântica HTML adequada

### 🚀 Interatividade

- **Toast notifications**: Notificações temporárias de feedback
- **Loading states**: Indicadores de carregamento durante o envio
- **Validação em tempo real**: Feedback imediato durante a digitação
- **Checkbox "Lembrar-me"**: Interface personalizada
- **Links funcionais**: Esqueceu a senha e Cadastre-se

## 🛠 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**:
  - Variáveis CSS (Custom Properties)
  - Flexbox e Grid Layout
  - Animações e transições
  - Media queries para responsividade
- **JavaScript Vanilla**:
  - ES6+ (Classes, Arrow Functions, Promises)
  - Event Listeners
  - DOM Manipulation
  - Async/Await

## 🚀 Como Executar

### Opção 1: Abrir Diretamente no Navegador

1. Clone ou baixe este repositório
2. Navegue até a pasta do projeto
3. Abra o arquivo `index.html` diretamente no navegador

### Opção 2: Servidor Local

#### Usando Python

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Depois acesse: `http://localhost:8000`

#### Usando Node.js (http-server)

```bash
# Instalar http-server globalmente
npm install -g http-server

# Executar
http-server -p 8000
```

Depois acesse: `http://localhost:8000`

#### Usando PHP

```bash
php -S localhost:8000
```

Depois acesse: `http://localhost:8000`

#### Usando a extensão do VS Code

1. Instale a extensão "Live Server"
2. Clique com o botão direito no arquivo `index.html`
3. Selecione "Open with Live Server"

## 📁 Estrutura do Projeto

```
fake_login/
│
├── index.html          # Estrutura HTML da página
├── styles.css          # Estilos CSS e animações
├── script.js           # Lógica JavaScript (validações, máscaras, etc.)
└── README.md           # Documentação do projeto
```

## ✅ Validações

### E-mail

- Campo obrigatório
- Deve ter formato válido: `usuario@dominio.com`
- Validação em tempo real no blur do campo

### CPF

- Campo obrigatório
- Deve ter 11 dígitos numéricos
- Validação dos dígitos verificadores
- Não aceita CPFs com todos os dígitos iguais
- Máscara aplicada automaticamente

### Telefone

- Campo opcional
- Aceita formatos: `(00) 0000-0000` ou `(00) 00000-0000`
- Máscara aplicada automaticamente

### Senha

- Campo obrigatório
- Mínimo de 6 caracteres
- Indicador de força baseado em:
  - Comprimento (8+ caracteres)
  - Presença de números
  - Presença de letras maiúsculas
  - Presença de letras minúsculas
  - Presença de caracteres especiais

## 🎭 Máscaras

As máscaras são aplicadas automaticamente durante a digitação:

### CPF

```javascript
Entrada: 12345678900
Saída: 123.456.789-00
```

### Telefone

```javascript
Entrada (10 dígitos): 1133334444
Saída: (11) 3333-4444

Entrada (11 dígitos): 11933334444
Saída: (11) 93333-4444
```

## 🎨 Design

### Paleta de Cores

- **Primária**: `#667eea` (Roxo/Azul)
- **Secundária**: `#764ba2` (Roxo escuro)
- **Sucesso**: `#10b981` (Verde)
- **Erro**: `#ef4444` (Vermelho)
- **Aviso**: `#f59e0b` (Laranja)
- **Informação**: `#3b82f6` (Azul)

### Tipografia

- **Família**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700

### Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 968px
- **Desktop**: > 968px

## 📸 Capturas de Tela

### Desktop

A página exibe dois painéis lado a lado:

- **Esquerda**: Branding com ilustração
- **Direita**: Formulário de login

### Mobile

Layout adaptado em coluna única com o formulário centralizado.

## 🔒 Segurança

**Importante**: Este é um projeto de demonstração. Em produção, você deve:

- ✅ Usar HTTPS
- ✅ Implementar autenticação no backend
- ✅ Nunca validar senhas apenas no front-end
- ✅ Usar tokens CSRF
- ✅ Implementar rate limiting
- ✅ Hash de senhas no servidor
- ✅ Validação também no backend

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👤 Autor

Desenvolvido como projeto de demonstração de desenvolvimento front-end.

---

**⭐ Se este projeto foi útil para você, considere dar uma estrela!**
