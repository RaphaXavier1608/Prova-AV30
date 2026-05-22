
const http = require ('http')

const lanches = [
  { id: 1, titulo: 'X-burguer', preco: 18.00 },
  { id: 2, titulo: 'X-salada', preco: 20.00 },
  { id: 3, titulo: 'X-bacon', preco: 22.00 },
]
let proximoId = 4

const servidor = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200);
    res.end(JSON.stringify({ API: "Cardápio da lanchonete", versao: "1.0" }));
  } else if (req.method === 'GET' && req.url === '/lanches') {
    res.writeHead(200);
    res.end(JSON.stringify(lanches));
  } else if (req.method === 'GET' && req.url === '/lanches/destaques') {
    const destaques = lanches.filter(lanche => lanche.preco < 20.00);
    res.writeHead(200);
    res.end(JSON.stringify(destaques));
  } else if (req.method === 'GET' && req.url.startsWith('/lanches/')) {
    const id = parseInt(req.url.split('/')[2]);
    const lanche = lanches.find(lanche => lanche.id === id);

    if (lanche) {
      res.writeHead(200);
      res.end(JSON.stringify(lanche));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ mensagem: 'Lanche não encontrado' }));
    }
  } else if (req.method === 'POST' && req.url === '/lanches') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const novoLanche = JSON.parse(body);

        if (!novoLanche.nome || !novoLanche.preco) {
          res.writeHead(400);
          res.end(JSON.stringify({ mensagem: 'Dados inválidos. O lanche deve conter nome e preco.' }));
          return;
        }

        novoLanche.id = lanches.length ? lanches[lanches.length - 1].id + 1 : 1;
        lanches.push(novoLanche);

        res.writeHead(201);
        res.end(JSON.stringify(novoLanche));
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ mensagem: 'Erro ao processar os dados enviados.' }));
      }
    });
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ mensagem: 'Rota não encontrada' }));
  }
});

servidor.listen(3000, () => console.log('servidor rodando em http://localhost:3000'));


const novoLanche = [{ id: proximoId++ , nome: 'Misto Quente', preco: 12.00 },
  { id: proximoId++ , nome: 'Cachorro Quente', preco: 15.00 },
];
lanches.push(novoLanche);