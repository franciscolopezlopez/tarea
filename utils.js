// script/utils.js

export function isValidExpression(expression) {
    // acepta raíz √
    const regex = /^[a-zA-Z0-9+\-*/()\^\.\s√]+$/;
    return regex.test(expression);
}

/* =============================
   EVALUACIÓN NORMAL (rápida)
============================= */
export function evaluarExpresion(expression) {

    try {

        // potencia
        let exp = expression.replace(/\^/g, '**');

        // raíz cuadrada √9 → Math.sqrt(9)
        exp = exp.replace(/√(\d+(\.\d+)?)/g, 'Math.sqrt($1)');

        console.log("Expresión JS:", exp);

        return eval(exp);

    } catch (error) {
        throw new Error("Expresión inválida");
    }
}

/* =============================
   EVALUACIÓN PASO A PASO 🔥
============================= */
export function evaluarPasoAPaso(expression) {

    let pasos = [];
    let exp = expression;

    /* =============================
       RAÍCES N-ÉSIMAS  (n√x)
       ============================= */

    // 3√8 , 5√32 , √9
    const raizGeneral = /(\d+)?√\s*(\d+(\.\d+)?)/;

    while (raizGeneral.test(exp)) {
        exp = exp.replace(raizGeneral, (match, indice, numero) => {

            const n = indice ? parseFloat(indice) : 2;
            const valor = parseFloat(numero);

            const res = Math.pow(valor, 1 / n);

            pasos.push(`Raíz ${n} de ${valor} = ${res}`);

            return res;
        });
    }

    /* =============================
       POTENCIAS
    ============================= */

    const potenciaRegex = /(\d+(\.\d+)?)\s*\^\s*(\d+(\.\d+)?)/;

    while (potenciaRegex.test(exp)) {
        exp = exp.replace(potenciaRegex, (match, a, _, b) => {
            const res = Math.pow(parseFloat(a), parseFloat(b));
            pasos.push(`${a} ^ ${b} = ${res}`);
            return res;
        });
    }

    /* =============================
       MULTIPLICACIÓN / DIVISIÓN
    ============================= */

    const multDivRegex = /(-?\d+(\.\d+)?)\s*([*/])\s*(-?\d+(\.\d+)?)/;

    while (multDivRegex.test(exp)) {
        exp = exp.replace(multDivRegex, (match, a, _, op, b) => {

            let res =
                op === '*'
                    ? parseFloat(a) * parseFloat(b)
                    : parseFloat(a) / parseFloat(b);

            pasos.push(`${a} ${op} ${b} = ${res}`);
            return res;
        });
    }

    /* =============================
       SUMA / RESTA
    ============================= */

    const sumResRegex = /(-?\d+(\.\d+)?)\s*([+-])\s*(-?\d+(\.\d+)?)/;

    while (sumResRegex.test(exp)) {
        exp = exp.replace(sumResRegex, (match, a, _, op, b) => {

            let res =
                op === '+'
                    ? parseFloat(a) + parseFloat(b)
                    : parseFloat(a) - parseFloat(b);

            pasos.push(`${a} ${op} ${b} = ${res}`);
            return res;
        });
    }

    const resultadoFinal = eval(exp);

    pasos.push(`Resultado final = ${resultadoFinal}`);

    return {
        resultado: resultadoFinal,
        pasos: pasos
    };

}

/* =============================
   TOKENIZER
============================= */
export function tokenize(expression) {
    return expression.match(/(\d+\.\d+|\d+|[a-zA-Z]+|\d*√|[+\-*/^()])/g) || [];
}

