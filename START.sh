#!/bin/bash

# Cores para o terminal
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  🚀 SITE DE RANKING DE VENDAS 🚀${NC}"
echo -e "${BLUE}========================================${NC}\n"

echo -e "${YELLOW}✓ Projeto criado com sucesso!${NC}\n"

echo -e "${GREEN}📦 ESTRUTURA DO PROJETO:${NC}"
echo "   backend/         → API Node.js + Express"
echo "   frontend/        → Interface HTML/CSS/JS"
echo "   DATABASE.md      → Guia do banco de dados"
echo "   QUICK_START.md   → Iniciar em 5 passos"
echo "   README.md        → Documentação completa"
echo ""

echo -e "${GREEN}📋 PRÓXIMOS PASSOS:${NC}\n"

echo -e "${YELLOW}1️⃣  CRIAR BANCO DE DADOS${NC}"
echo "   Abra seu MySQL e execute:"
echo "   ${BLUE}CREATE DATABASE ranking_vendas;${NC}"
echo "   Ou execute o arquivo SQL:"
echo "   ${BLUE}mysql -u root -p < setup-database.sql${NC}\n"

echo -e "${YELLOW}2️⃣  VERIFICAR CREDENCIAIS${NC}"
echo "   Edite: ${BLUE}backend/config/database.js${NC}"
echo "   Padrão:"
echo "   - Username: root"
echo "   - Password: root"
echo "   - Host: localhost"
echo "   - Port: 3306\n"

echo -e "${YELLOW}3️⃣  INSTALAR DEPENDÊNCIAS${NC}"
echo "   ${BLUE}npm install${NC}"
echo "   (Já deve estar feito, mas execute se der erro)\n"

echo -e "${YELLOW}4️⃣  INICIAR SERVIDOR${NC}"
echo "   ${BLUE}npm start${NC}"
echo "   Ou com auto-reload:"
echo "   ${BLUE}npm run dev${NC}\n"

echo -e "${YELLOW}5️⃣  ABRIR NO NAVEGADOR${NC}"
echo "   ${BLUE}http://localhost:3001${NC}\n"

echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}✅ TUDO PRONTO PARA USAR!${NC}"
echo -e "${BLUE}========================================${NC}\n"

echo -e "${GREEN}📚 DOCUMENTAÇÃO:${NC}"
echo "   - README.md        →  Visão geral"
echo "   - QUICK_START.md   →  Iniciar rápido"
echo "   - DATABASE.md      →  Banco de dados"
echo "   - ENDPOINTS.md     →  API endpoints"
echo "   - DADOS_BANCO.md   →  O que colocar no banco"
echo "   - ESTRUTURA.md     →  Estrutura completa\n"

echo -e "${GREEN}💡 DICAS:${NC}"
echo "   • Certifique-se que MySQL está rodando"
echo "   • Verifique as credenciais em backend/config/database.js"
echo "   • Use navegador moderno (Chrome, Firefox, Edge)"
echo "   • Acesse com http:// (não https)"
echo "   • Se der erro, verifique o terminal do backend\n"

echo -e "${GREEN}🎯 FUNCIONALIDADES:${NC}"
echo "   ✓ Registrar vendas"
echo "   ✓ Ranking em tempo real"
echo "   ✓ Histórico de vendas"
echo "   ✓ Deletar vendas"
echo "   ✓ API RESTful completa"
echo "   ✓ Design responsivo\n"

echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}Boa sorte! 🚀${NC}"
echo -e "${BLUE}========================================${NC}\n"
