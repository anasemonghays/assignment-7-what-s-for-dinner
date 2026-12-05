var recipes = [];

function addRecipe(recipe) {
    recipes.push(recipe);
}

var recipe1 = {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "./images/recipe1.avif",
    rating: 4.8,
    reviews: 512,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    category: "Dinner",

    ingredients: [
        "500g ground beef",
        "4 burger buns",
        "4 slices cheddar cheese",
        "Lettuce leaves",
        "Tomato slices",
        "Red onion, sliced",
        "Pickles"
    ],
    instructions: [
        "Prepare the ground beef and season it.",
        "Shape the beef into burger patties.",
        "Cook the patties until fully done.",
        "Add cheddar cheese on top.",
        "Serve in burger buns with lettuce, tomato, onion, and pickles."
    ],

    nutrition: {
        calories: "550 kcal",
        protein: "35g",
        carbs: "40g",
        fat: "28g"
    },

    tips: [
        "Use fresh ground beef for the best flavor.",
        "Avoid overcooking the burger patties.",
        "Toast the burger buns before serving."
    ]

};
addRecipe(recipe1);

var recipe2 = {
    name: "French Onion Soup",
    description: "A rich and comforting French onion soup with caramelized onions and melted cheese.",
    image: "./images/recipe3.avif",
    rating: 4.8,
    reviews: 320,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    difficulty: "Medium",
    category: "Dinner",

    ingredients: [
        "4 large yellow onions, thinly sliced",
        "3 tablespoons butter",
        "2 tablespoons olive oil",
        "4 cups beef broth",
        "1/2 cup dry white wine",
        "2 cloves garlic, minced",
        "1 teaspoon fresh thyme",
        "Salt and black pepper",
        "4 slices French bread",
        "1 cup grated Gruyere cheese"
    ],

    instructions: [
        "Slice the onions into thin strips.",
        "Heat butter and olive oil in a large pot.",
        "Cook the onions slowly until caramelized and golden brown.",
        "Add garlic and thyme and stir.",
        "Pour in the beef broth and white wine.",
        "Simmer for about 30 minutes.",
        "Pour the soup into oven-safe bowls.",
        "Top with toasted bread and grated cheese.",
        "Broil until the cheese melts and turns golden."
    ],

    nutrition: {
        calories: "320 kcal",
        protein: "15g",
        carbs: "30g",
        fat: "16g"
    },

    tips: [
        "Cook the onions slowly to get the best caramelized flavor.",
        "Use fresh thyme for better aroma.",
        "Use Gruyere cheese for an authentic French onion soup."
    ]
};

addRecipe(recipe2);



var recipe3 = {
    name: "Teriyaki Chicken Bowl",
    description: "Tender chicken glazed with sweet and savory teriyaki sauce, served with rice and fresh vegetables.",
    image: "./images/recipe11.avif",
    rating: 4.9,
    reviews: 285,
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    difficulty: "Easy",
    category: "Dinner",

    ingredients: [
        "500g boneless chicken breast",
        "2 cups cooked rice",
        "1/4 cup soy sauce",
        "2 tablespoons honey",
        "1 tablespoon brown sugar",
        "2 cloves garlic, minced",
        "1 teaspoon fresh ginger, grated",
        "1 tablespoon sesame oil",
        "1 cup broccoli florets",
        "1 carrot, sliced",
        "1 tablespoon sesame seeds",
        "2 green onions, chopped"
    ],

    instructions: [
        "Cut the chicken breast into bite-sized pieces.",
        "Mix soy sauce, honey, brown sugar, garlic, and ginger in a bowl.",
        "Heat sesame oil in a pan over medium heat.",
        "Add the chicken and cook until golden and fully cooked.",
        "Pour the teriyaki sauce over the chicken.",
        "Simmer until the sauce thickens and coats the chicken.",
        "Steam the broccoli and carrots until tender.",
        "Serve the chicken over cooked rice with vegetables.",
        "Garnish with sesame seeds and green onions."
    ],

    nutrition: {
        calories: "450 kcal",
        protein: "38g",
        carbs: "48g",
        fat: "12g"
    },

    tips: [
        "Cut the chicken into equal-sized pieces for even cooking.",
        "Use fresh ginger for a stronger flavor.",
        "Do not overcook the chicken to keep it juicy."
    ]
};

addRecipe(recipe3);

var recipe4 = {
    name: "Caprese Sandwich",
    description: "A fresh Italian sandwich with creamy mozzarella, juicy tomatoes, fresh basil, and balsamic glaze.",
    image: "./images/recipe10.avif",
    rating: 4.7,
    reviews: 198,
    prepTime: 15,
    cookTime: 5,
    servings: 2,
    difficulty: "Easy",
    category: "Dinner",

    ingredients: [
        "1 ciabatta bread",
        "200g fresh mozzarella cheese",
        "2 large ripe tomatoes",
        "Fresh basil leaves",
        "2 tablespoons olive oil",
        "1 tablespoon balsamic glaze",
        "Salt and black pepper"
    ],

    instructions: [
        "Slice the ciabatta bread in half.",
        "Slice the mozzarella cheese and tomatoes.",
        "Drizzle olive oil over the bread.",
        "Layer mozzarella, tomato slices, and fresh basil leaves.",
        "Season with salt and black pepper.",
        "Drizzle balsamic glaze over the filling.",
        "Close the sandwich and lightly toast it.",
        "Cut in half and serve fresh."
    ],

    nutrition: {
        calories: "420 kcal",
        protein: "22g",
        carbs: "45g",
        fat: "18g"
    },

    tips: [
        "Use fresh mozzarella for the best texture.",
        "Choose ripe tomatoes for better flavor.",
        "Add balsamic glaze just before serving."
    ]
};

addRecipe(recipe4);


var recipe5 = {
    name: "Vegetable Curry",
    description: "A flavorful vegetable curry cooked in a creamy coconut milk sauce with aromatic spices.",
    image: "./images/recipe6.avif",
    rating: 4.8,
    reviews: 245,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    difficulty: "Easy",
    category: "Dinner",

    ingredients: [
        "2 tablespoons olive oil",
        "1 onion, chopped",
        "2 cloves garlic, minced",
        "1 tablespoon curry powder",
        "2 potatoes, diced",
        "1 carrot, sliced",
        "1 red bell pepper, chopped",
        "1 cup broccoli florets",
        "1 cup coconut milk",
        "1/2 cup vegetable broth",
        "1 cup green peas",
        "Salt and black pepper",
        "Fresh cilantro"
    ],

    instructions: [
        "Heat olive oil in a large pan.",
        "Add chopped onion and cook until soft.",
        "Add garlic and curry powder and stir.",
        "Add potatoes, carrots, and bell pepper.",
        "Pour in coconut milk and vegetable broth.",
        "Simmer until the vegetables become tender.",
        "Add broccoli and green peas.",
        "Cook for another 5 minutes.",
        "Season with salt and black pepper.",
        "Garnish with fresh cilantro and serve."
    ],

    nutrition: {
        calories: "350 kcal",
        protein: "9g",
        carbs: "42g",
        fat: "17g"
    },

    tips: [
        "Cut vegetables into similar sizes for even cooking.",
        "Adjust the curry powder according to your taste.",
        "Serve with steamed rice for a complete meal."
    ]
};

addRecipe(recipe5);

var recipe6 = {
    name: "Margherita Pizza",
    description: "A classic Italian pizza topped with fresh tomato sauce, mozzarella cheese, and basil leaves.",
    image: "./images/recipe7.avif",
    rating: 4.9,
    reviews: 420,
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    difficulty: "Easy",
    category: "Dinner",

    ingredients: [
        "1 pizza dough",
        "1/2 cup tomato sauce",
        "200g fresh mozzarella cheese",
        "Fresh basil leaves",
        "1 tablespoon olive oil",
        "1 teaspoon dried oregano",
        "Salt and black pepper"
    ],

    instructions: [
        "Preheat the oven to 220°C.",
        "Roll out the pizza dough into a round shape.",
        "Spread the tomato sauce evenly over the dough.",
        "Add sliced mozzarella cheese.",
        "Drizzle with olive oil.",
        "Sprinkle with oregano, salt, and black pepper.",
        "Bake for 12 to 15 minutes until the crust is golden.",
        "Add fresh basil leaves before serving."
    ],

    nutrition: {
        calories: "285 kcal",
        protein: "13g",
        carbs: "36g",
        fat: "10g"
    },

    tips: [
        "Use fresh mozzarella for an authentic flavor.",
        "Avoid adding too much tomato sauce.",
        "Add fresh basil after baking to keep its flavor."
    ]
};

addRecipe(recipe6);

var recipe7 = {
    name: "Creamy Spaghetti Carbonara",
    description: "A creamy Italian pasta dish made with spaghetti, crispy bacon, parmesan cheese, and a rich sauce.",
    image: "./images/recipe4.avif",
    rating: 4.9,
    reviews: 380,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Medium",
    category: "Dinner",

    ingredients: [
        "400g spaghetti",
        "200g bacon, chopped",
        "2 eggs",
        "1/2 cup heavy cream",
        "1 cup grated Parmesan cheese",
        "2 cloves garlic, minced",
        "1 tablespoon olive oil",
        "Salt and black pepper",
        "Fresh parsley"
    ],

    instructions: [
        "Bring a large pot of salted water to a boil.",
        "Cook the spaghetti according to the package instructions.",
        "Heat olive oil in a pan and cook the bacon until crispy.",
        "Add minced garlic and cook for one minute.",
        "Whisk eggs, heavy cream, and Parmesan cheese in a bowl.",
        "Drain the spaghetti and reserve a little pasta water.",
        "Add the spaghetti to the pan with the bacon.",
        "Remove the pan from the heat and pour in the creamy mixture.",
        "Toss everything until the sauce becomes smooth and creamy.",
        "Add a little pasta water if needed.",
        "Season with black pepper and garnish with parsley."
    ],

    nutrition: {
        calories: "520 kcal",
        protein: "25g",
        carbs: "58g",
        fat: "22g"
    },

    tips: [
        "Remove the pan from the heat before adding the egg mixture.",
        "Use freshly grated Parmesan for the best flavor.",
        "Reserve pasta water to adjust the sauce consistency."
    ]
};

addRecipe(recipe7);

var recipe8 = {
    name: "Lasagna Bolognese",
    description: "A traditional Italian lasagna made with layers of pasta, rich beef sauce, creamy béchamel, and melted cheese.",
    image: "./images/recipe12.avif",
    rating: 4.9,
    reviews: 450,
    prepTime: 30,
    cookTime: 90,
    servings: 6,
    difficulty: "Hard",
    category: "Dinner",

    ingredients: [
        "12 lasagna sheets",
        "500g ground beef",
        "1 onion, finely chopped",
        "2 cloves garlic, minced",
        "2 cups tomato sauce",
        "2 tablespoons tomato paste",
        "1 cup beef broth",
        "2 tablespoons olive oil",
        "2 cups milk",
        "2 tablespoons butter",
        "2 tablespoons flour",
        "1 cup grated mozzarella cheese",
        "1/2 cup grated parmesan cheese",
        "Salt and black pepper",
        "1 teaspoon dried oregano"
    ],

    instructions: [
        "Heat olive oil in a large pan.",
        "Add the chopped onion and cook until soft.",
        "Add garlic and ground beef, then cook until browned.",
        "Stir in tomato paste, tomato sauce, beef broth, oregano, salt, and pepper.",
        "Simmer the beef sauce for about 30 minutes.",
        "Melt butter in a saucepan and add flour.",
        "Gradually pour in the milk while stirring until the béchamel sauce thickens.",
        "Preheat the oven to 180°C.",
        "Spread a layer of beef sauce in a baking dish.",
        "Add lasagna sheets, béchamel sauce, and cheese.",
        "Repeat the layers until all ingredients are used.",
        "Finish with mozzarella and parmesan cheese.",
        "Bake for 35 to 40 minutes until golden and bubbly.",
        "Let the lasagna rest for 10 minutes before serving."
    ],

    nutrition: {
        calories: "620 kcal",
        protein: "38g",
        carbs: "55g",
        fat: "28g"
    },

    tips: [
        "Let the lasagna rest before cutting to help it hold its shape.",
        "Cook the beef sauce slowly for a richer flavor.",
        "Cover with foil during baking if the cheese browns too quickly."
    ]
};

addRecipe(recipe8);

var recipe9 = {
    name: "Beef Tacos",
    description: "Delicious Mexican-style tacos filled with seasoned ground beef, fresh vegetables, and creamy sauce.",
    image: "./images/recipe8.avif",
    rating: 4.8,
    reviews: 365,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    category: "Dinner",

    ingredients: [
        "500g ground beef",
        "8 small taco shells",
        "1 tablespoon olive oil",
        "1 small onion, chopped",
        "2 cloves garlic, minced",
        "1 teaspoon chili powder",
        "1 teaspoon paprika",
        "1/2 teaspoon cumin",
        "1 cup shredded lettuce",
        "1 tomato, diced",
        "1/2 cup grated cheddar cheese",
        "1/4 cup sour cream",
        "Salt and black pepper",
        "Fresh cilantro"
    ],

    instructions: [
        "Heat olive oil in a large pan.",
        "Add the chopped onion and cook until soft.",
        "Add garlic and ground beef.",
        "Cook the beef until browned.",
        "Add chili powder, paprika, cumin, salt, and black pepper.",
        "Stir well and cook for a few more minutes.",
        "Warm the taco shells according to the package instructions.",
        "Fill each taco shell with the cooked beef.",
        "Top with lettuce, diced tomatoes, and cheddar cheese.",
        "Add sour cream and fresh cilantro.",
        "Serve immediately."
    ],

    nutrition: {
        calories: "390 kcal",
        protein: "25g",
        carbs: "32g",
        fat: "18g"
    },

    tips: [
        "Drain excess fat from the beef before adding the seasoning.",
        "Warm the taco shells before serving.",
        "Add fresh lime juice for extra flavor."
    ]
};

addRecipe(recipe9);

var recipe10 = {
    name: "Chicken Stir Fry",
    description: "A quick and delicious stir-fried chicken dish with colorful vegetables and a savory sauce.",
    image: "./images/recipe5.avif",
    rating: 4.8,
    reviews: 310,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    category: "Dinner",

    ingredients: [
        "500g boneless chicken breast",
        "1 red bell pepper, sliced",
        "1 green bell pepper, sliced",
        "1 carrot, sliced",
        "1 cup broccoli florets",
        "1 small onion, sliced",
        "2 cloves garlic, minced",
        "3 tablespoons soy sauce",
        "1 tablespoon honey",
        "1 teaspoon fresh ginger, grated",
        "1 tablespoon sesame oil",
        "1 tablespoon olive oil",
        "1 teaspoon cornstarch",
        "Salt and black pepper",
        "Sesame seeds"
    ],

    instructions: [
        "Cut the chicken into thin strips.",
        "Mix soy sauce, honey, ginger, and cornstarch in a small bowl.",
        "Heat olive oil in a large pan or wok.",
        "Add the chicken and cook until golden and fully cooked.",
        "Remove the chicken from the pan and set aside.",
        "Add sesame oil to the same pan.",
        "Add onion, bell peppers, carrot, and broccoli.",
        "Stir-fry the vegetables until slightly tender.",
        "Add minced garlic and cook for one minute.",
        "Return the chicken to the pan.",
        "Pour the sauce over the chicken and vegetables.",
        "Stir until the sauce thickens and coats everything.",
        "Garnish with sesame seeds and serve."
    ],

    nutrition: {
        calories: "380 kcal",
        protein: "35g",
        carbs: "28g",
        fat: "14g"
    },

    tips: [
        "Cut the chicken into equal-sized strips for even cooking.",
        "Cook the vegetables over high heat to keep them crunchy.",
        "Prepare the sauce before you start cooking."
    ]
};

addRecipe(recipe10);

var recipe11 = {
    name: "Caesar Salad",
    description: "A fresh and creamy Caesar salad with crisp lettuce, crunchy croutons, parmesan cheese, and classic Caesar dressing.",
    image: "./images/recipe2.avif",
    rating: 4.7,
    reviews: 290,
    prepTime: 15,
    cookTime: 0,
    servings: 2,
    difficulty: "Easy",
    category: "Dinner",

    ingredients: [
        "1 large romaine lettuce, chopped",
        "1 cup croutons",
        "1/2 cup grated parmesan cheese",
        "1/2 cup Caesar dressing",
        "1 tablespoon lemon juice",
        "1 grilled chicken breast, sliced",
        "Salt and black pepper"
    ],

    instructions: [
        "Wash and dry the romaine lettuce.",
        "Cut the lettuce into bite-sized pieces.",
        "Place the lettuce in a large salad bowl.",
        "Add the Caesar dressing and lemon juice.",
        "Toss until the lettuce is evenly coated.",
        "Add the croutons and grated parmesan cheese.",
        "Top with sliced grilled chicken.",
        "Season with black pepper and serve immediately."
    ],

    nutrition: {
        calories: "420 kcal",
        protein: "32g",
        carbs: "22g",
        fat: "24g"
    },

    tips: [
        "Dry the lettuce well to help the dressing stick.",
        "Add croutons just before serving to keep them crunchy.",
        "Use freshly grated parmesan for better flavor."
    ]
};

addRecipe(recipe11);

var recipe12 = {
    name: "BBQ Pulled Beef",
    description: "Tender slow-cooked beef shredded and coated in a smoky barbecue sauce, served in soft sandwich buns.",
    image: "./images/recipe9.avif",
    rating: 4.9,
    reviews: 410,
    prepTime: 15,
    cookTime: 240,
    servings: 6,
    difficulty: "Medium",
    category: "Dinner",

    ingredients: [
        "1kg beef chuck roast",
        "1 cup barbecue sauce",
        "1 onion, sliced",
        "3 cloves garlic, minced",
        "1/2 cup beef broth",
        "2 tablespoons brown sugar",
        "1 tablespoon Worcestershire sauce",
        "1 teaspoon smoked paprika",
        "1 teaspoon garlic powder",
        "Salt and black pepper",
        "6 sandwich buns",
        "Coleslaw for serving"
    ],

    instructions: [
        "Season the beef with salt, black pepper, smoked paprika, and garlic powder.",
        "Place the sliced onion and minced garlic in a slow cooker.",
        "Add the seasoned beef on top of the onions.",
        "Mix barbecue sauce, beef broth, brown sugar, and Worcestershire sauce in a bowl.",
        "Pour the sauce mixture over the beef.",
        "Cover and cook on low for about 4 hours or until the beef is very tender.",
        "Remove the beef and shred it using two forks.",
        "Return the shredded beef to the sauce and mix well.",
        "Serve the BBQ pulled beef in sandwich buns.",
        "Add coleslaw on top and enjoy."
    ],

    nutrition: {
        calories: "480 kcal",
        protein: "38g",
        carbs: "42g",
        fat: "18g"
    },

    tips: [
        "Choose beef chuck roast for tender results.",
        "Cook the beef slowly until it becomes easy to shred.",
        "Save some cooking sauce to keep the beef moist.",
        "Toast the sandwich buns before serving."
    ]
};

addRecipe(recipe12);


function getRandomRecipe() {
    var randomIndex = Math.floor(Math.random() * recipes.length);

    return recipes[randomIndex];
}

var randomRecipe = getRandomRecipe();

var recipeImage = document.getElementById("recipeImage")
var recipeName = document.getElementById("recipeName")
var recipeDescription = document.getElementById("recipeDescription")
var ingredientsList = document.getElementById("ingredientsList");
var instructionsList = document.getElementById("instructionsList");
var nutritionList = document.getElementById("nutritionList")
var tipsList = document.getElementById("tipsList");

var recipeRating = document.getElementById("recipeRating");
var recipeReviews = document.getElementById("recipeReviews");

var prepTime = document.getElementById("prepTime")
var cookTime = document.getElementById("cookTime")
var servings = document.getElementById("servings")

var recipeDifficulty = document.getElementById("recipeDifficulty");
var recipeCategory = document.getElementById("recipeCategory");

var prepWarning = document.getElementById("prepWarning")

var randomBtn = document.getElementById("randomBtn")



function displayRecipe(recipe) {
    recipeImage.src = recipe.image;
    recipeImage.alt = recipe.name;

    recipeName.innerHTML = recipe.name;
    recipeDescription.innerHTML = recipe.description;

    ingredientsList.innerHTML = "";

    for (var i = 0; i < recipe.ingredients.length; i++) {
        ingredientsList.innerHTML += `
        <div class="ingredient-item">
            <span>${i + 1}</span>
            <p>${recipe.ingredients[i]}</p>
        </div>
    `;
    }

    instructionsList.innerHTML = "";

    for (var i = 0; i < recipe.instructions.length; i++) {
        instructionsList.innerHTML += `
        <div class="instruction-item">
            <span>${i + 1}</span>
            <p>${recipe.instructions[i]}</p>
        </div>
    `;
    }

    nutritionList.innerHTML = `
    <h5>Nutrition Facts</h5>

    <div class="nutrition-item">
        <span>Calories</span>
        <strong>${recipe.nutrition.calories}</strong>
    </div>

    <div class="nutrition-item">
        <span>Protein</span>
        <strong>${recipe.nutrition.protein}</strong>
    </div>

    <div class="nutrition-item">
        <span>Carbs</span>
        <strong>${recipe.nutrition.carbs}</strong>
    </div>

    <div class="nutrition-item">
        <span>Fat</span>
        <strong>${recipe.nutrition.fat}</strong>
    </div>
`;

    tipsList.innerHTML = "";

    tipsList.innerHTML = "";

for (var i = 0; i < recipe.tips.length; i++) {
    tipsList.innerHTML += `
        <div class="tip-item">
           <span> <i class="fa-solid fa-circle-check"></i>
            ${recipe.tips[i]}</span>
        </div>
    `;
}

    var totalTime = recipe.prepTime + recipe.cookTime;

    if (totalTime > 45) {
        prepWarning.classList.remove("d-none");
    } else {
        prepWarning.classList.add("d-none");
    }

    recipeRating.innerHTML = recipe.rating;
    recipeReviews.innerHTML = `(${recipe.reviews} reviews)`;

    prepTime.innerHTML = `${recipe.prepTime} min`;
    cookTime.innerHTML = `${recipe.cookTime} min`;
    servings.innerHTML = recipe.servings;

    recipeDifficulty.innerHTML = recipe.difficulty;
    recipeCategory.innerHTML = recipe.category;
}

displayRecipe(randomRecipe);