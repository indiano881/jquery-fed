$(() => {

  // ==========================================
  // DAY 1 - JQUERY FUNDAMENTALS
  // ==========================================


  // EXERCISE 1 - Targeting elements
  // Target the element with ID "main-title".
  // Target all elements with class "card".
  // Target all h2 elements.
  // Console.log the results.


  // EXERCISE 2 - Explore the jQuery object
  // Target all elements with class "card".
  // Console.log how many elements you found.
  // Console.log the datatype of the result.
  // BONUS: Access the first native DOM element.


  // EXERCISE 3 - Read and inject text
  // Read the text of the main title and console.log it.
  // Change the main title to "My Pokemon Adventure".


  // EXERCISE 4 - Inject HTML
  // Target the element with ID "description".
  // Inject a sentence containing a bold word.
  // BONUS: Explain the difference between text() and html().


  // EXERCISE 5 - Create an element
  // Create a new div using jQuery.
  // Add the text "Pikachu" to the div.
  // Add the class "card".
  // Append the element to #container.


  // EXERCISE 6 - Create multiple elements
  // Use the following array:

  const pokemons = [
    "Pikachu",
    "Charmander",
    "Bulbasaur"
  ];


  //SKIP FOREACH USE .EQ and just 3 pokemons
  // Loop through the array.
  const pikachuDiv= $("<div>")
  pikachuDiv.text(pokemons[0])
  $("#container").append(pikachuDiv)
    const charmDiv= $("<div>")
  charmDiv.text(pokemons[1])
  $("#container").append(charmDiv)
    const bulbasaurDiv= $("<div>")
  bulbasaurDiv.text(pokemons[2])
  $("#container").append(bulbasaurDiv)
  // Create a div for each Pokemon.
  // Add the Pokemon name as text.
  // Add the class "card". .addClass("clasnname")
  // Append each card to #container.
  // BONUS: Try to use method chaining.


  // EXERCISE 7 - Prepend
  // Create an h2 element with the text "Pokemon Collection".
  // Insert it at the beginning of #container.
  // Explore the difference between append() and prepend().


  // EXERCISE 8 - Styling
  // Give all cards a light blue background.
  // Change the text color to dark blue.
  // Add padding and rounded corners.
  // BONUS: Apply all CSS properties using a single css() call.


  // EXERCISE 9 - Remove elements
  // Remove the last card from the page.
  // BONUS: Remove the first card without using its ID.


  // EXERCISE 10 - Empty a container
  // Remove all content inside #container.
  // Make sure the container itself still exists.
  // BONUS: Explain the difference between empty() and remove().



  // ==========================================
  // DAY 2 - METHODS AND INTERACTIVITY
  // ==========================================


  // EXERCISE 11 - each()
  // Target all elements with class "card".
  // Use the jQuery each() method.
  // Console.log the index and text of each card.
  // BONUS: Add the index number to the text of each card.


  // EXERCISE 12 - first(), last(), eq()
  // Give the first card a red background.
  // Give the last card a green background.
  // Give the second card a yellow background.
  // BONUS: Do it without using each().


  // EXERCISE 13 - filter()
  // Render the Pokemon array from exercise 6.
  // Select all Pokemon cards.
  // Use filter() to find Pokemon whose names start with "P".
  // Give the matching cards a pink background.
  // BONUS: Filter Pokemon whose names contain more than 6 letters.


  // EXERCISE 14 - Events and visibility
  // Dynamically create a button called "Toggle Cards".
  // Append it to the page outside #container.
  // Add a click event using on().
  // When clicked, hide or show all cards.
  // BONUS: Use fadeToggle() instead of toggle().


  // EXERCISE 15 - Input fields
  // Dynamically create an input field.
  // Add the placeholder "Enter a Pokemon name".
  // Append it to the page.
  // Listen to the input event.
  // Console.log the current input value.
  // BONUS: Create a paragraph that displays the input
  // value in real time.



  // ==========================================
  // DAY 2 - POKEMON API
  // ==========================================


  // EXERCISE 16 - Fetch data from an API
  // Use $.get() to fetch data from the following endpoint:

  const pokemonAPI = "https://pokeapi.co/api/v2/pokemon/?limit=20";

  // Console.log the entire response.
  // Identify where the array of Pokemon is located.
  // Console.log only the array.
  // BONUS: Console.log only the Pokemon names.


  // EXERCISE 17 - Render API data
  // Fetch 20 Pokemon from the API.
  // Loop through the returned Pokemon array.
  // Create a card for each Pokemon.
  // Display the Pokemon name inside each card.
  // Append the cards to #container.
  // BONUS: Capitalize the first letter of each Pokemon name.


  // EXERCISE 18 - Fetch individual Pokemon details
  // Use the following endpoint:

  const pikachuAPI = "https://pokeapi.co/api/v2/pokemon/pikachu";

  // Fetch Pikachu's information.
  // Create a card displaying:
  // - Name
  // - Height
  // - Weight
  // - Image
  //
  // HINT: Explore the sprites property in the API response.
  // HINT: Use attr() to set the src of an image.
  //
  // BONUS: Display Pikachu's types and abilities.
  // BONUS: Display Pikachu's base stats.


  // EXERCISE 19 - Pokemon search
  // Fetch and render 20 Pokemon from the API.
  // Create a search input above the Pokemon cards.
  // Listen to the input event.
  // Read the input value using val().
  // Show only cards whose names match the search.
  // Hide all other cards.
  //
  // BONUS: Make the search case-insensitive.
  // BONUS: Display the number of matching Pokemon.
  // BONUS: Display "No Pokemon found" if there are no matches.



  // ==========================================
  // FINAL CHALLENGE - POKEMON EXPLORER
  // ==========================================


  // EXERCISE 20 - Build a Pokemon Explorer
  //
  // Build a small interactive application using jQuery.
  //
  // REQUIREMENTS:
  //
  // 1. Fetch 20 Pokemon from the API.
  // 2. Create and render a card for each Pokemon.
  // 3. Fetch additional details using each Pokemon's URL.
  // 4. Display the Pokemon name, image and type.
  // 5. Add a search input.
  // 6. Filter Pokemon based on the search input.
  // 7. Add a click event to each Pokemon card.
  // 8. Display additional information when a card is clicked.
  // 9. Style the application using jQuery and/or CSS.
  // 10. Organize your code into reusable functions.
  //
  // BONUS 1:
  // Change the background color depending on the Pokemon type.
  // Fire     = red
  // Water    = blue
  // Grass    = green
  // Electric = yellow
  //
  // BONUS 2:
  // Create a button to sort Pokemon alphabetically.
  //
  // BONUS 3:
  // Create a dropdown to filter Pokemon by type.
  //
  // BONUS 4:
  // Allow users to add Pokemon to a favorites collection.
  //
  // BONUS 5:
  // Save favorite Pokemon using localStorage.
  //
  // BONUS 6:
  // Add a loading message while fetching data.
  // Handle API errors using .fail().
  //
  // BONUS 7:
  // Create a "Load More" button.
  // Explore the limit and offset parameters of the API.


});