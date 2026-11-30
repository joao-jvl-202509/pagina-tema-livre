const formulario = document.querySelector(".quiz form");

if(formulario){

    formulario.addEventListener("submit", function(event){

        event.preventDefault();

        try{
            const gabarito = {
                p1: "Huang Lee",
                p2: "Grove Street Families",
                p3: "Johnny Klebitz",
                p4: "Victor Vance",
                p5: "Liberty City",
                p6: "Blaine County"
            };

            let acertos = 0;

            for(let pergunta in gabarito){
                const resposta = formulario.elements[pergunta].value;
                if(resposta === gabarito[pergunta]){
                    acertos++;
                }
            }

            const pontuacao = (acertos / 6) * 100;

            let mensagem;

            if(acertos<=2){
                mensagem="Você ainda precisa explorar mais o universo GTA!";
            }else if(acertos<=4){
                mensagem="Muito bem! Você conhece bastante a franquia GTA!";
            }else{
                mensagem="Incrível! Você é um verdadeiro especialista em GTA!";
            }
            alert(
                "Quiz finalizado!\n\n" +
                "Acertos: " + acertos + " de 6\n" +
                "Pontuação: " + pontuacao.toFixed(0) + "%\n\n" +
                mensagem
            );
            formulario.reset();
        }catch(erro){
            console.error("Erro ao processar o formulário:", erro);
            alert("Ocorreu um erro ao processar suas respostas. Tente novamente.");
        }
    });
}else{
    console.log("Formulário não encontrado!");
}