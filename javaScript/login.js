document.getElementById('login-btn').addEventListener('click',function(){
    //get number:
    const number= document.getElementById('number-input');
     const numberValue= number.value ;
     if(numberValue.length != 11){
        alert('Enter valid number');
        return;
     }

    //  get pin: 
    const pinInput= document.getElementById('pin-input');
    const pinValue= pinInput.value;
    if(pinValue === '1234'){
        alert('login successful');
        window.location.assign('./home.html')
    }


})