document.getElementById('Transfer-btn').addEventListener('click', function(){
    // 1. get the account number:
        const userAcconuntNumber= getInputValue('transfer-account-number-input');
    // 2. verify account number:
       if(userAcconuntNumber.length != 11){
        alert(`Invalid Account Number`);
        return;
       }
    
    // 3. get amount number:
      const AmountNumber= getInputValue('transfer-amount-input');

    // 4. amount verify :
       if(AmountNumber <=0){
        alert(`Invalid Amount Number`);
        return;
       }

    // 5.get current balance:
       const currentBalance = balance('balance');


    // 6.calculate new balance: 

      const newBalance = Number(currentBalance)  -   Number(AmountNumber);
      console.log(newBalance);

      // 6.1   new balance verify: 
      if(newBalance < 0){
        alert(`Invalid Amount`);
        return;
      }


    // 7.pin number :

      const pin = getInputValue('transfer-money-pin-input');

    // 8.pin verify : 
    if(Number(pin) === 1234){
        alert(`Money Transfer is successful`);
        
        // 9.set balance:
        setBalance(newBalance);


        
            // 1. get  transition history container .
            const history= document.getElementById('transition-card');

            // 2. create a div .
            const createNewContainer= document.createElement('div');

            createNewContainer.innerHTML=`
            <div class="transition-card bg-base-100 p-5 rounded-lg shadow "> 
               <p>Money Transfer is successful! </p>
               <p>User Account Number: ${userAcconuntNumber}</p>
               <p>Amount: ${AmountNumber}</p>
               <p>Date: ${new Date()}</p>
               <p>New Balance: ${newBalance}</p>

              </div>`
               history.appendChild(createNewContainer);  
              


    }else{
        alert(`Invalid PassWord `);
        return;
    }

})