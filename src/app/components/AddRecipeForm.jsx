 const AddRecipeForm=()=>{
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-100 py-10 px-6">
        <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-xl overflow-hidden border-2 border-orange-400">
          {/* Header */}
          <div className="bg-orange-500 text-white py-8 text-center">
            <h1 className="text-3xl font-extrabold">Create Your Recipe</h1>
            <p className="mt-2 text-orange-100">
              Share your delicious creation with the world 🌎
            </p>
          </div>

          {/* Form */}
          <form className="p-8 space-y-6">
            {/* Recipe Name & Category */}
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                name="title"
                placeholder="Recipe Title *"
                className="flex-1 rounded-md border border-orange-300 bg-white px-4 py-3 placeholder-orange-400 shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
              />
              <select
                name="category"
                className="flex-1 rounded-md border border-orange-300 bg-white px-4 py-3 text-orange-500 font-semibold shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
              >
                <option>Please Select Category</option>
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
                <option>Dessert</option>
                <option>Snack</option>
              </select>
            </div>

            {/* Upload Image */}
            <div className="border-2 border-dashed border-orange-300 rounded-lg p-6 text-center hover:bg-orange-50 transition">
              <input type="file" id="image" name="image" className="hidden" />
              <label
                htmlFor="image"
                className="cursor-pointer text-orange-500 font-semibold"
              >
                📷 Click to upload an image
              </label>
              <p className="text-sm text-orange-400">PNG, JPG up to 5MB</p>
            </div>

            {/* Ingredients */}
            <div>
              <textarea
                name="ingredients"
                rows="4"
                placeholder="List ingredients (one per line) *"
                className="w-full rounded-md border border-orange-300 bg-white px-4 py-3 placeholder-orange-400 shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
              ></textarea>
            </div>

            {/* Instructions */}
            <div>
              <textarea
                name="instructions"
                rows="6"
                placeholder="Write step-by-step instructions *"
                className="w-full rounded-md border border-orange-300 bg-white px-4 py-3 placeholder-orange-400 shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
              ></textarea>
            </div>

            {/* Prep & Cook Time */}
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                name="prepTime"
                placeholder="Prep Time (e.g. 15 mins)"
                className="flex-1 rounded-md border border-orange-300 bg-white px-4 py-3 placeholder-orange-400 shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
              />
              <input
                type="text"
                name="cookTime"
                placeholder="Cook Time (e.g. 30 mins)"
                className="flex-1 rounded-md border border-orange-300 bg-white px-4 py-3 placeholder-orange-400 shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
              />
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition"
              >
                🍳 Publish Recipe
              </button>
            </div>
          </form>
        </div>
      </div>
    );

}
export default AddRecipeForm