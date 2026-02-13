import { useState } from "react"

function Dados() {

  // =========================
  // Exercício 1 – Contador
  // =========================
  const [contador, setContador] = useState(0)

  // =========================
  // Exercício 2 – Nome
  // =========================
  const [nome, setNome] = useState("Emily")

  // =========================
  // Desafio Extra
  // =========================
  const [numero, setNumero] = useState(10)

  const aumentar = () => {
    setNumero(numero + 5)
  }

  const diminuir = () => {
    if (numero - 5 >= 0) {
      setNumero(numero - 5)
    }
  }

  return (
    <div>

      <hr />

      <h2>Exercício 1 – Contador</h2>
      <p>Valor: {contador}</p>
      <button onClick={() => setContador(contador + 1)}>
        Somar +1
      </button>

      <hr />

      <h2>Exercício 2 – Alterando Nome</h2>
      <p>Nome: {nome}</p>
      <button onClick={() => setNome("Billie eilish")}>
        Alterar para Billie eilish
      </button>

      <hr />

      <h2>Desafio Extra</h2>
      <p>Número: {numero}</p>
      <button onClick={aumentar}>Aumentar +5</button>
      <button onClick={diminuir}>Diminuir -5</button>

    </div>
  )
}

export default Dados