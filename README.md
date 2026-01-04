# Site Romântico de Aniversário 💕

Um presente especial de aniversário que fica bloqueado até a data programada (07/02/2026).

## 🎯 Funcionalidades

- **Tela de Espera**: Exibida antes de 07/02/2026 com:
  - Foto principal da pessoa homenageada
  - Mensagem "Eu te amo, meu amor ❤️"
  - Mensagens românticas diárias (mudam automaticamente)
  - Contagem regressiva (dias e horas)

- **Conteúdo Liberado**: Após 07/02/2026:
  - Carta romântica de aniversário
  - Carrossel de fotos com navegação
  - Música romântica de fundo
  - Assinatura com nome "Michel"

## 📁 Estrutura de Arquivos

```
/
├── index.html          (Página principal)
├── styles.css          (Estilos românticos)
├── script.js           (Lógica e funcionalidades)
├── images/             (Pasta para as fotos)
│   ├── photo-main.jpg  (Foto principal da tela de espera)
│   ├── photo1.jpg      (Foto 1 do carrossel)
│   ├── photo2.jpg      (Foto 2 do carrossel)
│   ├── photo3.jpg      (Foto 3 do carrossel)
│   ├── photo4.jpg      (Foto 4 do carrossel)
│   └── photo5.jpg      (Foto 5 do carrossel)
└── music/              (Pasta para a música)
    └── romantic-song.mp3 (Música romântica)
```

## 🛠️ Como Personalizar

### 1. Adicionar Fotos
Coloque suas fotos na pasta `images/`:
- `photo-main.jpg`: Foto da tela de espera
- `photo1.jpg` a `photo5.jpg`: Fotos do carrossel (adicione mais no HTML se quiser)

### 2. Adicionar Música
Coloque seu arquivo de música em `music/romantic-song.mp3`

### 3. Editar Mensagens Diárias
No arquivo `script.js`, procure por `DAILY_MESSAGES` e edite as mensagens:

```javascript
const DAILY_MESSAGES = [
    "Sua mensagem 1",
    "Sua mensagem 2",
    // Adicione quantas quiser
];
```

### 4. Mudar a Data de Desbloqueio
No arquivo `script.js`, procure por `UNLOCK_DATE` e altere:

```javascript
const UNLOCK_DATE = new Date('2026-02-07T00:00:00');
```

### 5. Editar a Carta Romântica
No arquivo `index.html`, procure pela seção `love-letter` e edite o texto.

### 6. Mudar a Assinatura
No arquivo `index.html`, procure por `Michel` e altere para seu nome.

## 🚀 Como Usar

### Localmente:
1. Abra o arquivo `index.html` no navegador

### No GitHub Pages:
1. Crie um repositório no GitHub
2. Faça upload de todos os arquivos
3. Vá em Settings > Pages
4. Selecione a branch `main` e clique em Save
5. Seu site estará disponível em: `https://seu-usuario.github.io/nome-do-repo`

## 💡 Dicas

- **Fotos**: Use imagens de boa qualidade (recomendado: 1920x1080px)
- **Música**: Arquivos MP3 são compatíveis com todos os navegadores
- **Teste**: Mude temporariamente a data para testar o desbloqueio
- **Mobile**: O site é totalmente responsivo para celulares

## ❤️ Feito com Amor

Este site foi criado como um presente especial e emocional de aniversário.
