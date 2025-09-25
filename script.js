// Seleção de elementos
const multiplicationForm = document.querySelector('#multiplication-form')
const numberInput = document.querySelector('#number')
const multiplicationInput = document.querySelector('#multiplicator')
const span = document.querySelector('span')

// Funções
const createTable = (number, multiplicatorNumber) => {
  // Limpando tabela
  const multiplicationTable = document.querySelector('#multiplication-operation')
  multiplicationTable.innerHTML = ''
  span.innerText = number
  
  // Criando nova tabela
  for (let i = 1; i <= multiplicatorNumber; i++) {
    const result = number * i
    
    const template = `
    <div class="row">
      <div class="operation">${number} x ${i} = </div>
      <div class="result">${result}</div>
    </div>`
    
    const parser = new DOMParser()
    const htmlTemplate = parser.parseFromString(template, "text/html")
    const row = htmlTemplate.querySelector('.row')
    multiplicationTable.appendChild(row)
  }
}

// Eventos
multiplicationForm.addEventListener("submit", (e) => {
  // Previne recarregamento da página 
  e.preventDefault()
  
  // Valores de input
  const multiplicationNumber = Number.parseInt(numberInput.value)
  const multiplicatorNumber = Number.parseInt(multiplicationInput.value)
  
  // Verifica se ten algum input sem valor
  if(!multiplicationNumber || !multiplicatorNumber) { return }
  
  // Chamada à função de criação de 'tabela'
  createTable(multiplicationNumber, multiplicatorNumber)
})