async function searchFood() {

    const foodName =
    document.getElementById("foodInput").value;

    if(foodName === ""){
        alert("Enter food name");
        return;
    }

    const url =
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${foodName}`;

    const response = await fetch(url);

    const data = await response.json();

    const result =
    document.getElementById("foodResult");

    if(data.meals === null){
        result.innerHTML =
        "<h2>No recipe found</h2>";
        return;
    }

    const meal = data.meals[0];

    let ingredients = "";

    for(let i=1;i<=20;i++){

        const ingredient =
        meal[`strIngredient${i}`];

        const measure =
        meal[`strMeasure${i}`];

        if(
            ingredient &&
            ingredient.trim() !== ""
        ){
            ingredients +=
            `<li>${measure} ${ingredient}</li>`;
        }
    }

    result.innerHTML = `
   
    <div class="card">

        <h2>${meal.strMeal}</h2>

        <img src="${meal.strMealThumb}">

        <div class="section">
            <h3>Category</h3>
            <p>${meal.strCategory}</p>
        </div>

        <div class="section">
            <h3>Cuisine</h3>
            <p>${meal.strArea}</p>
        </div>

        <div class="section">
            <h3>Ingredients</h3>
            <ul>
                ${ingredients}
            </ul>
        </div>

        <div class="section">
            <h3>Preparation Process</h3>
            <p>${meal.strInstructions}</p>
        </div>

        <div class="section">
            <h3>Nutrition (Sample)</h3>

            <p>Calories: 450 kcal</p>
            <p>Protein: 22%</p>
            <p>Carbohydrates: 50%</p>
            <p>Fat: 28%</p>

        </div>

        <div class="section">
            <h3>Serves</h3>
            <p>4 People</p>
        </div>

    </div>
   
    `;
}
