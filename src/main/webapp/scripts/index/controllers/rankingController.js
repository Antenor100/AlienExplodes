function atualizaRanking() {
    for (let i = 1; i <= 10; i++) {
        let tamPosRanking = document.getElementsByClassName("liRanking1")[0].offsetWidth;
        let tamNomeRanking = document.getElementById("nomeRank"+i).offsetWidth;
        let tamPontoRanking = document.getElementById("pontoRank"+i).offsetWidth;
        
        document.getElementById("compRank"+i).style.width = (tamPosRanking-tamNomeRanking-tamPontoRanking-5).toString()+"px";
    }
}