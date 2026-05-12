let display = document.getElementById('display');

function appendToDisplay(value) {
    let current=display.value;
    let lastchar=current[current.length-1]

    if(display.value==='error'){
        display.value='';
    }

    if(
        current===''&&
        (value === '+' || value === '*' || value === '/' || value==='%')

    ){ 
        display.value = 'error';

setTimeout(() => {
    display.value = '';
}, 1000);
       return;
    }

    if(
       ( lastchar==='*'||lastchar==='+'||lastchar==='-'||lastchar==='/'||lastchar==='%')&&
        ( value==='*'||value==='+'||value==='-'||value==='/'||value==='%')
    ){
        display.value = 'error';

setTimeout(() => {
    display.value = '';
}, 1000);
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let expression = display.value;
    let lastChar = expression[expression.length - 1];
    

    if (
        lastChar === '+' ||
        lastChar === '-' ||
        lastChar === '*' ||
        lastChar === '/' ||
        lastChar==='%'
    ) {
        display.value = 'error';

setTimeout(() => {
    display.value = '';
}, 1000);
        return;
    }

    if(display.value.includes('/0')){
        display.value='error';
    }

    if(display.value.length>15){
        display.value='limit';
        return;
    }

    try {

       expression=expression.replace(/(\d+\.?\d*)%(\d+\.?\d*)/g, function(match, a,b) {
            return (a / 100 * b);
        });

       
       expression=expression.replace(/(\d+\.?\d*)%/g, function(match, a) {
             return (a / 100);
        });
        

        display.value = eval(expression);
    } catch {
        display.value = 'error';

setTimeout(() => {
    display.value = '';
}, 1000);
    }
}

