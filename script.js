// A simple script to simulate the dancing feature
document.addEventListener('DOMContentLoaded', () => {
    const characterContainer = document.getElementById('character-container');
    const danceButton1 = document.getElementById('dance-button-1');
    const danceButton2 = document.getElementById('dance-button-2');

    // A simple function to display a "dancing" message
    function makeCharacterDance(move) {
        characterContainer.innerHTML = `<p>AI character is performing ${move}!</p>`;
    }

    danceButton1.addEventListener('click', () => {
        makeCharacterDance('the Robot');
    });

    danceButton2.addEventListener('click', () => {
        makeCharacterDance('the Macarena');
    });
});