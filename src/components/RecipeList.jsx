import RecipeCard from "./RecipeCard"
function RecipeList({recipes}){
    return (
        <div>
            {recipes.map( r => <RecipeCard key={r.id} recipe={r}/>)}
        </div>
    )
}
export default RecipeList