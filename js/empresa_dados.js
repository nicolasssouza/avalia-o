 //PEGANDO ELEMENTOS DOS DOM
const formEmpresas = document.querySelector('#form-empresas')
const divListaempresas = document.querySelector('#div-lista')

//CRIANDO ARRAY veiculos
const empresas = []

formEmpresas.addEventListener('submit', (evt)=>{

    evt.preventDefault()

    const dadosFormEmpresas = new FormData(formEmpresas)

    const empresas ={
        decricao: dadosFormEmpresas.get('descricao'),
        quantidade: dadosFormEmpresas.get('quantidade'),
    }

    //CHAMAR A EMPRESSAS
    addEmpresas(empresas)

    formEmpresas.reset()
})

//FUNÇÃO ADICIONAR EMPRESSAS
const addEmpresas = (objEmpresas) =>{
    empresas.push(objEmpresas)

    listEmpresas()
    
}
//FUNÇÃO DE CALCULO









//FUNÇÃO RESULTADO
const listEmpresas = ()=>{
    divListaempresas.innerHTML = ''

    empresas.forEach((elem, i)=>{
        divListaempresas.innerHTML += `${i+1} -Decrição da empresa: ${elem.decricao} Quantidade de lixo coletad: ${elem.quantidade}`
    })
}