// get input filled :
function getInputValue(id){
    const input= document.getElementById(id);
    const inputValue= input.value ;
    console.log(inputValue);
    return inputValue;
}


// get  current balance: 

function balance(id){
    const balance= document.getElementById('balance');
    const mainBalance= balance.innerText;
    console.log(mainBalance);
    return mainBalance;
}

// set balance : 
function setBalance(value){
    const Balance= document.getElementById('balance');
          Balance.innerText=value;
}

// onclick show only:

function showOnly(id){
    // get element :
    const addMoney = document.getElementById('add-money');
    const cashOut= document.getElementById('cash-out');
    const transferMoney= document.getElementById('transfer-money');
    const getBonus= document.getElementById('bonus-coupon');
    const payBill = document.getElementById('bill-peyment');
    const history= document.getElementById('History');
    
    // add class list :
    addMoney.classList.add('hidden');
    cashOut.classList.add('hidden');
    transferMoney.classList.add('hidden');
    getBonus.classList.add('hidden');
    payBill.classList.add('hidden');
    history.classList.add('hidden');


    // get section and remove class list:
    const select = document.getElementById(id);
    select.classList.remove('hidden');}

