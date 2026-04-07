document.getElementById('cash-out-btn').addEventListener('click', function(){
    // get agent number in cash out : 
    const cashOutAgentNumber= getInputValue('account-number-input');
    // number verifying :
    if(cashOutAgentNumber.length !== 11){
        alert(`Agent Number is invalid`);
        return;    }

    // get amount :
    const cashOutAmount= getInputValue('cashout-amount-input');
    // amount verifying:
    if(cashOutAmount <=0){
        alert(`invalid amount`);
        return;
    }
   

    // get current balance: 
    const currentBalance= balance('balance');
    
    // calculate current balance with cash out amount:
    const calculateNewBalance= Number(currentBalance) - Number(cashOutAmount);
    console.log(calculateNewBalance);
    console.log(calculateNewBalance);
    // verifying calculate amount:
    if(calculateNewBalance < 0 ){
        alert(`cash out amount invalid`);   
        return;
    }
   

    // get pin : 
    const pin= getInputValue('cash-out-pin-input');
    // pin verifying: 
    if( Number(pin) === 1234){
        alert(`cashOut successful form AgentNumber- ${cashOutAgentNumber},
            cashOutAmount is $${cashOutAmount}`);
            // set new amount:
            setBalance(calculateNewBalance);


            // 1. get  transition history container .
            const history= document.getElementById('transition-card');

            // 2. create a div .
            const createNewContainer= document.createElement('div');

            createNewContainer.innerHTML=`
            <div class="transition-card bg-base-100 p-5 rounded-lg shadow "> 
               <p>Cash Out successful! </p>
               <p>Account Number: ${cashOutAgentNumber}</p>
               <p>Amount: ${cashOutAmount}</p>
               <p>Date: ${new Date()}</p>
               <p>New Balance: ${calculateNewBalance}</p>

              </div>`
               history.appendChild(createNewContainer);  
              

    }else{
        alert(`invalid password`);
        return;
    }

    
})