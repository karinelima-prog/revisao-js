
const produtos = ["arroz", "feijao", "açucar", "macarrao", "amendoim"];


console.log('todos os produtos')
console.log(produtos)
 

console.log('produtos que começam com a letra A')
console.log(produtos.filter(p => p.toLowerCase().startsWith('a')));
