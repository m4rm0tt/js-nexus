// @ts-check

export const MAX_DRONES_PER_CORRIDOR = 5;

/**
 * Valide une altitude autorisée.
 */
export function validateAltitude(altitude) {

    switch (altitude) {
        case 50:
            return altitude;
            break;
        case 100:
            return altitude;
            break;
        case 150:
            return altitude;
            break;
        default:
            throw new Error(`Altitude interdite : ${altitude} m`)
    }
}

/**
 * Compte les drones présents à une altitude.
 */
export function countAtAltitude(altitudes, altitude) {
    let x = 0;
    for (const i of altitudes) {
        if(i === altitude) {
            x++;
        }
    }

    return x;
}

/**
 * Vérifie qu'un couloir ne dépasse pas sa capacité.
 */
export function checkCorridor(altitudes, altitude) {
    let x = 0;
    for (const i of altitudes) {
        if(i === altitude) {
            x++;
        }

        if(x > MAX_DRONES_PER_CORRIDOR) {
            throw new Error(`Collision à ${altitude} m`)
        }
    }

    return x;
}

/**
 * Vérifie les altitudes et la capacité de tous les couloirs.
 */
export function checkAirspace(altitudes) {
    const altitudeList = [50, 100, 150]

    for(const i of altitudes) {
        validateAltitude(i);
    }

    for (const y of altitudeList) {
        checkCorridor(altitudes, y);
    }

    return "Espace aérien sûr";
}

/**
 * Produit un rapport sans propager les erreurs de validation.
 */
export function airspaceReport(altitudes) {
    try {
        return checkAirspace(altitudes);
    } catch (e) {
        return `Alerte : ${e.message}`
    }
}
