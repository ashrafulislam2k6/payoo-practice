document.getElementById('addMoney-btn').addEventListener('click',function(){
    // get addMoney select a bank: 
    const selectBank=getInputValue('select-bank');
    // select bank verifying: 
    if(selectBank === 'Select A Bank'){
        alert('pleas select Your Bank');
        return;
    }

    // get account number: 
    const accountNumber= getInputValue('account-number-input');
    // account number is verifying : 
      if(Number(accountNumber.length) !== 11) {
        alert('invalid account number');
        return;
      }

    //   get add amount number : 
     const addAmount= getInputValue('add-amount-input');
     if(addAmount<=0){
      alert('invalid add amount');
      return;
     }

     // get current balance: 
     const currentBalance=balance('balance');

    //  calculate currentBalance to addAmount: 
    const calculate = Number(currentBalance) + Number(addAmount);
    console.log(calculate);

    //   get pin section : 
    const password= getInputValue('add-pin-input');
    
    // password verifying: 
       if( Number(password) === 1234){
         alert(`Add Money is successful from ${selectBank},
            in amount $${addAmount} Taka`);
          
    // set balance: 
          setBalance(calculate);

          // 1. get transition container:
           const history= document.getElementById('transition-card');

            // 2. create a div .
            const createNewContainer= document.createElement('div');

            createNewContainer.innerHTML=`
            <div class="transition-card bg-base-100 p-5 rounded-lg shadow"> 

               <p>Add Money successful! </p>
               <p>Select Bank: ${selectBank} </p>
               <p>Account Number: ${accountNumber}</p>
               <p>Amount: ${addAmount}</p>
               <p>Date: ${new Date()}</p>
               <p>New Balance: ${calculate}</p>

            </div>` 
            // append history 
               history.appendChild(createNewContainer);  

       }else{
        alert(`invalid pin`);
        return;
       }
   
   
      
    

})