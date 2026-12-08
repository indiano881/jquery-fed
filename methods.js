const testButton=document.querySelector("#test-button")


// onclick — only the last handler survives
testButton.onclick = () => console.log("First");
testButton.onclick = () => console.log("Second");

// addEventListener — both handlers execute
testButton.addEventListener("click", () => console.log("First"));
testButton.addEventListener("click", () => console.log("Second"));



$(()=>{

    const pokemonArray= ["Pikachu", "Charmender", "Charizard", "Charmaleon", "chubwecka"]

    console.log("JQUERY")

    $(".card").each((index, element)=> {
      $(element).text(pokemonArray[index])
        
    })

  $(".card").eq(-1).text("Whazzup")

  console.log($(".card").filter((index, element) =>  $(element).text().toLowerCase().includes("ch")));

 $(".card")


 $(".card").eq(0).on("click", ()=>  $(".card").eq(0).toggleClass("highlight"))

 
 $(".card").slideToggle(500);

 $.get("https://pokeapi.co/api/v2/pokemon/", data => {
   console.log(data.results);
});
})