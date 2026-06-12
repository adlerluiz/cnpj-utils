const assert = require('assert');
const { validarCNPJ, gerarCNPJ, formatarCNPJ, limparCNPJ } = require('../lib/index.js');

console.log('Iniciando bateria de testes...\n');

// 1. Testes de Validação
console.log('Testando validarCNPJ...');
assert.strictEqual(validarCNPJ('12.345.678/0001-95'), true, 'CNPJ numérico formatado deveria ser válido');
assert.strictEqual(validarCNPJ('12345678000195'), true, 'CNPJ numérico limpo deveria ser válido');
assert.strictEqual(validarCNPJ('12.ABC.345/01DE-35'), true, 'CNPJ alfanumérico formatado deveria ser válido');
assert.strictEqual(validarCNPJ('12ABC34501DE35'), true, 'CNPJ alfanumérico limpo deveria ser válido');
assert.strictEqual(validarCNPJ('12.345.678/0001-90'), false, 'CNPJ com DV incorreto deveria ser inválido');
assert.strictEqual(validarCNPJ('11111111111111'), false, 'CNPJ numérico inválido (111...) passou');
assert.strictEqual(validarCNPJ(''), false, 'CNPJ vazio deveria ser inválido');
assert.strictEqual(validarCNPJ(null), false, 'CNPJ null deveria ser inválido');

// 2. Testes de Geração
console.log('Testando gerarCNPJ...');
const cnpjGerado = gerarCNPJ();
assert.strictEqual(cnpjGerado.length, 14, 'O CNPJ gerado deve ter exatamente 14 caracteres');
assert.strictEqual(validarCNPJ(cnpjGerado), true, 'O CNPJ gerado aleatoriamente deve ser válido matematicamente');

const cnpjFormatadoGerado = gerarCNPJ(true);
assert.strictEqual(cnpjFormatadoGerado.length, 18, 'O CNPJ gerado com máscara deve ter 18 caracteres');
assert.strictEqual(validarCNPJ(cnpjFormatadoGerado), true, 'O CNPJ formatado gerado deve ser válido');

// 3. Testes de Formatação
console.log('Testando formatarCNPJ...');
assert.strictEqual(formatarCNPJ('12345678000195'), '12.345.678/0001-95', 'Falha ao formatar CNPJ numérico');
assert.strictEqual(formatarCNPJ('12ABC34501DE35'), '12.ABC.345/01DE-35', 'Falha ao formatar CNPJ alfanumérico');
assert.strictEqual(formatarCNPJ('123'), '123', 'CNPJs com tamanho incorreto devem ser devolvidos intactos');

// 4. Testes de Limpeza
console.log('Testando limparCNPJ...');
assert.strictEqual(limparCNPJ('12.345.678/0001-95'), '12345678000195', 'Falha ao limpar CNPJ numérico');
assert.strictEqual(limparCNPJ('12.ABC.345/01DE-35'), '12ABC34501DE35', 'Falha ao limpar CNPJ alfanumérico');
assert.strictEqual(limparCNPJ('**12--..AB??//'), '12AB', 'Falha ao remover caracteres bizarros');

console.log('\n✅ Todos os testes passaram com sucesso! O pacote está sólido.');
