const button = document.querySelector(".interrupteur")
button .addEventListener("click", () =>  {
    console.log ("ok pour click")
    
    const elementAChanger = document.querySelector (".platine")

    elementAChanger.style.background = "red"
} )

const mainTitle = document.querySelector (".main-title")

mainTitle.style.color = "red"



const scene = document.querySelector ("#scene")
console.log(scene)



const interrupteur =  document.querySelector(".interrupteur")
console.log (interrupteur)

let texte = document.querySelector("#libelle-scene")
console.log(texte)

interrupteur.addEventListener ("click", () =>  {
    console.log ("j'ai ete clicke")

    scene.classList.add("allumee")
})