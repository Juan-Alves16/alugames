const RENTALS_STORAGE_KEY = 'alugames-rentals';
const savedRentals = localStorage.getItem(RENTALS_STORAGE_KEY);
const isFirstInitialization = savedRentals === null;
const rentals = JSON.parse(savedRentals || '{}');
const mainScreen = document.querySelector('.main');
const rentalScreen = document.getElementById('rental-screen');
const rentalForm = document.getElementById('rental-form');
const returnDateInput = document.getElementById('return-date');
const sameDayHoursGroup = document.getElementById('same-day-hours-group');
const sameDayHoursSelect = document.getElementById('same-day-hours');
const sameDayHoursHelp = document.getElementById('same-day-hours-help');
const returnConfirmationScreen = document.getElementById('return-confirmation-screen');
let selectedGameId = null;
let selectedReturnGameId = null;

function formatarData(data) {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');
    return `${ano}-${mes}-${dia}`;
}

function formatarDataHora(data) {
    const horas = String(data.getHours()).padStart(2, '0');
    const minutos = String(data.getMinutes()).padStart(2, '0');
    const segundos = String(data.getSeconds()).padStart(2, '0');
    const milissegundos = String(data.getMilliseconds()).padStart(3, '0');
    return `${formatarData(data)}T${horas}:${minutos}:${segundos}.${milissegundos}`;
}

function obterDataPrazo(prazo) {
    return new Date(prazo.length === 10 ? `${prazo}T23:59:59.999` : prazo);
}

function calcularHorasDisponiveisHoje() {
    const agora = new Date();
    const fimDoDia = new Date(agora);
    fimDoDia.setHours(24, 0, 0, 0);
    return Math.floor((fimDoDia - agora) / 3600000);
}

function atualizarOpcoesDeHoras() {
    const aluguelHoje = returnDateInput.value === formatarData(new Date());
    returnDateInput.setCustomValidity('');
    sameDayHoursGroup.hidden = !aluguelHoje;
    sameDayHoursSelect.disabled = !aluguelHoje;
    sameDayHoursSelect.required = aluguelHoje;
    sameDayHoursSelect.setCustomValidity('');

    if (!aluguelHoje) {
        return;
    }

    const opcaoInicial = document.createElement('option');
    opcaoInicial.value = '';
    opcaoInicial.textContent = 'Selecione a quantidade de horas';
    sameDayHoursSelect.replaceChildren(opcaoInicial);

    const horasDisponiveis = calcularHorasDisponiveisHoje();
    for (let horas = 1; horas <= horasDisponiveis; horas += 1) {
        const opcao = document.createElement('option');
        opcao.value = String(horas);
        opcao.textContent = `${horas} ${horas === 1 ? 'hora' : 'horas'}`;
        sameDayHoursSelect.appendChild(opcao);
    }

    sameDayHoursHelp.textContent = horasDisponiveis
        ? `O limite hoje é de ${horasDisponiveis} ${horasDisponiveis === 1 ? 'hora' : 'horas'}, considerando o horário atual.`
        : 'Falta menos de uma hora para o fim do dia. Escolha outra data.';
}

function adicionarUmMes(data) {
    const proximoMes = new Date(data);
    const diaOriginal = proximoMes.getDate();
    proximoMes.setDate(1);
    proximoMes.setMonth(proximoMes.getMonth() + 1);
    const ultimoDiaDoMes = new Date(
        proximoMes.getFullYear(),
        proximoMes.getMonth() + 1,
        0
    ).getDate();
    proximoMes.setDate(Math.min(diaOriginal, ultimoDiaDoMes));
    return proximoMes;
}

function salvarPrazos() {
    localStorage.setItem(RENTALS_STORAGE_KEY, JSON.stringify(rentals));
}

function imprimirJogosAlugados() {
    const quantidade = Object.keys(rentals).length;
    const mensagem = quantidade === 1
        ? '1 jogo alugado'
        : `${quantidade} jogos alugados`;

    console.log(`Total: ${mensagem}.`);
}

function obterJogo(id) {
    return document.getElementById(`game-${id}`);
}

function atualizarJogo(id, prazo) {
    const jogo = obterJogo(id);
    const imagem = jogo.querySelector('.dashboard__item__img');
    const botao = jogo.querySelector('.dashboard__item__button');
    const contador = document.getElementById(`deadline-game-${id}`);

    imagem.classList.toggle('dashboard__item__img--rented', Boolean(prazo));
    botao.classList.toggle('dashboard__item__button--return', Boolean(prazo));
    botao.textContent = prazo ? 'Devolver' : 'Alugar';
    contador.hidden = !prazo;

    if (prazo) {
        const hoje = new Date();
        const dataDevolucao = obterDataPrazo(prazo);

        if (formatarData(dataDevolucao) === formatarData(hoje)) {
            const horasRestantes = Math.max(0, Math.ceil((dataDevolucao - hoje) / 3600000));
            contador.textContent = horasRestantes === 0
                ? 'Prazo encerrado'
                : `Faltam ${horasRestantes} ${horasRestantes === 1 ? 'hora' : 'horas'} para devolver`;
        } else {
            const hojeUtc = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
            const devolucaoUtc = Date.UTC(
                dataDevolucao.getFullYear(),
                dataDevolucao.getMonth(),
                dataDevolucao.getDate()
            );
            const diasRestantes = Math.round((devolucaoUtc - hojeUtc) / 86400000);
            contador.textContent = `Faltam ${diasRestantes} ${diasRestantes === 1 ? 'dia' : 'dias'} para devolver`;
        }
    } else {
        contador.textContent = '';
    }
}

function abrirTelaDeAluguel(id) {
    selectedGameId = id;
    const jogo = obterJogo(id);
    const nomeJogo = jogo.querySelector('.dashboard__item__name').textContent;
    const hoje = new Date();

    document.getElementById('rental-game-name').textContent = nomeJogo;
    returnDateInput.min = formatarData(hoje);
    returnDateInput.max = formatarData(adicionarUmMes(hoje));
    returnDateInput.value = '';
    returnDateInput.setCustomValidity('');
    sameDayHoursSelect.value = '';
    atualizarOpcoesDeHoras();
    mainScreen.hidden = true;
    rentalScreen.hidden = false;
    returnDateInput.focus();
}

function fecharTelaDeAluguel() {
    rentalScreen.hidden = true;
    mainScreen.hidden = false;
    selectedGameId = null;
    returnDateInput.value = '';
    sameDayHoursSelect.value = '';
    atualizarOpcoesDeHoras();
}

function devolverJogo(id) {
    delete rentals[id];
    salvarPrazos();
    atualizarJogo(id, null);
    imprimirJogosAlugados();
}

function abrirConfirmacaoDevolucao(id) {
    selectedReturnGameId = id;
    const nomeJogo = obterJogo(id).querySelector('.dashboard__item__name').textContent;
    document.getElementById('return-game-name').textContent = nomeJogo;
    mainScreen.hidden = true;
    returnConfirmationScreen.hidden = false;
    document.getElementById('cancel-return').focus();
}

function fecharConfirmacaoDevolucao() {
    returnConfirmationScreen.hidden = true;
    mainScreen.hidden = false;
    selectedReturnGameId = null;
}

function confirmarDevolucao() {
    if (selectedReturnGameId === null) {
        return;
    }

    devolverJogo(selectedReturnGameId);
    fecharConfirmacaoDevolucao();
}

function alterarStatus(id) {
    if (rentals[id]) {
        abrirConfirmacaoDevolucao(id);
    } else {
        abrirTelaDeAluguel(id);
    }

    return false;
}

function confirmarAluguel(event) {
    event.preventDefault();

    const hoje = formatarData(new Date());
    const limite = formatarData(adicionarUmMes(new Date()));
    if (returnDateInput.value < hoje || returnDateInput.value > limite) {
        returnDateInput.setCustomValidity('Escolha uma data entre hoje e o próximo mês.');
        returnDateInput.reportValidity();
        return;
    }

    const aluguelHoje = returnDateInput.value === hoje;
    const horasDisponiveis = aluguelHoje ? calcularHorasDisponiveisHoje() : null;
    if (aluguelHoje && horasDisponiveis === 0) {
        sameDayHoursSelect.setCustomValidity('Falta menos de uma hora para o fim do dia. Escolha outra data.');
        sameDayHoursSelect.reportValidity();
        return;
    }

    if (!rentalForm.reportValidity()) {
        return;
    }

    let dataDevolucao;
    if (aluguelHoje) {
        const horasSelecionadas = Number(sameDayHoursSelect.value);
        if (!Number.isInteger(horasSelecionadas) || horasSelecionadas < 1 || horasSelecionadas > horasDisponiveis) {
            sameDayHoursSelect.setCustomValidity('Escolha uma quantidade de horas disponível até o fim do dia.');
            sameDayHoursSelect.reportValidity();
            atualizarOpcoesDeHoras();
            return;
        }

        dataDevolucao = new Date();
        dataDevolucao.setHours(dataDevolucao.getHours() + horasSelecionadas);
    } else {
        const [ano, mes, dia] = returnDateInput.value.split('-').map(Number);
        dataDevolucao = new Date(ano, mes - 1, dia, 23, 59, 59, 999);
    }

    rentals[selectedGameId] = formatarDataHora(dataDevolucao);
    salvarPrazos();
    atualizarJogo(selectedGameId, rentals[selectedGameId]);
    imprimirJogosAlugados();
    fecharTelaDeAluguel();
}

function atualizarPrazos() {
    let prazosAlterados = false;

    Object.keys(rentals).forEach((id) => {
        if (Date.now() >= obterDataPrazo(rentals[id]).getTime()) {
            delete rentals[id];
            prazosAlterados = true;
        }
    });

    if (prazosAlterados) {
        salvarPrazos();
        imprimirJogosAlugados();
    }

    document.querySelectorAll('.dashboard__items__item').forEach((jogo) => {
        atualizarJogo(jogo.id.replace('game-', ''), rentals[jogo.id.replace('game-', '')] || null);
    });
}

function iniciarAlugueis() {
    document.querySelectorAll('.dashboard__items__item').forEach((jogo) => {
        const id = jogo.id.replace('game-', '');
        const botao = jogo.querySelector('.dashboard__item__button');
        const prazoSalvo = rentals[id];
        const estaAlugadoNoHtml = botao.classList.contains('dashboard__item__button--return');

        if (prazoSalvo && Date.now() >= obterDataPrazo(prazoSalvo).getTime()) {
            delete rentals[id];
        } else if (prazoSalvo) {
            return;
        } else if (estaAlugadoNoHtml && isFirstInitialization) {
            const prazoInicial = new Date();
            prazoInicial.setDate(prazoInicial.getDate() + 7);
            rentals[id] = formatarData(prazoInicial);
        }
    });

    salvarPrazos();
    atualizarPrazos();
    imprimirJogosAlugados();
}

rentalForm.addEventListener('submit', confirmarAluguel);
returnDateInput.addEventListener('change', atualizarOpcoesDeHoras);
sameDayHoursSelect.addEventListener('change', () => sameDayHoursSelect.setCustomValidity(''));
document.getElementById('cancel-rental').addEventListener('click', fecharTelaDeAluguel);
document.getElementById('cancel-return').addEventListener('click', fecharConfirmacaoDevolucao);
document.getElementById('confirm-return').addEventListener('click', confirmarDevolucao);
iniciarAlugueis();
window.setInterval(atualizarPrazos, 60000);