$(() => {

  // ==========================================
  // DAY 1 - JQUERY FUNDAMENTALS
  // ==========================================

  // 0. Preview: fetching data from an API
  // $.get("https://pokeapi.co/api/v2/pokemon/", (data) => {
  //   console.log(data);
  // });

  // 1. Target elements: ID, class, HTML tag
  // console.log($("#main-title"));
  // console.log($(".card"));
  // console.log($("h2"));

  // 2. Explore the jQuery object
  // console.log(typeof $("#main-title"));
  // console.log($(".card").length);
  // console.log($(".card")[0]);
  // console.log(Array.isArray($(".card")));

  // 3. Read and inject text
  // console.log($("#main-title").text());
  // $("#main-title").text("WE LOVE JQUERY");

  // 4. Inject HTML (trusted content only)
  // $("#description").html("Today we learn <strong>jQuery!</strong>");

  // 5. Create an element
  // const newCard = $("<div>");
  // newCard.text("I am a new card!");
  // newCard.addClass("card");

  // 6. Append the new element (enable step 5 first)
  // $("#container").append(newCard);

  // 7. Prepend an element
  // $("#container").prepend($("<p>").text("First element"));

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

  // 11. Empty a container
  // $("#container").empty();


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

});