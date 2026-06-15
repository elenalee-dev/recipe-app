import { useEffect, useState } from 'react'
import video from './video.mp4'
import './App.css'
import MyRecipeComponents from './MyRecipeComponents';

function App() {
  const MY_ID = "4fcad8f7";
  const MY_KEY = "c5ca13929f2cb4d639ecb7c80419e0b6";

  const [mySearch, setMySearch] = useState("");
  const [myRecipe, setMyRecipe] = useState([]);
  const [wordSubmitted, setWordSubmitted] = useState(""); 

  useEffect(() => {
    const getRecipe = async () => {
      const response = await fetch(`https://api.edamam.com/api/recipes/v2?type=public&q=${wordSubmitted}&app_id=${MY_ID}&app_key=${MY_KEY}`);
      const data = await response.json();
      setMyRecipe(data.hits)
    }
    getRecipe()
  }, [wordSubmitted])

  const myRecipeSearch = (e) => {
    setMySearch(e.target.value)
  }

  const finalSearch = (e) => {
    e.preventDefault()
    setWordSubmitted(mySearch)
  }

  return (
    <div className='app'>
      <div className='container'>
        <video autoPlay muted loop>
          <source src={video} type='video/mp4'/>
        </video>
        <h1>Find Your Recipe</h1>
      </div>

      <div className='container'>
        <form onSubmit={finalSearch}>
          <input className='search' placeholder='Search' onChange={myRecipeSearch} value={mySearch} />
        </form>
      </div>

      <div className='container'>
        <button onClick={finalSearch}>
          <img src="https://img.icons8.com/?size=96&id=20947&format=png" alt="icon" className='icon'/>
        </button>
      </div>

     {myRecipe.map((element, index) => (
      <MyRecipeComponents
        key={index} 
        label={element.recipe.label}
        image={element.recipe.image}
        ingredients={element.recipe.ingredientLines}
        url={element.recipe.url}
        calories={element.recipe.calories}
        cuisineType={element.recipe.cuisineType}
      />
     ))}
     
    </div>
  )
}

export default App
