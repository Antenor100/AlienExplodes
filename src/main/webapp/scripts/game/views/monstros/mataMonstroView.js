function alteraSpriteMonstroMorto(divMonstro){
    divMonstro.style.backgroundColor = "white";
    setTimeout(() => {
        divMonstro.remove();
    }, 200);  
}