// @ts-check

/**
 * Vérifie si l'énérgie est valide
 * @param energy {number} énérgie a faire valider
 * @returns {number} retourne énérgie si valide, sinon retourne une exception
 */
export function validateEnergy(energy) {
    if (energy < 0) {
        throw new Error("Énergie invalide")
    }
    else {
        return energy;
    }
}

/**
 * Vérifie une énergie sans propager l'exception.
 * @param energy énérgie à faire valider
 * @returns {string} retourne si l'énérgie et valide ou invalide
 */
export function safeEnergyCheck(energy) {
    try {
        validateEnergy(energy);

        return "Énergie valide"
    } catch (error) {
        return "Énergie invalide"
    }
}

/**
 * Valide un code de porte autorisé.
 * @param code code à valider
 * @returns {*} retourne le code si valide, sinon retourne une exception.
 */
export function validateGateCode(code) {
    const codes = ["ALPHA", "BETA", "OMEGA"]

    if (codes.includes(code)) {
        return code;
    }
    else {
        throw new Error("Code inconnu")
    }
}

/**
 * Vérifie un code de porte sans propager l'exception.
 * @param code code à valider
 * @returns {string} retourne si le code est accepté ou non
 */
export function safeGateCheck(code) {
    try {
        validateGateCode(code);
        return "Code accepté"
    } catch (error) {
        return "Code refusé"
    }
}

/**
 * Compte les tentatives valides représentées par `A` ou `B`.
 * @param text Chaine de caractères à compter
 * @returns {number} Nombre de tentative valide
 */
export function countValidAttempts(text) {
    var x = 0;

    for (let i of text) {
        if(i == "A" || i == "B"){
            x++;
        }
    }

    return x;
}

/**
 * Compte les tentatives effectuées jusqu'au troisième `X` ou à la fin.
 * @param sequence Chaine de caractère à compter
 * @returns {number} Nombre de tentative valide
 */
export function attemptsBeforeLock(sequence) {
    var x = 0;
    var y = 0;

    for (let i of sequence) {
        if(i == "X"){
            x++;
        }
        y++;

        if (x>=3) {
            return y;
        }
    }
    return y;
}
