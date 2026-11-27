
// Lista de produtos da lanchonete
const produtos = [
    {
        id: 1,
        nome: "Cuscuz com Carne de Sol",
        preco: 22.00
    },
    {
        id: 2,
        nome: "Tapioca de Queijo",
        preco: 16.00
    },
    {
        id: 3,
        nome: "Baião de Dois",
        preco: 28.00
    },
    {
        id: 4,
        nome: "Suco de Cajá",
        preco: 9.00
    }
];


// Unidades fictícias da lanchonete
const unidades = {
    caruaru: {
        nome: "Caruaru - PE",
        produtos: [1, 2, 3, 4]
    },

    recife: {
        nome: "Recife - PE",
        produtos: [2, 3, 4]
    },

    fortaleza: {
        nome: "Fortaleza - CE",
        produtos: [1, 2, 4]
    }
};

// Unidade selecionada inicialmente
let unidadeAtual = "caruaru";

// Carrinho começa vazio
let carrinho = [];

// Formata valores em reais
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Exibir os produtos na tela


function mostrarProdutos() {

    const cardapio = document.getElementById("cardapio");

    cardapio.innerHTML = "";

    const produtosDisponiveis = produtos.filter(
        produto =>
            unidades[unidadeAtual].produtos.includes(produto.id)
    );

    produtosDisponiveis.forEach(produto => {

        const div = document.createElement("div");
        div.className = "produto";

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const precoAtual = obterPrecoAtual(produto);

        // Mostrar preço antigo se estiver em promoção
        if (precoAtual < produto.preco) {

            const precoAntigo = document.createElement("p");
            precoAntigo.className = "preco-antigo";

            precoAntigo.textContent =
                formatarPreco(produto.preco);

            div.appendChild(precoAntigo);

            const selo = document.createElement("span");
            selo.className = "selo-oferta";
            selo.textContent = "PROMOÇÃO";

            div.appendChild(selo);
        }

        const preco = document.createElement("p");
        preco.className = "preco";

        preco.textContent = formatarPreco(precoAtual);

        const botao = document.createElement("button");
        botao.textContent = "Adicionar ao Carrinho";

        botao.addEventListener("click", function() {
            adicionarCarrinho(produto.id);
        });

        div.append(nome, preco, botao);

        cardapio.appendChild(div);

    });

}


// Adicionar produto ao carrinho

function adicionarCarrinho(id) {

    const produto = produtos.find(
        item => item.id === id
    );

    if (!produto) {
        return;
    }

    // Verificar se o produto existe na unidade atual
    if (!unidades[unidadeAtual].produtos.includes(id)) {
        return;
    }

    // Criar cópia com o preço vigente
    const produtoCarrinho = {
        ...produto,
        preco: obterPrecoAtual(produto)
    };

    carrinho.push(produtoCarrinho);

    atualizarCarrinho();

}


// Remover produto do carrinho
function removerCarrinho(indice) {
    carrinho.splice(indice, 1);
    atualizarCarrinho();
}

// Atualizar a lista e o total
function atualizarCarrinho() {
    const lista = document.getElementById("lista-carrinho");
    const totalElemento = document.getElementById("total");

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach((produto, indice) => {
        total += produto.preco;

        const item = document.createElement("li");

        const descricao = document.createElement("span");
        descricao.textContent =
            produto.nome + " - " + formatarPreco(produto.preco);

        const botao = document.createElement("button");
        botao.className = "remover";
        botao.textContent = "Remover";

        botao.addEventListener("click", () => {
            removerCarrinho(indice);
        });

        item.append(descricao, botao);
        lista.appendChild(item);
    });

    totalElemento.textContent = total.toFixed(2).replace(".", ",");
}

// Iniciar o cardápio;

// Detectar mudança de unidade
document.getElementById("unidade")
    .addEventListener("change", function() {

        unidadeAtual = this.value;

        // Limpar o carrinho ao trocar de unidade
        carrinho = [];

        atualizarCarrinho();

document.getElementById("area-pedido").hidden = true;

// Fechar telas do pedido anterior ao trocar de unidade
document.getElementById("comprovante").hidden = true;
document.getElementById("area-pagamento").hidden = true;

pedidoAtual = null;


        // Mostrar os produtos da nova unidade
        mostrarProdutos();
        mostrarPromocoes();

        document.getElementById("mensagem").textContent =
            "Unidade alterada! Seu carrinho foi reiniciado.";
    });


// =====================================
// ETAPA 7 - CADASTRO E LOGIN SIMULADOS
// =====================================

// Cadastro temporário de demonstração.
// Não armazenamos a senha informada.
let clienteDemo = null;

// Indica se o cliente está logado
let clienteLogado = false;

// Elementos da página
const formCadastro = document.getElementById("form-cadastro");
const formLogin = document.getElementById("form-login");

const painelAcesso = document.getElementById("painel-acesso");
const painelLogado = document.getElementById("painel-logado");

const mensagemAcesso = document.getElementById("mensagem-acesso");

// Mostrar formulário de cadastro
document.getElementById("aba-cadastro")
    .addEventListener("click", function() {

        formCadastro.hidden = false;
        formLogin.hidden = true;
        mensagemAcesso.textContent = "";

    });

// Mostrar formulário de login
document.getElementById("aba-login")
    .addEventListener("click", function() {

        formCadastro.hidden = true;
        formLogin.hidden = false;
        mensagemAcesso.textContent = "";

    });

// CADASTRO
formCadastro.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    const email = document.getElementById("email-cadastro")
        .value.trim().toLowerCase();

    const senha = document.getElementById("senha-cadastro").value;

    const confirmar = document.getElementById("confirmar-senha").value;

    const aceite = document.getElementById("aceite-privacidade").checked;

    if (nome.length < 3) {
        mensagemAcesso.textContent =
            "Informe um nome com pelo menos 3 caracteres.";
        return;
    }

    if (senha.length < 8) {
        mensagemAcesso.textContent =
            "A senha deve ter pelo menos 8 caracteres.";
        return;
    }

    if (senha !== confirmar) {
        mensagemAcesso.textContent =
            "As senhas não coincidem.";
        return;
    }

    if (!aceite) {
        mensagemAcesso.textContent =
            "Leia o aviso de privacidade para continuar.";
        return;
    }

    // Guardamos apenas nome e e-mail.
    // A senha não é salva.
    clienteDemo = {
        nome: nome,
        email: email
    };

    formCadastro.reset();

    formCadastro.hidden = true;
    formLogin.hidden = false;

    document.getElementById("email-login").value = email;

    mensagemAcesso.textContent =
        "Cadastro de demonstração realizado! Faça login.";

});

// LOGIN SIMULADO
formLogin.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email-login")
        .value.trim().toLowerCase();

    const senha = document.getElementById("senha-login").value;

    if (!clienteDemo) {
        mensagemAcesso.textContent =
            "Faça um cadastro de demonstração primeiro.";
        return;
    }

    if (email !== clienteDemo.email) {
        mensagemAcesso.textContent =
            "E-mail não encontrado nesta demonstração.";
        return;
    }

    // Apenas valida o preenchimento.
    // Não verifica a senha cadastrada.
    if (senha.length === 0) {
        mensagemAcesso.textContent =
            "Informe uma senha.";
        return;
    }

    clienteLogado = true;
    atualizarFidelidade();
    mostrarPedidos();

    document.getElementById("nome-logado").textContent =
        "Olá, " + clienteDemo.nome + "!";

    formLogin.reset();

    painelAcesso.hidden = true;
    painelLogado.hidden = false;

});

// SAIR DA CONTA
document.getElementById("sair")
    .addEventListener("click", function() {

        clienteLogado = false;
        atualizarFidelidade();
        mostrarPedidos();

        painelLogado.hidden = true;
        painelAcesso.hidden = false;

        formCadastro.hidden = true;
        formLogin.hidden = false;

        mensagemAcesso.textContent =
            "Você saiu da demonstração.";

    });


// =====================================
// ETAPA 8 - SISTEMA DE PEDIDOS
// =====================================

// Pedidos ficam apenas na memória da página
let pedidos = [];

// Número sequencial para demonstração
let proximoPedido = 1001;

// Pedido que está aguardando pagamento
let pedidoAtual = null;


// Abrir a tela de finalização
document.getElementById("finalizar")
    .addEventListener("click", function() {

        const mensagem = document.getElementById("mensagem");

        if (!clienteLogado) {
            mensagem.textContent =
                "Faça login antes de finalizar o pedido.";
            return;
        }

        if (carrinho.length === 0) {
            mensagem.textContent =
                "Adicione produtos ao carrinho primeiro.";
            return;
        }

        mensagem.textContent = "";

        const resumo = document.getElementById("resumo-pedido");

        resumo.innerHTML = "";

        let total = 0;

        carrinho.forEach(produto => {
            total += produto.preco;

            const linha = document.createElement("p");

            linha.textContent =
                produto.nome + " - " +
                formatarPreco(produto.preco);

            resumo.appendChild(linha);
        });

        const linhaTotal = document.createElement("h3");

        linhaTotal.textContent =
            "Total: " + formatarPreco(total);

        resumo.appendChild(linhaTotal);

        document.getElementById("area-pedido").hidden = false;

        document.getElementById("area-pedido")
            .scrollIntoView({ behavior: "smooth" });

    });

// Confirmar pedido
document.getElementById("form-pedido")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (!clienteLogado || carrinho.length === 0) {
            alert("Faça login e adicione produtos.");
            return;
        }

        const retirada = document.querySelector(
            'input[name="retirada"]:checked'
        );

        if (!retirada) {
            alert("Escolha como deseja receber.");
            return;
        }

        const observacoes = document
            .getElementById("observacoes").value.trim();

        const total = carrinho.reduce(
            (soma, produto) => soma + produto.preco,
            0
        );

// Verificar desconto de fidelidade
const dadosFidelidade = obterFidelidadeCliente();

const desconto = dadosFidelidade
    ? Math.min(dadosFidelidade.descontoDisponivel, total)
    : 0;

const totalFinal = total - desconto;


        const pedido = {
            numero: proximoPedido++,
            canal: canalAtual,
            cliente: clienteDemo.nome,
            emailCliente: clienteDemo.email,
            unidade: unidades[unidadeAtual].nome,
            produtos: [...carrinho],
            total: total,
            desconto: desconto,
            totalPago: totalFinal,
            retirada: retirada.value,
            observacoes: observacoes,
            status: "Aguardando pagamento"
        };

        pedidos.push(pedido);

// Reservar desconto para este pedido
if (dadosFidelidade && desconto > 0) {
    dadosFidelidade.descontoDisponivel = 0;
    atualizarFidelidade();
}


pedidoAtual = pedido;

mostrarPedidos();



        // Mostrar comprovante
        document.getElementById("numero-pedido").textContent =
            "Pedido #" + pedido.numero;

        document.getElementById("detalhes-pedido").textContent =
            "Cliente: " + pedido.cliente +
            " | Unidade: " + pedido.unidade +
            " | Total a pagar: " + formatarPreco(pedido.totalPago) +
            " | Recebimento: " + pedido.retirada;

        document.getElementById("status-pedido").textContent =
            "Status: " + pedido.status;

        document.getElementById("area-pedido").hidden = true;
        document.getElementById("comprovante").hidden = false;

// Preparar a tela de pagamento
document.getElementById("pagamento-numero").textContent =
    "Pedido #" + pedido.numero;

document.getElementById("pagamento-total").textContent =
    "Total: " + formatarPreco(pedido.totalPago);

// Limpar resultados de pagamentos anteriores
document.getElementById("form-pagamento").reset();

document.getElementById("mensagem-pagamento").textContent = "";

document.getElementById("detalhes-integracao").hidden = true;

document.getElementById("area-pagamento").hidden = false;

        // Limpar carrinho depois da confirmação
        carrinho = [];
        atualizarCarrinho();

        document.getElementById("form-pedido").reset();

        document.getElementById("comprovante")
            .scrollIntoView({ behavior: "smooth" });

    });

// Voltar ao carrinho sem registrar pedido
document.getElementById("cancelar-pedido")
    .addEventListener("click", function() {

        document.getElementById("area-pedido").hidden = true;

    });


// Iniciar um novo pedido
document.getElementById("novo-pedido")
    .addEventListener("click", function() {

        // Esconder telas do pedido anterior
        document.getElementById("comprovante").hidden = true;

        document.getElementById("area-pagamento").hidden = true;

        // Limpar o pedido atual
        pedidoAtual = null;

        // Reexibir o formulário de pagamento
        document.getElementById("form-pagamento").hidden = false;

        document.getElementById("form-pagamento").reset();

        // Voltar ao carrinho
        document.querySelector(".carrinho")
            .scrollIntoView({ behavior: "smooth" });

    });


// =====================================
// ETAPA 9 - PAGAMENTO SIMULADO
// =====================================

// Serviço EXTERNO fictício.
// Não existe conexão com banco ou operadora.
function servicoPagamentoSimulado(solicitacao, resultado) {

    return new Promise((resolve) => {

        // Simula um pequeno tempo de processamento
        setTimeout(() => {

            const aprovado = resultado === "aprovado";

            const resposta = {
                pedido: solicitacao.pedido,
                transacao: "SIM-" + solicitacao.pedido,
                status: aprovado ? "APROVADO" : "RECUSADO",
                mensagem: aprovado
                    ? "Pagamento aprovado na simulação."
                    : "Pagamento recusado na simulação."
            };

            resolve(resposta);

        }, 1200);

    });
}

// Processar pagamento
document.getElementById("form-pagamento")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!pedidoAtual) {
            alert("Nenhum pedido disponível para pagamento.");
            return;
        }

        if (pedidoAtual.status === "Pagamento aprovado") {
            alert("Este pedido já foi pago na simulação.");
            return;
        }

        const formaSelecionada = document.querySelector(
            'input[name="forma-pagamento"]:checked'
        );

        if (!formaSelecionada) {
            alert("Escolha uma forma de pagamento.");
            return;
        }

        const resultadoDesejado = document.getElementById(
            "resultado-simulacao"
        ).value;

        const mensagem = document.getElementById(
            "mensagem-pagamento"
        );

        const botao = document.getElementById("botao-pagar");

        // Impedir cliques repetidos durante o processamento
        botao.disabled = true;
        botao.textContent = "Processando...";

        mensagem.textContent =
            "Enviando solicitação ao serviço fictício...";

        // Dados que seriam enviados ao serviço externo
        const solicitacao = {
            pedido: pedidoAtual.numero,
            valor: pedidoAtual.totalPago,
            moeda: "BRL",
            metodo: formaSelecionada.value
        };

        document.getElementById(
            "requisicao-pagamento"
        ).textContent = JSON.stringify(solicitacao, null, 2);

        document.getElementById(
            "detalhes-integracao"
        ).hidden = false;

        try {

            const resposta = await servicoPagamentoSimulado(
                solicitacao,
                resultadoDesejado
            );

            document.getElementById(
                "resposta-pagamento"
            ).textContent = JSON.stringify(resposta, null, 2);

            if (resposta.status === "APROVADO") {

                pedidoAtual.status = "Pagamento aprovado";

                mensagem.textContent =
                    "Pagamento aprovado! Pedido confirmado.";

// Consumir o desconto após aprovação
const dados = obterFidelidadeCliente();

if (dados && pedidoAtual.desconto > 0) {

    dados.descontoDisponivel = 0;

    atualizarFidelidade();
}


                document.getElementById(
                    "status-pedido"
                ).textContent = "Status: Pagamento aprovado";

                // Bloquear outro pagamento deste pedido
                document.getElementById(
                    "form-pagamento"
                ).hidden = true;

            } else {

                pedidoAtual.status = "Aguardando pagamento";

                mensagem.textContent =
                    "Pagamento recusado. Tente novamente.";

                document.getElementById(
                    "status-pedido"
                ).textContent = "Status: Aguardando pagamento";

            }

        } catch (erro) {

            mensagem.textContent =
                "Erro na simulação. Tente novamente.";

        } finally {

            botao.disabled = false;
            botao.textContent = "Simular Pagamento";

            // Atualizar acompanhamento após o pagamento
             mostrarPedidos();

        }

    });

// =====================================
// ETAPA 10 - ACOMPANHAMENTO DE PEDIDOS
// =====================================

// Ordem dos estados após o pagamento
const etapasPedido = [
    "Pagamento aprovado",
    "Em preparação",
    "Pronto para retirada",
    "Pedido entregue"
];

// Exibir os pedidos cadastrados
function mostrarPedidos() {

    const lista = document.getElementById("lista-pedidos");

    lista.innerHTML = "";

    // Exigir login para visualizar pedidos
    if (!clienteLogado || !clienteDemo) {

        const aviso = document.createElement("p");
        aviso.textContent =
            "Faça login para visualizar seus pedidos.";

        lista.appendChild(aviso);
        return;
    }

    // Filtrar pedidos do cliente atual
    const pedidosCliente = pedidos.filter(pedido =>
        pedido.emailCliente === clienteDemo.email
    );

    if (pedidosCliente.length === 0) {

        const aviso = document.createElement("p");
        aviso.textContent =
            "Nenhum pedido registrado ainda.";

        lista.appendChild(aviso);
        return;
    }

    pedidosCliente.forEach(pedido => {

        const cartao = document.createElement("div");
        cartao.className = "cartao-pedido";

        const titulo = document.createElement("h3");
        titulo.textContent = "Pedido #" + pedido.numero;


const canalPedido = document.createElement("p");

const nomesCanais = {
    web: "Web",
    app: "App",
    totem: "Totem"
};

canalPedido.textContent =
    "Canal: " + (nomesCanais[pedido.canal] || "Web");

        const unidade = document.createElement("p");
        unidade.textContent = "Unidade: " + pedido.unidade;

        const total = document.createElement("p");
        total.textContent =
            "Total pago: " + formatarPreco(pedido.totalPago);

        const retirada = document.createElement("p");
        retirada.textContent =
            "Recebimento: " + pedido.retirada;

        const status = document.createElement("p");
        status.className = "status-atual";
        status.textContent = "Status: " + pedido.status;

       
cartao.append(
    titulo,
    canalPedido,
    unidade,
    total,
    retirada,
    status
);


        // Mostrar progresso somente após aprovação
        const indiceAtual = etapasPedido.indexOf(pedido.status);

        if (indiceAtual >= 0) {

            etapasPedido.forEach((etapa, indice) => {

                const linha = document.createElement("div");
                linha.className = "linha-status";

                const indicador = document.createElement("span");
                indicador.className = "indicador-status";

                if (indice <= indiceAtual) {
                    indicador.classList.add("concluido");
                }

                const texto = document.createElement("span");
                texto.textContent = etapa;

                linha.append(indicador, texto);
                cartao.appendChild(linha);

            });

        }

        // Botões para simular cozinha e atendimento
        const botoes = document.createElement("div");
        botoes.className = "botoes-status";

        if (pedido.status === "Pagamento aprovado") {

            const botao = document.createElement("button");
            botao.textContent = "Iniciar preparação";

            botao.addEventListener("click", () => {
                avancarStatus(pedido.numero);
            });

            botoes.appendChild(botao);

        } else if (pedido.status === "Em preparação") {

            const botao = document.createElement("button");
            botao.textContent = "Marcar como pronto";

            botao.addEventListener("click", () => {
                avancarStatus(pedido.numero);
            });

            botoes.appendChild(botao);

        } else if (pedido.status === "Pronto para retirada") {

            const botao = document.createElement("button");
            botao.textContent = "Confirmar entrega";

            botao.addEventListener("click", () => {
                avancarStatus(pedido.numero);
            });

            botoes.appendChild(botao);

        }

        cartao.appendChild(botoes);

        const aviso = document.createElement("p");
        aviso.className = "aviso-simulacao";
        aviso.textContent =
            "Controles de cozinha e atendimento: demonstração acadêmica.";

        cartao.appendChild(aviso);

        lista.appendChild(cartao);

    });

}

// Avançar o status de um pedido
function avancarStatus(numeroPedido) {

    const pedido = pedidos.find(
        item => item.numero === numeroPedido
    );

    if (!pedido) {
        return;
    }

    const indice = etapasPedido.indexOf(pedido.status);

    // Não avançar pedidos não pagos ou concluídos
    if (indice < 0 || indice >= etapasPedido.length - 1) {
        return;
    }

    pedido.status = etapasPedido[indice + 1];

// Conceder pontos somente quando o pedido for entregue
if (pedido.status === "Pedido entregue") {
    concederPontos(pedido);
}

    // Atualizar o comprovante, se for o pedido atual
    if (pedidoAtual &&
        pedidoAtual.numero === pedido.numero) {

        document.getElementById("status-pedido").textContent =
            "Status: " + pedido.status;
    }

    mostrarPedidos();

}

// Botão para atualizar a lista
document.getElementById("atualizar-pedidos")
    .addEventListener("click", mostrarPedidos);

// Exibir estado inicial
mostrarPedidos();


// =====================================
// ETAPA 11 - PROGRAMA DE FIDELIDADE
// =====================================

// Saldo e recompensas por cliente
const fidelidadeClientes = {};

// Identifica o cliente atual
function obterFidelidadeCliente() {

    if (!clienteLogado || !clienteDemo) {
        return null;
    }

    const email = clienteDemo.email;

    if (!fidelidadeClientes[email]) {

        fidelidadeClientes[email] = {
            pontos: 0,
            descontoDisponivel: 0
        };

    }

    return fidelidadeClientes[email];
}

// Atualizar o saldo na tela
function atualizarFidelidade() {

    const saldo = document.getElementById("saldo-pontos");

    const desconto = document.getElementById(
        "desconto-disponivel"
    );

    const botao = document.getElementById(
        "resgatar-recompensa"
    );

    const dados = obterFidelidadeCliente();

    if (!dados) {

        saldo.textContent = "0";

        desconto.textContent =
            "Faça login para participar do programa.";

        botao.disabled = true;
        return;
    }

    saldo.textContent = dados.pontos;

    if (dados.descontoDisponivel > 0) {

        desconto.textContent =
            "Você tem R$ 5,00 de desconto " +
            "para usar no próximo pedido.";

    } else {

        desconto.textContent =
            "Nenhum desconto resgatado.";

    }

    botao.disabled =
        dados.pontos < 50 ||
        dados.descontoDisponivel > 0;
}

// Conceder pontos quando o pedido for entregue
function concederPontos(pedido) {

    if (pedido.status !== "Pedido entregue") {
        return;
    }

    // Impede pontos duplicados
    if (pedido.pontosConcedidos) {
        return;
    }

    const email = pedido.emailCliente;

    if (!fidelidadeClientes[email]) {

        fidelidadeClientes[email] = {
            pontos: 0,
            descontoDisponivel: 0
        };

    }

    // 1 ponto por real inteiro efetivamente pago
    const pontosGanhos = Math.floor(
        pedido.totalPago ?? pedido.total
    );

    fidelidadeClientes[email].pontos += pontosGanhos;

    pedido.pontosConcedidos = true;

    atualizarFidelidade();
}

// Resgatar recompensa
document.getElementById("resgatar-recompensa")
    .addEventListener("click", function() {

        const dados = obterFidelidadeCliente();

        const mensagem = document.getElementById(
            "mensagem-fidelidade"
        );

        if (!dados) {
            mensagem.textContent =
                "Faça login para resgatar recompensas.";
            return;
        }

        if (dados.pontos < 50) {
            mensagem.textContent =
                "Você precisa de 50 pontos para resgatar.";
            return;
        }

        if (dados.descontoDisponivel > 0) {
            mensagem.textContent =
                "Você já possui um desconto disponível.";
            return;
        }

        dados.pontos -= 50;
        dados.descontoDisponivel = 5;

        mensagem.textContent =
            "Recompensa resgatada com sucesso!";

        atualizarFidelidade();

    });

// Mostrar estado inicial
atualizarFidelidade();

// =====================================
// ETAPA 12 - PROMOÇÕES E CAMPANHAS
// =====================================

// Campanha fictícia ativa
const campanha = {
    nome: "Sabores do Nordeste",
    ativa: true,

    // ID do produto e preço promocional
    precos: {
        1: 19,
        4: 7
    }
};

// Descobrir o preço de um produto
function obterPrecoAtual(produto) {

    const precoPromocional =
        campanha.precos[produto.id];

    if (
        campanha.ativa &&
        precoPromocional !== undefined
    ) {
        return precoPromocional;
    }

    return produto.preco;
}

// Mostrar produtos da campanha
function mostrarPromocoes() {

    const lista = document.getElementById(
        "lista-promocoes"
    );

    const situacao = document.getElementById(
        "situacao-promocao"
    );

    lista.innerHTML = "";

    if (!campanha.ativa) {

        situacao.textContent =
            "Não há campanhas ativas no momento.";

        return;
    }

    situacao.textContent =
        "Campanha ativa! Aproveite os descontos.";

    const produtosPromocionais = produtos.filter(
        produto =>
            campanha.precos[produto.id] !== undefined &&
            unidades[unidadeAtual].produtos.includes(produto.id)
    );

    produtosPromocionais.forEach(produto => {

        const cartao = document.createElement("div");
        cartao.className = "cartao-promocao";

        const selo = document.createElement("span");
        selo.className = "selo-oferta";
        selo.textContent = "OFERTA ESPECIAL";

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const antigo = document.createElement("p");
        antigo.className = "preco-antigo";
        antigo.textContent =
            formatarPreco(produto.preco);

        const atual = document.createElement("p");
        atual.className = "preco-promocional";
        atual.textContent =
            formatarPreco(obterPrecoAtual(produto));

        const botao = document.createElement("button");
        botao.textContent = "Adicionar ao Carrinho";

        botao.addEventListener("click", function() {
            adicionarCarrinho(produto.id);
        });

        cartao.append(
            selo,
            nome,
            antigo,
            atual,
            botao
        );

        lista.appendChild(cartao);

    });

}

// Mostrar campanha inicialmente
mostrarPromocoes();
// Mostrar cardápio com os preços promocionais
mostrarProdutos();

// =====================================
// ETAPA 13 - LGPD E PRIVACIDADE
// =====================================

// Preferência opcional da demonstração
let aceitaMarketing = false;

// Salvar preferência promocional
document.getElementById("salvar-privacidade")
    .addEventListener("click", function() {

        const mensagem = document.getElementById(
            "mensagem-privacidade"
        );

        if (!clienteLogado) {

            mensagem.textContent =
                "Faça login para salvar sua preferência.";

            return;
        }

        aceitaMarketing = document.getElementById(
            "aceite-marketing"
        ).checked;

        if (aceitaMarketing) {

            mensagem.textContent =
                "Preferência salva: participação autorizada.";

        } else {

            mensagem.textContent =
                "Preferência salva: participação não autorizada.";

        }

    });

// Excluir dados da demonstração
document.getElementById("excluir-dados")
    .addEventListener("click", function() {

        const confirmar = confirm(
            "Deseja apagar os dados simulados " +
            "desta sessão? Esta ação não pode ser desfeita."
        );

        if (!confirmar) {
            return;
        }

        // Limpar cadastro e sessão
        clienteDemo = null;
        clienteLogado = false;

        // Limpar pedidos e carrinho
        pedidos = [];
        pedidoAtual = null;
        carrinho = [];

        // Limpar fidelidade
        Object.keys(fidelidadeClientes).forEach(
            email => delete fidelidadeClientes[email]
        );

        // Limpar preferência promocional
        aceitaMarketing = false;

        document.getElementById(
            "aceite-marketing"
        ).checked = false;

        // Limpar formulários
        formCadastro.reset();
        formLogin.reset();

        document.getElementById(
            "form-pedido"
        ).reset();

        document.getElementById(
            "form-pagamento"
        ).reset();

        // Restaurar tela de acesso
        painelLogado.hidden = true;
        painelAcesso.hidden = false;

        formCadastro.hidden = false;
        formLogin.hidden = true;

        mensagemAcesso.textContent =
            "Os dados simulados foram apagados.";

        // Esconder telas de pedidos e pagamento
        document.getElementById(
            "area-pedido"
        ).hidden = true;

        document.getElementById(
            "comprovante"
        ).hidden = true;

        document.getElementById(
            "area-pagamento"
        ).hidden = true;

        document.getElementById(
            "form-pagamento"
        ).hidden = false;

        document.getElementById(
            "detalhes-integracao"
        ).hidden = true;

        // Atualizar informações visuais
        atualizarCarrinho();
        mostrarPedidos();
        atualizarFidelidade();

        document.getElementById(
            "mensagem"
        ).textContent = "";

        document.getElementById(
            "mensagem-fidelidade"
        ).textContent = "";

        document.getElementById(
            "mensagem-privacidade"
        ).textContent =
            "Dados temporários apagados com sucesso.";

    });

// =====================================
// ETAPA 14 - MULTICANALIDADE
// =====================================

// Canal inicial
let canalAtual = "web";

// Elementos dos botões
const botaoWeb = document.getElementById("canal-web");
const botaoApp = document.getElementById("canal-app");
const botaoTotem = document.getElementById("canal-totem");

// Alterar canal de atendimento
function selecionarCanal(canal) {

    canalAtual = canal;

    // Remover estilos do canal anterior
    document.body.classList.remove(
        "modo-web",
        "modo-app",
        "modo-totem"
    );

    // Aplicar o estilo do novo canal
    document.body.classList.add("modo-" + canal);

    // Remover seleção anterior
    [botaoWeb, botaoApp, botaoTotem].forEach(botao => {
        botao.classList.remove("ativo");
        botao.setAttribute("aria-pressed", "false");
    });

    // Atualizar seleção e descrição
    const descricao = document.getElementById(
        "descricao-canal"
    );

    if (canal === "web") {

        botaoWeb.classList.add("ativo");
        botaoWeb.setAttribute("aria-pressed", "true");

        descricao.textContent =
            "Modo Web: experiência para navegador de computador.";

    } else if (canal === "app") {

        botaoApp.classList.add("ativo");
        botaoApp.setAttribute("aria-pressed", "true");

        descricao.textContent =
            "Modo App: experiência mobile demonstrativa, " +
            "com layout compacto e botões adaptados ao toque.";

    } else if (canal === "totem") {

        botaoTotem.classList.add("ativo");
        botaoTotem.setAttribute("aria-pressed", "true");

        descricao.textContent =
            "Modo Totem: autoatendimento demonstrativo, " +
            "com botões maiores para telas sensíveis ao toque.";

    }

}

// Clique no botão Web
botaoWeb.addEventListener("click", function() {
    selecionarCanal("web");
});

// Clique no botão App
botaoApp.addEventListener("click", function() {
    selecionarCanal("app");
});

// Clique no botão Totem
botaoTotem.addEventListener("click", function() {
    selecionarCanal("totem");
});

// Inicializar o modo Web
selecionarCanal("web");


