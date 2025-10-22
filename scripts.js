const grid = document.getElementById('grid')

const listaCartas = [
  'azul', 'vermelho', 'preto', 'branco', 'amarelo',
  'roxo', 'rosa', 'laranja', 'verde', 'marrom',
]

const criarElemento = (tag, className) => {
  const elemento = document.createElement(tag)
  elemento.className = className
  return elemento
}

const criarCarta = (cor) => {
  const card = criarElemento('div', 'card')
  const inner = criarElemento('div', 'inner')
  const frente = criarElemento('div', 'rosto frente')
  const costa = criarElemento('div', 'rosto costa')

  inner.appendChild(frente)
  inner.appendChild(costa)
  card.appendChild(inner)

  // define a imagem no verso
  costa.style.backgroundImage = `url('./imagens/${cor}.jpg')`

  // salva a cor como atributo
  card.setAttribute('data-cor', cor)

  card.addEventListener('click', () => {
    // se não clicar na carta o tempo não conta
    if (!JogoIniciado) {
      intervalo = setInterval(tempo, 1000)
      JogoIniciado = true
    }
    if (travar || card.classList.contains('clicou')) return

    card.classList.add('clicou')

    if (!primCarta) {
      primCarta = card
    } else {
      segCarta = card
      travar = true
      checarCartas()
    }
  })

  return card
}
let JogoIniciado = false
let travar = false
let primCarta = null
let segCarta = null

const checarCartas = () => {
  movimentos++
  document.getElementById('movimentos').textContent = `Movimentos: ${movimentos}/${maxMovimento}`

  // proibir que o movimento ultrapasse o movimento máximo(10)
  if (movimentos > maxMovimento) {
    alert('Limite Máximo de movimentos. Reinicie o jogo')
  }
  const primCor = primCarta.getAttribute('data-cor')
  const segCor = segCarta.getAttribute('data-cor')

  if (primCor === segCor) {
    primCarta.classList.add('espiar')
    segCarta.classList.add('espiar')

    paresEcontrado++
    document.getElementById('pares').textContent = `Pares: ${paresEcontrado}/${totalPares}`
    // mantém as cartas viradas
    primCarta = null
    segCarta = null
    travar = false
  } else {
    // não combinam → desvira
    setTimeout(() => {
      primCarta.classList.remove('clicou')
      segCarta.classList.remove('clicou')

      primCarta = null
      segCarta = null
      travar = false
    }, 800)
  }
}
let minutos = 0
let segundos = 0
let intervalo = 0

function tempo() {
    segundos ++
    // quando o segundo for maior que 60, vira minuto
    if (segundos == 60) {
        minutos++
        segundos = 0
    }
    const tempo = document.getElementById('tempo')
    tempo.textContent = `${minutos.toString().padStart(2,'0')}:${segundos.toString().padStart(2,'0')}`
}
let movimentos = 0
const maxMovimento = 100
let paresEcontrado = 0
let totalPares = listaCartas.length // contar cartas

function reiniciar() {
  grid.innerHTML = ""

  clearInterval(intervalo)
  segundos = 0
  minutos = 0
  movimentos = 0
  paresEcontrado = 0

  document.getElementById('pares').textContent = `Pares: ${paresEcontrado}/${totalPares}`
  document.getElementById('movimentos').textContent = `Movimentos: ${movimentos}/${maxMovimento}`
  JogoIniciado = false // zerar o movimento
  document.getElementById('tempo').textContent = 'Tempo: 00:00'
  

  const duplicarLista = [...listaCartas, ...listaCartas]

  const embaralhar = duplicarLista.sort(() => Math.random() - 0.5)

  embaralhar.forEach((cor) => {
    const card = criarCarta(cor)
    grid.appendChild(card)
  })
}

function espiar() { // selecionar todas as cartas
    const todasCartas = document.querySelectorAll('.card')

    // virar todas as cartas
    todasCartas.forEach(card => card.classList.add('clicou'))

      // depois de 2 segundos, desvira as que ainda não foram combinadas
      setTimeout(() => {
        todasCartas.forEach(card => {
            const cor = card.getAttribute('data-cor')

            // devirar quem não foi virada
            if (!card.classList.contains('espiar')) {
                card.classList.remove('clicou')
            }
        })
      }, 1000)
}

reiniciar()
