let display = document.getElementById('display');

function press(value){
    display.value += value;

}

function clearDisplay() {
    display.value = '';
}

function deleteLast(){
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try{
        display.value = eval(display.value);

    }
    catch(error){
        display.value = 'Error';
    }
}

document.addEventListener('keydown', function(e){
    if (e.key >= '0' && e.key <= '9'){
        press(e.key);
    }
    else if(e.key === '.'){
        press('.');
    }
    else if (e,key === '+' || e.key === '-' || e.key === '*' || e.key === '/'){
        press(e.key);
    }
    else if(e.key === 'Enter' || e.key === '='){
        e.preventDefault();
        calculate();
    }
    else if ( e.key === 'Backspace'){
        deleteLast();
    }
    else if ( e.key === 'Escape'){
        clearDisplay();
    }
})