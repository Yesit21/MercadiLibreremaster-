function buscar(){
    let texto=document.getElementById("campoBusqueda").value;
    if(texto===""){
        alert("Ingrese un producto para buscar");
        return;
    }
    console.log("Buscando:",texto);
    let productos=document.querySelectorAll(".producto-card");
    productos.forEach(function(producto){
        let nombre=producto.querySelector(".producto-nombre").textContent.toLowerCase();
        if(nombre.includes(texto.toLowerCase())){
            producto.style.display="block";
        }else{
            producto.style.display="none";
        }
    });
}


let slideActual=0;
function moverSlide(direccion){
    let slides=document.querySelectorAll(".slide");
    slideActual+=direccion;
    if(slideActual<0){
        slideActual=slides.length-1;
    }
    if(slideActual>=slides.length){
        slideActual=0;
    }
    slides.forEach((slide,index)=>{
        slide.style.display=index===slideActual?"block":"none";
    });
}
