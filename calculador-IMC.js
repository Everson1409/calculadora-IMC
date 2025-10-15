function calculadordoimc(){
    //Entrada de dados 

    let valorPeso = parseFloat(document.getElementById("peso").value);
    let valorAltura = parseFloat(document.getElementById("altura").value);
    let resultado =  document.getElementById("Resultado");

    //Processamento

    let valorImc = valorPeso / (valorAltura * valorAltura);

    let classificacao = '';
    
  if(valorImc < 18.5){
    classificacao = "Abaixo do peso";  
  }

  else if(valorImc >=18.5 && valorImc <= 25){
    classificacao = "Peso normal";
  }

  else if (valorImc > 25) {
    classificacao = "Sobrepeso";}


    //Saida 
 resultado.textContent = `Seu IMC é ${valorImc.toFixed(2)} (${classificacao})`;

}
  