function fn_ValForm(){
    let emailValidation = /^[a-z0-9][a-z0-9_\.-]{0,}[a-z0-9]@[az0-9][a-z0-9_\.-]{0,}[a-z0-9][\.][a-z0-9]{2,4}$/;
    let sMsg = ""; 

    if(document.getElementById("name").value == ""){
        sMsg += "\n* Anda belum mengisikan nama"; 
    }
    if(document.getElementById("email").value == ""){
        sMsg += "\n* Anda belum mengisikan email"; 
    }else if(!emailValidation.test(document.getElementById("email").value)){
        sMsg += "\n* Email yang Anda Masukkan Tidak Valid"; 
    }
    if(document.getElementById("message").value == ""){
        sMsg += "\n* Anda belum mengisikan pesan"; 
    }
    
    if(sMsg != ""){
        alert("Peringatan:\n" +sMsg); 
        return false; 
    }else{
        return true; 
    }
  
}