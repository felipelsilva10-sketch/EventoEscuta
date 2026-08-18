document.addEventListener("DOMContentLoaded",(event)=>{
    console.log("DOM totalmente carregado e analisado");
}); 
const Form = document.getElementById("Meuform");
Form.addEventListener("submit",(event)=>{
    event.preventDefault();
    console.log("o evento de submit foi interceptado");
    const msg = document.getElementById("msg");
    const valorInput = document.getElementById("meuInput").value;
    if(valorInput.length === 10){
       
        msg.textContent="voce digitou 10 caracteres";
        msg.style.color="green";
    }  else {
      
        msg.textContent="voce digitou menos de 10 caracteres";
        msg.style.color="red";
    }
});