

const texto = "Sou a Nicole, mais conhecida como nii.bit :) Desenvolvedora Web brasileira, apaixonada por criar experiências digitais.Trabalho com front-end e back-end, criando sites e aplicações web modernas. Atualmente estou explorando um lado mais artístico e interativo do desenvolvimento web.";

let i = 0;
function escrever(){
  if(i < texto.length){
    document.getElementById("type").innerHTML += texto.charAt(i);
    i++;
    setTimeout(escrever, 50);
  }
}

escrever();