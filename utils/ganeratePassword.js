function generatePassword(length = 2) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const charsL = "abcdefghijklmnopqrstuvwxyz";
    const charsN = "0123456789"
    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charsL.length);
        password += charsL[randomIndex];
    }
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charsN.length);
        password += charsN[randomIndex];
    }
    return password;
}

module.exports = generatePassword