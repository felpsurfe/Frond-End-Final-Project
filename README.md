# CV Analyzer

Aplicação web desenvolvida em React (Vite) com autenticação e base de dados Firebase (Authentication e Cloud Firestore) para análise de currículos com apoio da API DeepSeek e gestão de histórico pessoal.

## Objetivo

Permitir que utilizadores autenticados submetam o texto de um currículo, escolham o tipo de análise pretendido, visualizem o resultado formatado, decidam quando guardar no histórico e consultem, editem o título ou eliminem apenas os seus próprios registos.

## Tecnologias utilizadas

- **Frontend:** React, Vite, React Router
- **Autenticação e base de dados:** Firebase Authentication e Cloud Firestore
- **Renderização de resposta:** `react-markdown`
- **Serviço de IA:** DeepSeek API (ex.: `deepseek-chat`)

## Configuração do ambiente (`.env`)

Cria um ficheiro `.env` na raiz do projeto (não incluído no Git) e preenche com tuas próprias credenciais:

```env
VITE_FIREBASE_API_KEY=exemplo_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=exemplo-projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=exemplo-projeto
VITE_FIREBASE_STORAGE_BUCKET=exemplo-projeto.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=000000000000
VITE_FIREBASE_APP_ID=1:000000000000:web:exemplo

VITE_DEEPSEEK_API_KEY=exemplo_deepseek_api_key_ficticia