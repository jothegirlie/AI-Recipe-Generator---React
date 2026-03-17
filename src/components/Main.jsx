import React from "react"
import ClaudeRecipe from "./ClaudeRecipe"
import 'bootstrap/dist/css/bootstrap.min.css'
import IngredientList from "./ingredientList"
import Spinner from "./Spinner"
import {getRecipeFromMistral} from "/src/ai.js"

export default function Main() {

    const [ingredients, setIngredients] = React.useState([])

    const [recipeShow, setRecipeShow] = React.useState(false)

    const [recipe, setRecipe] = React.useState("")
    
    const[isloading, setIsLoading] = React.useState(false);

    const recipeSection=React.useRef(null)

 React.useEffect(() => {
        if (recipe !== "" && recipeSection.current !== null) {
            // recipeSection.current.scrollIntoView({behavior: "smooth"})
            const yCoord = recipeSection.current.getBoundingClientRect().top + window.scrollY
            window.scroll({
                top: yCoord,
                behavior: "smooth"
            })
        }
    }, [recipe])



async function onGet(){
setRecipeShow(prev => !prev)  
setIsLoading(true);
const result = await getRecipeFromMistral(ingredients);
setIsLoading(false);

setRecipe(result);
    }

   
    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }



    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>



            
<IngredientList ref={recipeSection} ingredient={ingredients} toggle={onGet} />

{ isloading && <Spinner />}

<ClaudeRecipe show={recipeShow} recipe={recipe}/>

        </main>
    )
}