function MyRecipeComponents({label, image, ingredients, url, calories, cuisineType}) {
    return(
        <div>
            <div className="container">
                <h2>{label}</h2>
            </div>
            <div className="container">
                <p className="textStyle">Cuisine: {cuisineType}</p>
            </div>
            <div className="container">
                <a href={url} target="_blank">See the Recipe ⤑</a>
            </div>
            <div className="container">
                <img src={image} alt="food" />
            </div>
            <ul className="container list">
                {ingredients.map((ingredient, index) => (
                    <li key={index}>
                        <img src="https://img.icons8.com/?size=160&id=Un3g2YMS8U6F&format=png" alt="icon" className="icon"/>
                        {ingredient}
                    </li>
                ))}
            </ul>
            <div className="container">
                <p className="text">
                    <img src="https://img.icons8.com/?size=160&id=35G9RMkkBBXc&format=png" alt="icon" className="icon"/>
                    {calories.toFixed()} calories</p>
            </div>
        </div>
    )
}

export default MyRecipeComponents;