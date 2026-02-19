class ControleTempoViewExplosao{

    constructor(){}

    static removeExplosao(divsExplosao){
           
        setTimeout(function () {

            divsExplosao.map((divBomba) =>{
                divBomba.remove();
            });

        }, 350);
    }
}