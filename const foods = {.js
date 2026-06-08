const foods = {
    pizza: {
        ingredients: [
            "Pizza Dough",
            "Tomato Sauce",
            "Mozzarella Cheese",
            "Olives",
            "Vegetables"
        ],
        recipe: [
            "Prepare the dough.",
            "Spread tomato sauce.",
            "Add cheese and toppings.",
            "Bake for 15-20 minutes.",
            "Serve hot."
        ],
        calories: 285,
        protein: "12g",
        carbs: "36g",
        fat: "10g"
    },

    burger: {
        ingredients: [
            "Burger Bun",
            "Patty",
            "Cheese",
            "Lettuce",
            "Tomato"
        ],
        recipe: [
            "Cook the patty.",
            "Toast the bun.",
            "Add vegetables and cheese.",
            "Assemble burger.",
            "Serve."
        ],
        calories: 295,
        protein: "17g",
        carbs: "30g",
        fat: "13g"
    },

    biryani: {
        ingredients: [
            "Rice",
            "Chicken",
            "Onions",
            "Spices",
            "Yogurt"
        ],
        recipe: [
            "Marinate chicken.",
            "Cook rice separately.",
            "Prepare masala.",
            "Layer rice and chicken.",
            "Cook on low flame.",
            "Serve."
        ],
        calories: 450,
        protein: "22g",
        carbs: "50g",
        fat: "15g"
    }
};

function searchFood() {
    const foodName = document
        .getElementById("foodInput")
        .value
        .toLowerCase()
        .trim();

    const result = document.getElementById("foodResult");

    if (foods[foodName]) {
        const food = foods[foodName];

        result.innerHTML = `
            <div class="card">
                <h2>${foodName.toUpperCase()}</h2>

                <h3>Ingredients</h3>
                <ul>
                    ${food.ingredients.map(item => `<li>${item}</li>`).join("")}
                </ul>

                <h3>Recipe</h3>
                <ol>
                    ${food.recipe.map(step => `<li>${step}</li>`).join("")}
                </ol>

                <h3>Nutrition</h3>
                <p><b>Calories:</b> ${food.calories} kcal</p>
                <p><b>Protein:</b> ${food.protein}</p>
                <p><b>Carbohydrates:</b> ${food.carbs}</p>
                <p><b>Fat:</b> ${food.fat}</p>
            </div>
        `;
    } else {
        result.innerHTML = `
            <div class="card">
                <h2>Food Not Found</h2>
                <p>Try Pizza, Burger, or Biryani.</p>
            </div>
        `;
    }
}