# Projeto com Docker Compose (Node.js + PostgreSQL)

## Como rodar
1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/meu-projeto.git
   cd meu-projeto
   ```

2. Crie o arquivo `.env` com:
   ```
   DB_HOST=db
   DB_PORT=5432
   DB_NAME=appdb
   DB_USER=appuser
   DB_PASSWORD=apppass
   ```

3. Suba os containers:
   ```bash
   docker-compose up -d --build
   ```

4. Verifique os logs:
   ```bash
   docker-compose logs -f app
   ```

