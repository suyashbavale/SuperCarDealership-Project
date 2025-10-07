const buttons = document.getElementsByClassName("buyButton");

for (let i = 0; i < buttons.length; i++) 
    buttons[i].addEventListener("click", function() {
        alert(`"Congratulations!!! Yesterday’s legend, today’s dream—your supercar journey begins now.
        "Head to our showroom to seal the deal and ignite your passion for timeless supercar excellence."`);
    });

    