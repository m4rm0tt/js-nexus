// @ts-check

/**
 * Additionne un nombre variable de fragments d'énergie.
 */
export function sumFragments(...fragments) {
    let x = 0;

    for (const fragment of fragments) {
        x += fragment;
    }

    return x;
}

/**
 * Compte le nombre de fragments reçus.
 */
export function countFragments(...fragments) {
    let x = 0;

    for (const fragment of fragments) {
        x++;
    }

    return x;
}

/**
 * Calcule la moyenne des fragments reçus.
 */
export function averageFragments(...fragments) {
    let x = 0;
    let y = 0;

    for (const fragment of fragments) {
        x += fragment;
        y++;
    }

    return x / y;
}

/**
 * Ajoute la somme des fragments à une valeur de base.
 */
export function totalWithBase(base, ...fragments) {
    let x = base;

    return x + sumFragments(... fragments);
}

/**
 * Construit un libellé indiquant le nombre de valeurs.
 */
export function formulaLabel(name, ...values) {
    let x = 0;

    for (const value of values) {
        x++;
    }

    return `${name} : ${x} valeurs`;
}

/**
 * Prépare un résumé contenant la somme des valeurs.
 */
export function prepareMixture(name, ...values) {
    let total = sumFragments(... values);

    return `${name} = ${total}`;
}
