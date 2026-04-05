const API_URL = 'http://localhost:3001/api';

// Elemento do formulário
const formVenda = document.getElementById('formVenda');
const mensagem = document.getElementById('mensagem');

// Carregar dados ao iniciar
document.addEventListener('DOMContentLoaded', () => {
    carregarVendas();
    carregarRanking();
});

// Enviar formulário
formVenda.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nomeVendedor = document.getElementById('nomeVendedor').value.trim();
    const nomeCliente = document.getElementById('nomeCliente').value.trim();
    const quantidade = document.getElementById('quantidade').value;
    const localizacao = document.getElementById('localizacao').value.trim();

    // Validar campos
    if (!nomeVendedor || !nomeCliente || !quantidade || !localizacao) {
        mostrarMensagem('Por favor, preencha todos os campos!', 'erro');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/vendas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nomeVendedor,
                nomeCliente,
                quantidade: parseInt(quantidade),
                localizacao
            })
        });

        const data = await response.json();

        if (response.ok) {
            mostrarMensagem('✓ Venda registrada com sucesso!', 'sucesso');
            formVenda.reset();
            
            // Recarregar dados
            setTimeout(() => {
                carregarVendas();
                carregarRanking();
            }, 500);
        } else {
            mostrarMensagem(`Erro: ${data.erro}`, 'erro');
        }
    } catch (error) {
        console.error('Erro:', error);
        mostrarMensagem('Erro ao conectar com o servidor. Verifique se o backend está rodando em http://localhost:3001', 'erro');
    }
});

// Carregar ranking
async function carregarRanking() {
    try {
        const response = await fetch(`${API_URL}/ranking`);
        const ranking = await response.json();

        const rankingDiv = document.getElementById('ranking');

        if (ranking.length === 0) {
            rankingDiv.innerHTML = '<p class="loading">Nenhuma venda registrada ainda.</p>';
            return;
        }

        rankingDiv.innerHTML = ranking.map((vendedor, index) => `
            <div class="ranking-card">
                <div class="posicao ${obterClassePosicao(index)}">${index + 1}º</div>
                <h3>${vendedor.nomeVendedor}</h3>
                <div class="stat">
                    <div class="stat-item">
                        <span class="stat-label">Total Vendido</span>
                        <span class="stat-value">${vendedor.totalVendido}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Nº de Vendas</span>
                        <span class="stat-value">${vendedor.quantidadeVendas}</span>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Erro ao carregar ranking:', error);
        document.getElementById('ranking').innerHTML = '<p class="loading erro">Erro ao carregar ranking</p>';
    }
}

// Carregar vendas
async function carregarVendas() {
    try {
        const response = await fetch(`${API_URL}/vendas`);
        const data = await response.json();
        const vendas = data.vendas;

        const vendasDiv = document.getElementById('vendas');

        if (vendas.length === 0) {
            vendasDiv.innerHTML = '<p class="loading">Nenhuma venda registrada ainda.</p>';
            return;
        }

        // Ordenar por data mais recente
        vendas.sort((a, b) => new Date(b.datavenda) - new Date(a.datavenda));

        vendasDiv.innerHTML = vendas.map((venda) => `
            <div class="venda-card">
                <div class="venda-info">
                    <span class="venda-label">Vendedor</span>
                    <span class="venda-value">${venda.nomevendedor}</span>
                </div>
                <div class="venda-info">
                    <span class="venda-label">Cliente</span>
                    <span class="venda-value">${venda.nomecliente}</span>
                </div>
                <div class="venda-info">
                    <span class="venda-label">Quantidade</span>
                    <span class="venda-value">${venda.quantidade}</span>
                </div>
                <div class="venda-info">
                    <span class="venda-label">Localização</span>
                    <span class="venda-value">${venda.localizacao}</span>
                </div>
                <div class="venda-actions">
                    <button class="btn btn-danger" onclick="deletarVenda(${venda.id})">Deletar</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Erro ao carregar vendas:', error);
        document.getElementById('vendas').innerHTML = '<p class="loading">Erro ao carregar vendas</p>';
    }
}

// Deletar venda
async function deletarVenda(id) {
    if (confirm('Tem certeza que deseja deletar esta venda?')) {
        try {
            const response = await fetch(`${API_URL}/vendas/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                mostrarMensagem('✓ Venda deletada com sucesso!', 'sucesso');
                setTimeout(() => {
                    carregarVendas();
                    carregarRanking();
                }, 500);
            } else {
                mostrarMensagem('Erro ao deletar venda', 'erro');
            }
        } catch (error) {
            console.error('Erro:', error);
            mostrarMensagem('Erro ao conectar com o servidor', 'erro');
        }
    }
}

// Mostrar mensagem
function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = `mensagem ${tipo}`;
    
    setTimeout(() => {
        mensagem.className = 'mensagem';
    }, 3000);
}

// Obter classe de posição para ranking
function obterClassePosicao(index) {
    if (index === 0) return 'primeiro';
    if (index === 1) return 'segundo';
    if (index === 2) return 'terceiro';
    return '';
}
