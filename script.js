$(() => {

    $.get("https://pokeapi.co/api/v2/pokemon/", (data) => {console.log(data)});

  // 1. Target elements: ID, class, HTML tag
  // console.log($("#main-title"));
  // console.log($(".card"));
  // console.log($("h2"));

  // 2. Read and inject text
  // console.log($("#main-title").text());
  // $("#main-title").text("WE LOVE JQUERY");

  // 3. Inject HTML (use trusted content only)
  // $("#description").html("Today we learn <strong>jQuery!</strong>");

  // 4. Create an element
  // const newCard = $("<div>");
  // newCard.text("I am a new card!");
  // newCard.addClass("card");

  // 5. Append the new element (enable step 4 first)
  // $("#container").append(newCard);

  // 6. Prepend an element
  // $("#container").prepend($("<p>").text("First element"));

  // 7. Change styling
  // $(".card").css("background-color", "pink");

  // 8. Remove an element
  // $("#description").remove();

  // 9. Empty a container
  // $("#container").empty();
});
