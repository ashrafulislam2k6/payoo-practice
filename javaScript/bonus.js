document.getElementById('bonus-btn').addEventListener('click', function(){
    // 1. get coupon input:
    const couponCode = getInputValue('bonus-coupon-input');

    // 2. get current balance: 
     const currentBalance  =  balance('balance');

    // 3. verify coupon code:
    if(couponCode === 'bd2'){
        alert(`Success! A bonus of 500 TK has been credited to your account `);
         const bonus= Number(currentBalance) + 500;
         setBalance(bonus);

         //1. get history container: 
         const history= document.getElementById('transition-card');
         //2. create new element:
         const newElement= document.createElement('div');
         newElement.innerHTML= `
         <div class='bg-base-100 p-5 rounded-lg shadow'>
              <p> Congratulations! you've successfully claimed a  ৳500 bonus! 🥳 </p> 
         <div>`

         //3. append element:
              history.appendChild(newElement);

    }else if(couponCode === 'payoo'){
        alert(`Awesome! You’ve unlocked a grand bonus of 5,000 TK. Enjoy your reward!`)
         
        const bonus= Number(currentBalance) + 5000;
        setBalance(bonus);
        

         //1. get history container: 
         const history= document.getElementById('transition-card');
         //2. create new element:
         const newElement= document.createElement('div');
         newElement.innerHTML= `
         <div class='bg-base-100 p-5 rounded-lg shadow'>
              <p> Congratulations! you've successfully claimed a  ৳5000 bonus! 🥳 </p> 
         <div>`

         //3. append element:
              history.appendChild(newElement);

    }else{
        alert(`invalid coupon code`);
        return;
    }


})