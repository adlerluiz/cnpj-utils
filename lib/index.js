/**
 * Validador de CNPJ (Suporta o modelo numérico atual e o alfanumérico de 2026)
 * @param {string} cnpj - O CNPJ a ser validado (com ou sem máscara)
 * @returns {boolean} - Retorna true se o CNPJ for válido
 */
function validarCNPJ(cnpj) {
    if (!cnpj) return false;

    const limpador = limparCNPJ(cnpj);

    // O CNPJ precisa ter exatamente 14 caracteres
    if (limpador.length !== 14) return false;

    // Verifica se os dois últimos caracteres (Dígitos Verificadores) são estritamente numéricos
    if (!/^\d{2}$/.test(limpador.slice(-2))) return false;

    // Converte os 14 caracteres para os valores decimais correspondentes (ASCII - 48)
    const valores = [];
    for (let i = 0; i < 14; i++) {
        const codigoAscii = limpador.charCodeAt(i);
        const valorDecimal = codigoAscii - 48;

        // Validação preventiva dos caracteres aceitáveis (0-9 e A-Z)
        if (valorDecimal < 0 || (valorDecimal > 9 && (codigoAscii < 65 || codigoAscii > 90))) {
            return false;
        }

        valores.push(valorDecimal);
    }

    // Validação do Primeiro Dígito Verificador (DV1)
    const pesosDV1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let soma1 = 0;
    for (let i = 0; i < 12; i++) {
        soma1 += valores[i] * pesosDV1[i];
    }
    let resto1 = soma1 % 11;
    let dv1Esperado = resto1 < 2 ? 0 : 11 - resto1;

    if (valores[12] !== dv1Esperado) return false;

    // Validação do Segundo Dígito Verificador (DV2)
    const pesosDV2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let soma2 = 0;
    for (let i = 0; i < 13; i++) {
        soma2 += valores[i] * pesosDV2[i];
    }
    let resto2 = soma2 % 11;
    let dv2Esperado = resto2 < 2 ? 0 : 11 - resto2;

    if (valores[13] !== dv2Esperado) return false;

    return true;
}

/**
 * Gerador de CNPJ Alfanumérico (Padrão Receita Federal 2026)
 * @param {boolean} formatar - Se true, retorna com a máscara (XX.XXX.XXX/XXXX-XX)
 * @returns {string} - CNPJ válido gerado
 */
function gerarCNPJ(formatar = false) {
    // Caracteres permitidos pela Receita Federal (0-9 e A-Z, removendo I, O, Q e F)
    const caracteresPermitidos = "0123456789ABCDEGHJKLMNPRSTUVWXYZ";

    let cnpjSemDV = "";
    const valoresDecimais = [];

    // 1. Gera os 12 primeiros caracteres alfanuméricos aleatórios
    for (let i = 0; i < 12; i++) {
        const indiceAleatorio = Math.floor(Math.random() * caracteresPermitidos.length);
        const caractere = caracteresPermitidos[indiceAleatorio];

        cnpjSemDV += caractere;

        // Converte o caractere para o valor decimal correspondente (ASCII - 48)
        const valorDecimal = caractere.charCodeAt(0) - 48;
        valoresDecimais.push(valorDecimal);
    }

    // 2. Cálculo do Primeiro Dígito Verificador (DV1)
    const pesosDV1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let soma1 = 0;
    for (let i = 0; i < 12; i++) {
        soma1 += valoresDecimais[i] * pesosDV1[i];
    }
    let resto1 = soma1 % 11;
    let dv1 = resto1 < 2 ? 0 : 11 - resto1;

    // Adiciona o DV1 aos arrays para o próximo cálculo
    cnpjSemDV += dv1;
    valoresDecimais.push(dv1);

    // 3. Cálculo do Segundo Dígito Verificador (DV2)
    const pesosDV2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let soma2 = 0;
    for (let i = 0; i < 13; i++) {
        soma2 += valoresDecimais[i] * pesosDV2[i];
    }
    let resto2 = soma2 % 11;
    let dv2 = resto2 < 2 ? 0 : 11 - resto2;

    // Concatena o último dígito
    const cnpjCompleto = cnpjSemDV + dv2;

    // 4. Formatação opcional com a máscara padrão
    if (formatar) {
        return cnpjCompleto.replace(/^([A-Z0-9]{2})([A-Z0-9]{3})([A-Z0-9]{3})([A-Z0-9]{4})([0-9]{2})$/, "$1.$2.$3/$4-$5");
    }

    return cnpjCompleto;
}

/**
 * Formata um CNPJ (Numérico ou Alfanumérico) aplicando a máscara padrão
 * @param {string|number} cnpj - O CNPJ sem formatação (ou já formatado)
 * @returns {string} - CNPJ formatado (XX.XXX.XXX/XXXX-XX), ou o original se não tiver 14 caracteres
 */
function formatarCNPJ(cnpj) {
    if (!cnpj) return "";

    // Remove qualquer caractere que não seja número ou letra (A-Z)
    const limpo = String(cnpj).toUpperCase().replace(/[^A-Z0-9]/g, "");

    // Se não tiver 14 caracteres, retorna a string original por segurança
    if (limpo.length !== 14) return String(cnpj);

    return limpo.replace(/^([A-Z0-9]{2})([A-Z0-9]{3})([A-Z0-9]{3})([A-Z0-9]{4})([0-9]{2})$/, "$1.$2.$3/$4-$5");
}

/**
 * Limpa a formatação de um CNPJ, retornando apenas números e letras maiúsculas.
 * @param {string|number} cnpj - O CNPJ a ser limpo
 * @returns {string} - CNPJ sem máscara
 */
function limparCNPJ(cnpj) {
    if (!cnpj) return "";
    return String(cnpj).toUpperCase().replace(/[^A-Z0-9]/g, "");
}

module.exports = {
    validarCNPJ,
    gerarCNPJ,
    formatarCNPJ,
    limparCNPJ
}