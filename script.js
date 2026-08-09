let reset_button = document.querySelector("#reset");
let buttons = document.querySelectorAll(".button");
let winner_message = document.querySelector(".msg-win");

let turn0 = true;

const winpatterns = [[0,3,6],[1,4,7],[2,5,8],[0,1,2],[3,4,5],[6,7,8],[0,4,8],[2,4,6]];

const reset = () => {
    buttons.forEach((box) => {
        box.innerText = ' ';
        turn0 = true;
        winner_message.classList.add("msg-win");
        endgame();
    });
    boxstart();
};

const endgame = () => {
    for (let box of buttons) {
        reset_button.innerText = 'RESET';
    }
    boxstart();
};

const tiegame = () => {
    reset_button.innerHTML = 'New Game!';
    winner_message.classList.remove("msg-win");
    winner_message.innerHTML = 'TIE!';
    boxstop();
};

const boxstop = () => {
    for (let box of buttons){
        box.disabled = true;
    }
};

const boxstart = () => {
    for (let box of buttons){
        box.disabled = false;
    }
};

const showwinner = () => {
    winner_message.classList.remove("msg-win");
    reset_button.innerText = 'New Game!';
    boxstop();
}

const checkwinner = () => {

    let foundWinner = false;

    for (let pattern of winpatterns) {
        let pos1 = buttons[pattern[0]].innerText;
        let pos2 = buttons[pattern[1]].innerText;
        let pos3 = buttons[pattern[2]].innerText;
        if (pos1 != "" && pos2 != "" && pos3 != ""){
            if (pos1 === pos2 && pos2 === pos3) {
                foundWinner = true;
                showwinner();
                break;
            }            
        }
    }

    if (!foundWinner){
        let filledboxes = 0;

        for (let box of buttons){
            if (box.innerText.trim() != ""){
                filledboxes++;
            }
        }
        if (filledboxes === 9){
            tiegame();
        }
    }
};

buttons.forEach((box) => {
    box.addEventListener("click", () =>
    {
            if(turn0) {
                box.innerText = 'O';
                turn0 = false;
            }
            else {
                box.innerText = 'X';
                turn0 = true;
            }

            checkwinner();
            box.disabled = true;
    });
});



reset_button.addEventListener("click", reset);