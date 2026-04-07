document.getElementById('pement-btn').addEventListener('click', function(){
    // 1.get select to pay: 

        const selectPay= getInputValue('select-bill');
    // 2. verify select to pay:
         if(selectPay === 'Select Back'){
            alert(`select your biller option`);
            return;
         }

    // 3. get biller account number:
         const billerAccont = getInputValue('biller-account-number-input');
    // 4. verify biller account number:
         if(billerAccont.length !== 11){
            alert(`invalid account number`);
            return;
         }

    // 5. get payment amount :
         const paymentAmount = getInputValue('pay-amount');
    // 6. payment amount verifying:
        if(paymentAmount <= 0 ){
            alert(`invalid amount number`);
            return;
        }

    // 7. current balance:
        const currentBalance = balance('balance');
      
    // 8. calculate new balance:
    const newBalance= Number(currentBalance) - Number(paymentAmount);
    console.log(newBalance);

    // 8.1 verify new balance: 
    if( newBalance < 0){
        alert(`invalid amount`);
        return;
    }
    // 9. pin number:
        const pin= getInputValue('pay-pin-input');

    // 10. verify pin: and set new amount :
    if(Number(pin) ===  1234){
        alert(`bill payment is successful `);
        setBalance(newBalance);


        
          // 1. get transition container:
           const history= document.getElementById('transition-card');

            // 2. create a div .
            const createNewContainer= document.createElement('div');

            createNewContainer.innerHTML=`
            <div class="transition-card bg-base-100 p-5 rounded-lg shadow"> 

               <p>Bill Payment successful! </p>
               <p>Select back: ${selectPay} </p>
               <p>Account Number: ${billerAccont}</p>
               <p>Amount: ${paymentAmount}</p>
               <p>Date: ${new Date()}</p>
               <p>New Balance: ${newBalance}</p>

            </div>` 
            // append history 
               history.appendChild(createNewContainer);  


    }else{
        alert(`invalid password`);
        return;
    }
})