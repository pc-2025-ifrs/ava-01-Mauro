// MMC
function mmc(a, b) {
    if (isNaN(a) || isNaN(b)) {
        return "Erro: entradas inválidas (não são números)";
    }

    if (!Number.isInteger(a) || !Number.isInteger(b)) {
        return "Erro: o MMC só pode ser calculado para números inteiros";
    }

    if (a === 0 && b === 0) {
        return "Erro: MMC indefinido (ambos os números são zero)";
    }

    if (a === 0 || b === 0) {
        return "O MMC é 0 (um dos números é zero)";
    }

    a = Math.abs(a);
    b = Math.abs(b);

    if (a === b) {
        return `O MMC de ${a} e ${b} é ${a} (números iguais)`;
    }

    if (a % b === 0) {
        return `O MMC de ${a} e ${b} é ${a} (${a} é múltiplo de ${b})`;
    }
    if (b % a === 0) {
        return `O MMC de ${a} e ${b} é ${b} (${b} é múltiplo de ${a})`;
    }

    let maior = Math.max(a, b);
    for (let i = maior; ; i++) {
        if (i % a === 0 && i % b === 0) {
            return `O MMC de ${a} e ${b} é ${i}`;
        }
    }
}


// MDC
function mdc(a, b) {
    if (isNaN(a) || isNaN(b)) {
        return "Erro: um ou ambos os valores não são números válidos";
    } else if (!Number.isInteger(a) || !Number.isInteger(b)) {
        return "Erro: o MDC só pode ser calculado para números inteiros";
    } else if (a === 0 && b === 0) {
        return "Erro: MDC indefinido para dois zeros";
    } else if (a === 0) {
        return `O MDC é ${Math.abs(b)} (um dos números é zero)`;
    } else if (b === 0) {
        return `O MDC é ${Math.abs(a)} (um dos números é zero)`;
    }

    a = Math.abs(a);
    b = Math.abs(b);

    let menor = Math.min(a, b);
    let mdcFinal = 1;

    for (let i = 1; i <= menor; i++) {
        if (a % i === 0 && b % i === 0) {
            mdcFinal = i;
        }
    }

    if (a === b) {
        return `O MDC de ${a} e ${b} é ${a} (números iguais)`;
    }

    return `O MDC de ${a} e ${b} é ${mdcFinal}`;
}