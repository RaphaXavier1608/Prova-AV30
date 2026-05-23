const filmes = [
    { id: 1,titulo: 'de volta Para o futuro', genero: 'Ficção', nota: 8},
    {id: 2, titulo: 'Harry Potter a Pedra Filosofal', genero: 'Ficção', nota: 10},
    {id: 3, titulo: 'It a coisa', genero: 'Terror', nota: 10}  
]
let proximoId = 4

const listarTodos= (req, res) => {
    res.writeHead(200, {'Content-Type': 'application/json'})
    res.end(JSON.stringify(filmes))
}

const buscarPorId = (req, res, id) => {
    let filmesExibir = null

    for (let i = 0; i < filmes.length; i++) {
        if (filmes[i].id === id) {
            filmesExibir = filmes[i]
        }
    }

 if (!filmesExibir) {
        res.writeHead(404, {'Content-Type': 'application/json'})
        res.end(JSON.stringify({erro: 'Filme não encontrado'}))
        return
    }

    res.writeHead(200, {'Content-Type': 'application/json'})
    res.end(JSON.stringify(filmesExibir))
}

const criar = (req, res) => {
    let body = ''

    req.on('data', chunk => {
        body += chunk.toString()
    })

    req.on('end', () => {

      try {
        const novoFilmes = JSON.parse(body)
        if (!novoFilmes.titulo || !novoFilmes.genero || novoFilmes.nota === undefined) {
          res.writeHead(400, {'Content-Type': 'application/json'})
          res.end(JSON.stringify({erro: 'Título e genero são obrigatórios'}))
          return
        } 
        novoFilmes.id = proximoId++
        filmes.push(novoFilmes)
        if (novoFilmes.nota < 0 || novoFilmes.nota > 10) {
          res.writeHead(400, {'Content-Type': 'application/json'})
          res.end(JSON.stringify({erro: 'Nota deve estar entre 0 e 10'}))
          return
        }
        res.writeHead(201)
        res.end(JSON.stringify(novoFilmes))
      } catch (error) {
        res.writeHead(400, {'Content-Type': 'application/json'})
        res.end(JSON.stringify({erro: 'Filme inválido'}))
      } 
        // const dados = JSON.parse(body)
        //   if (!dados.titulo || dados.genero || dados.nota === undefined) {
        //     res.writeHead(400, {'Content-Type': 'application/json'})
        //     res.end(JSON.stringify({erro: 'Título e genero são obrigatórios'}))
        //     return
        // }

        // const novofilmes = {id: proximoId++, titulo: dados.titulo, genero: dados.genero, nota: dados.nota}
        // filmes.push(novoFilmes)

        // res.writeHead(201, {'Content-Type': 'application/json'})
        // res.end(JSON.stringify(novoFilmes))
    })
    }
    const atualizar = (req, res, id) => {
  let indice = -1
  for (let i = 0; i < filmes.length; i++) {
    if (filmes[i].id === id) indice = i
  }
  if (indice === -1) {
    res.writeHead(404, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ erro: 'Filme não encontrado' }))
    return
  }
  let body = ''
  req.on('data', chunk => { body += chunk })
  req.on('end', () => {
    const dados = JSON.parse(body)
   
    if (dados.titulo !== undefined) filmes[indice].titulo= dados.titulo
    if (dados.nota !== undefined) alunos[indice].genero = dados.genero
    if (dados.nota !== undefined) alunos[indice].nota = dados.nota
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(filmes[indice]))
  })
}

const remover = (req, res, id) => {
  let indice = -1
  for (let i = 0; i < filmes.length; i++) {
    if (filmes[i].id === id) indice = i
  }
  if (indice === -1) {
    res.writeHead(404, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ erro: 'Filme não encontrado' }))
    return
  }

  filmes.splice(indice, 1)

  res.writeHead(204)
  res.end()
}
module.exports = { listarTodos, buscarPorId, criar, atualizar, remover }


const novoFilmes = [{ id: proximoId++, titulo: 'O Poderoso Chefão', genero: 'Crime', nota: 9.2 }]

filmes.push(novoFilmes)