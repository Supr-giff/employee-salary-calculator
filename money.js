// calculate to cents
export function toCents(amount) {
    return Math.round(amount * 100);
}

// calculate to Euros
export function toEuros(cents) {
    return cents / 100;
}