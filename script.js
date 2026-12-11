

$(()=> {


  console.log($("#main-title").length)

  console.log($(".card").length)


  const targetTitle= $("#main-title")

  targetTitle.html("<h6>CHANGING tetxt </h6>") //not safe especially if you put and input file din this way

  //goal now is to create a new butto
  //inject text
  //append into id conainer

  const newButton= $("<button>") 
  
  newButton.text("Hi i am a new born button, click me please")
  console.log(newButton)
  $("#container").append(newButton)


















  //is targeting the new button-done
  //attache a click event
  //when we click some styling is either add or removed

  //const newButton= $("<button>") 

newButton.on("mouseenter", ()=> {
  //target di .card
  //add either slying .css or add a new class . addClass method

  $(".card").css("background-color" , "red")
})

//new task target frist button
//add .on
//when click we add class

//$("#test-button").on("click", ()=> $(".card").toggleClass("highlight"))



















const pokemonArray= ["charmender", "charmeleon", "charizard", "pikachu", "chuwbecca"];

$(".card").each((index, element)=> {
  $(element).text(pokemonArray[index])//text ijection
} ) 

const filteredJqueryObject= $(".card").filter((index, element)=> $(element).text().toLowerCase().includes("cha"))

console.log(filteredJqueryObject)

console.log(Array.isArray(filteredJqueryObject))


//img
//input field 
//default jquery anumation - not necessary but cool. to show




























/* 



const divsWithCardClass= $(".card")


//we wont to target single elemts




console.log(divsWithCardClass[0])//targeting native, you cannot continue using jquery you need vanilla js
//divsWithCardClass[0].text("ERRROR????")

//TLDR IN JQUERY DONT USE [] USE .eq()

divsWithCardClass.eq(0).text("NO ERROR")
divsWithCardClass[1].textContent= "WORKING???" 

$("#description").remove()


const navbar= $("<nav>")

$("#main-title").append(navbar)

navbar.text("HI AM A NAVBAR")



/// in jquery addEvent listenr is the .on(inside is same logic)

//1creating a button
//2.append button in html
//3.add a text
//4add and .on() aka add event listenr


const newButton= $("<button>")
$("#container").append(newButton)
newButton.text("CLICK ME")
/* newButton.on("mouseenter", ()=> {
  console.log("mouse has entered the button")
}) */

/* newButton.click(()=>console.log("click"))
newButton.mouseenter(()=>console.log("mouseenter")) */






















/*   console.log("DOM")


   // 1. Target elements: ID, class, HTML tag
  $("#container").text("Hello")
  //$ mean query selector+ query slectorall 
  console.log($("#container"))
  console.log($(".card"))
  console.log($("div"))

  // 3. Read and inject text
  //text as textContet and html insertHTML js
  $("#main-title").text("<p><h6>I am a baby footer</h6></p>")

  $("#container").html("<p><h6>I am a baby footer</h6></p>")




  ///dollar sign also to creat a new html tag

  const newCard= $("div:last");
  newCard.text("HI I MA NEW BORN DIV")
  $("#container").append(newCard)
  newCard.addClass("card2")


  $(".card:even").css({background_color : "red", padding: "40px"}) */ 
});














  // ==========================================
  // DAY 1 - JQUERY FUNDAMENTALS
  // ==========================================

  // 0. Preview: fetching data from an API
  // $.get("https://pokeapi.co/api/v2/pokemon/", (data) => {
  //   console.log(data);
  // });

 
 

  // 2. Explore the jQuery object
  

  
  

  // 4. Inject HTML (trusted content only)
  

  // 5. Create an element
  // const newCard = $("<div>");
  // newCard.text("I am a new card!");
  // newCard.addClass("card");

  // 6. Append the new element (enable step 5 first)
  // $("#container").append(newCard);



  // 8. Change styling
  // $(".card").css("background-color", "pink");

  // 9. Apply multiple CSS properties
  // $(".card").css({
  //   backgroundColor: "pink",
  //   color: "black",
  //   borderRadius: "10px"
  // });

  // 10. Remove an element
  // $("#description").remove();

  
















  
  // ==========================================
  // DAY 2 - METHODS AND INTERACTIVITY
  // ==========================================

  // 12. each() - iterate through elements
  // $(".card").each((index, element) => {
  //   console.log(index);
  //   console.log(element);
  //   $(element).text("Card number " + index);
  // });

  // 13. first(), last(), eq()
  // $(".card").first().css("background-color", "pink");
  // $(".card").last().css("background-color", "orange");
  // $(".card").eq(1).css("background-color", "green");

  // 14. find() - target descendants
  // $(".card").find("h2").css("color", "red");

  // 15. filter() - filter a collection
  // $(".card").filter((index, element) => {
  //   return $(element).text().includes("Card");
  // }).css("background-color", "yellow");

  // 16. addClass(), removeClass(), toggleClass()
  // $(".card").addClass("active");
  // $(".card").removeClass("active");
  // $(".card").toggleClass("active");

  // 17. hasClass()
  // console.log($(".card").first().hasClass("active"));

  // 18. attr() - read and modify attributes
  // console.log($("#main-title").attr("id"));
  // $("#main-title").attr("title", "Hello jQuery");

  // 19. on() - event listeners
  // $(".card").on("click", (event) => {
  //   console.log(event.currentTarget);
  //   $(event.currentTarget).css("background-color", "pink");
  // });

  // 20. hide(), show(), toggle()
  // $(".card").hide();
  // $(".card").show();
  // $(".card").toggle();

  // 21. Basic animations
  // $(".card").fadeOut(1000);
  // $(".card").fadeIn(1000);
  // $(".card").slideToggle(1000);

  // 22. Create an input field
  // const input = $("<input>");
  // input.attr("placeholder", "Search Pokemon...");
  // $("#container").append(input);

  // 23. val() - read input values (enable step 22)
  // input.on("input", (event) => {
  //   console.log($(event.target).val());
  // });

  // 24. Method chaining
  // $("<div>")
  //   .text("Method chaining!")
  //   .addClass("card")
  //   .css("background-color", "pink")
  //   .appendTo("#container");

  // 25. Event delegation - dynamically created elements
  // $("#container").on("click", ".pokemon-card", (event) => {
  //   $(event.currentTarget).toggleClass("active");
  // });


  // ==========================================
  // DAY 2 - API INTEGRATION
  // ==========================================

  // 26. Fetch Pokemon
  // $.get("https://pokeapi.co/api/v2/pokemon/?limit=20", (data) => {
  //   console.log(data.results);
  // });

  // 27. Fetch and render Pokemon
  // $.get("https://pokeapi.co/api/v2/pokemon/?limit=20", (data) => {
  //
  //   data.results.forEach(pokemon => {
  //     const card = $("<div>");
  //     card.text(pokemon.name);
  //     card.addClass("pokemon-card");
  //     $("#container").append(card);
  //   });
  //
  // });

  // 28. Fetch individual Pokemon details
  // $.get("https://pokeapi.co/api/v2/pokemon/pikachu", (data) => {
  //   console.log(data.name);
  //   console.log(data.height);
  //   console.log(data.weight);
  //   console.log(data.sprites.front_default);
  // });

  // 29. Handle API errors
  // $.get("https://pokeapi.co/api/v2/pokemon/pikachu")
  //   .done(data => console.log(data))
  //   .fail(() => console.log("Something went wrong!"));

