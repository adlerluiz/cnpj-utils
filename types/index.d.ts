/**
 * Validador de CNPJ (Suporta o modelo numérico atual e o alfanumérico de 2026)
 * @param cnpj - O CNPJ a ser validado (com ou sem máscara)
 * @returns Retorna true se o CNPJ for válido
 */
declare function validarCNPJ(cnpj: string | number): boolean;

/**
 * Gera um CNPJ válido no novo formato alfanumérico (2026)
 * @param formatar - Se true, retorna com a máscara (XX.XXX.XXX/XXXX-XX)
 * @returns CNPJ válido gerado
 */
declare function gerarCNPJ(formatar?: boolean): string;

/**
 * Formata um CNPJ aplicando a máscara padrão (XX.XXX.XXX/XXXX-XX)
 * @param cnpj - O CNPJ a ser formatado
 * @returns CNPJ formatado, ou o original se o tamanho for inválido
 */
declare function formatarCNPJ(cnpj: string | number): string;

/**
 * Limpa a formatação de um CNPJ, retornando apenas números e letras maiúsculas
 * @param cnpj - O CNPJ com ou sem máscara
 * @returns CNPJ limpo
 */
declare function limparCNPJ(cnpj: string | number): string;

export = { validarCNPJ, gerarCNPJ, formatarCNPJ, limparCNPJ };
