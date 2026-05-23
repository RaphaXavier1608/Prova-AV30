const http        = require('http')
// const alunoRoutes = require('./routes/filmeRoutes')
const filmeRoutes = require('./routes/filmeRoutes')
//const { write } = require('fs')

const servidor = http.createServer((req, res) => {
  if (req.url.startsWith('/filmes')) {
    filmeRoutes(req, res)
  } else if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ mensagem: 'API de Filmes funcionando!' }))
  } else if (req.method === 'GET' && req.url === '/filmes/'){
    const id = parseInt(req.url.split('/')[2])
    const filmeRoutes = filmes.find(filme => filme.id === id)

    if(filmeRoutes) {
      writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(filmeRoutes))
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ erro: 'Filme não encontrado' }))
    }
  }else {
    res.writeHead(404, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ erro: 'Rota não encontrada' }))
  }
})
servidor.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
})


// const novoFilmes = [{ id: proximoId++, titulo: 'O Poderoso Chefão', genero: 'Crime', nota: 9.2 }]

// filmes.push(novoFilmes)