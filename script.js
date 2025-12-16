function changeColor() {
    const card = document.querySelector('.card');
    const nameText = document.getElementById('name');
    
    // Generate a random color
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    
    // Change background of the card border
    document.querySelector('.profile-img').style.borderColor = randomColor;
    document.querySelector('button').style.backgroundColor = randomColor;
    
    nameText.innerText = "Hello, World!";
    console.log("Button clicked! Color changed to: " + randomColor);
}