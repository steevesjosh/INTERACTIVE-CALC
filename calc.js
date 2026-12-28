let outcome = document.getElementById("input-text");
let calc=(number)=>{
    outcome.value += number;
};

function erase(){
    outcome.value = '';
}

function del(){
    outcome.value = outcome.value.slice(0,-1);
}

let ans = () => {
    try{
        outcome.value = eval(outcome.value);
    }catch (err){
        alert('ENTER A VALID INPUT!!');
    }
};