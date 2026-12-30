function rollDice() {
    const numOfDice = Math.max(1, Number(document.getElementById("numOfDice").value) || 1);
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const diceFiles = [
        "G03.jpg",
        "cartoon-style-dice_78370-2824.avif",
        "a-dying-dice-clipart-on-a-white-background-2KE1Y9H.jpg"
    ];
    const values = [];
    const images = [];

    for (let i = 0; i < numOfDice; i++) {
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        const fileName = diceFiles[(value - 1) % diceFiles.length];
        images.push(`<img src="${fileName}" alt="Dice ${value}">`);
    }

    diceResult.textContent = `dice: ${values.join(", ")}`;
    diceImages.innerHTML = images.join("");
}