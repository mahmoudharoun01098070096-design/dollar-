


function convert(){
    var input = document.getElementById("ui").value;
    
    var output = input*50;
    
    if(input<=0 ){
     document.getElementById("op").innerHTML="مدخل سالب روح يا ابني شغل رغفين التموين واتعشي بيهم";
    }
    else if(output==""){
        document.getElementById("op").innerHTML="دخل رقم يا ابنييييييي";
    }
    else{
        document.getElementById("op").innerHTML=output;
    }

}