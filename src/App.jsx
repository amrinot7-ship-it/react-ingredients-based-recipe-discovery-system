import React, { useState, useMemo } from 'react';
import { ChefHat, Search, X, Plus, Clock, Users, ArrowRight, Utensils, Info, Star, Mail, MapPin, Phone, BookOpen, ChevronRight } from 'lucide-react';

// ==========================================
// 1. MOCK DATA (Many Simple Dishes, No Images)
// ==========================================
const COMMON_INGREDIENTS = [
  "Rice", "Toor Dal", "Urad Dal", "Moong Dal", "Chicken", "Egg", 
  "Tomato", "Onion", "Potato", "Cabbage", "Tamarind", "Coconut", 
  "Curry Leaves", "Coriander Leaves", "Mustard Seeds", "Cumin Seeds", 
  "Black Pepper", "Garlic", "Ginger", "Green Chilies", "Red Chilies", 
  "Ghee", "Oil", "Lemon"
];

const MOCK_RECIPES = [
  {
    id: 1, title: "Simple Lemon Rice", prepTime: "15 mins", servings: 2,
    ingredients: ["2 cups Cooked Rice", "1 Lemon", "1 tsp Mustard Seeds", "1 tsp Urad Dal", "2 Green Chilies", "1/2 tsp Turmeric", "Curry Leaves", "2 tbsp Oil", "Salt"],
    instructions: [
      "Heat oil in a pan. Add mustard seeds and let them splutter.",
      "Add urad dal, split green chilies, and curry leaves. Fry until dal turns golden.",
      "Turn off the heat. Add turmeric powder, salt, and squeeze the lemon juice.",
      "Add the cooked rice and mix gently until evenly yellow."
    ]
  },
  {
    id: 2, title: "Comforting Curd Rice (Thayir Sadam)", prepTime: "10 mins", servings: 2,
    ingredients: ["1 cup Soft Cooked Rice", "1 cup Curd (Yogurt)", "1/4 cup Milk", "1 tsp Mustard Seeds", "1 Green Chili", "1/2 inch Ginger", "Curry Leaves", "Salt"],
    instructions: [
      "Mash the soft cooked rice well in a bowl.",
      "Mix in the milk and let it cool. Add the curd and salt, mix well.",
      "In a small pan, heat a little oil, add mustard seeds, chopped ginger, green chili, and curry leaves.",
      "Pour this tempering over the curd rice and mix."
    ]
  },
  {
    id: 3, title: "Basic Tomato Chutney", prepTime: "15 mins", servings: 3,
    ingredients: ["3 Tomatoes", "1 Onion", "3 Dry Red Chilies", "3 cloves Garlic", "1 tbsp Oil", "1 tsp Mustard Seeds", "Curry Leaves", "Salt"],
    instructions: [
      "Roughly chop the tomatoes, onions, and garlic.",
      "Heat oil in a pan. Sauté onions, garlic, and red chilies until onions are soft.",
      "Add tomatoes and salt. Cook until tomatoes are completely mushy.",
      "Let it cool, then blend into a smooth paste.",
      "Temper with mustard seeds and curry leaves in a little oil, then mix with the chutney."
    ]
  },
  {
    id: 4, title: "Simple Coconut Chutney", prepTime: "10 mins", servings: 3,
    ingredients: ["1 cup Grated Coconut", "2 Green Chilies", "2 tbsp Roasted Gram (Pottukadalai)", "1/2 inch Ginger", "Salt", "1 tsp Mustard Seeds", "Curry Leaves"],
    instructions: [
      "In a blender, add coconut, green chilies, roasted gram, ginger, and salt.",
      "Add a little water and blend to a smooth paste.",
      "Transfer to a serving bowl.",
      "Heat oil in a small pan, splutter mustard seeds and curry leaves, and pour over the chutney."
    ]
  },
  {
    id: 5, title: "Quick Egg Scramble (Muttai Podimas)", prepTime: "10 mins", servings: 2,
    ingredients: ["3 Eggs", "1 Onion", "2 Green Chilies", "1/2 tsp Black Pepper Powder", "1 tbsp Oil", "Curry Leaves", "Salt"],
    instructions: [
      "Finely chop the onion and green chilies.",
      "Heat oil in a pan, add curry leaves, onions, and chilies. Sauté until onions are translucent.",
      "Crack the eggs directly into the pan and add salt.",
      "Keep stirring continuously on medium heat until the eggs are scrambled and cooked.",
      "Sprinkle black pepper powder, mix well, and serve hot."
    ]
  },
  {
    id: 6, title: "Spicy Potato Fry", prepTime: "20 mins", servings: 3,
    ingredients: ["3 Potatoes", "1 tsp Chili Powder", "1/4 tsp Turmeric", "1 tsp Mustard Seeds", "1 tsp Urad Dal", "2 tbsp Oil", "Curry Leaves", "Salt"],
    instructions: [
      "Peel and chop potatoes into small, bite-sized cubes.",
      "Heat oil in a wide pan. Splutter mustard seeds, urad dal, and curry leaves.",
      "Add the potato cubes and turmeric. Fry on medium heat for 5 minutes.",
      "Add chili powder and salt. Mix well so spices coat the potatoes.",
      "Cook on low flame, stirring occasionally, until potatoes are roasted and crispy."
    ]
  },
  {
    id: 7, title: "Everyday Dal (Paruppu)", prepTime: "25 mins", servings: 4,
    ingredients: ["1 cup Toor Dal", "1 Tomato", "1/4 tsp Turmeric", "1 tsp Cumin Seeds", "2 cloves Garlic", "1 tbsp Ghee", "Salt"],
    instructions: [
      "Wash the toor dal thoroughly.",
      "Pressure cook the dal with chopped tomato, garlic, turmeric, and 2.5 cups of water for 4 whistles.",
      "Once pressure releases, mash the dal smoothly with salt.",
      "In a small pan, heat ghee and fry cumin seeds until fragrant.",
      "Pour the ghee and cumin over the mashed dal. Serve with hot rice."
    ]
  },
  {
    id: 8, title: "Garlic Pepper Soup (Rasam)", prepTime: "15 mins", servings: 3,
    ingredients: ["Small Lemon-sized Tamarind", "1 Tomato", "1 tsp Black Pepper", "1 tsp Cumin Seeds", "5 cloves Garlic", "1 tsp Mustard Seeds", "Curry Leaves", "Coriander Leaves", "Salt"],
    instructions: [
      "Soak tamarind in 2 cups of warm water and extract the juice. Mash the tomato into this juice with salt.",
      "Coarsely crush the black pepper, cumin seeds, and garlic together.",
      "Heat oil in a pan. Splutter mustard seeds and curry leaves.",
      "Add the crushed pepper-cumin-garlic mixture and fry for 30 seconds.",
      "Pour the tamarind-tomato water into the pan. Bring to a frothy boil (do not boil vigorously).",
      "Turn off the heat and garnish with fresh coriander leaves."
    ]
  },
  {
    id: 9, title: "Cabbage Stir Fry (Muttaikose Poriyal)", prepTime: "15 mins", servings: 3,
    ingredients: ["2 cups Shredded Cabbage", "1 Onion", "2 Green Chilies", "2 tbsp Grated Coconut", "1 tsp Mustard Seeds", "1 tsp Urad Dal", "1 tbsp Oil", "Curry Leaves", "Salt"],
    instructions: [
      "Heat oil in a pan. Splutter mustard seeds, urad dal, and curry leaves.",
      "Add finely chopped onions and green chilies. Sauté until soft.",
      "Add the shredded cabbage and salt. Mix well.",
      "Cover and cook on low heat for 5-7 minutes until cabbage is cooked but still slightly crunchy.",
      "Turn off the heat and stir in the grated coconut."
    ]
  },
  {
    id: 10, title: "Simple Chicken Curry", prepTime: "40 mins", servings: 4,
    ingredients: ["500g Chicken", "2 Onions", "2 Tomatoes", "1 tbsp Ginger Garlic Paste", "2 tbsp Chicken Masala Powder", "1/2 tsp Turmeric", "Curry Leaves", "2 tbsp Oil", "Salt"],
    instructions: [
      "Heat oil in a pan. Add curry leaves and finely chopped onions. Sauté until golden brown.",
      "Add ginger garlic paste and cook until the raw smell disappears.",
      "Add chopped tomatoes and cook until they turn mushy and oil separates.",
      "Add the chicken pieces, turmeric, chicken masala powder, and salt. Mix well to coat the chicken.",
      "Add 1 cup of water, cover, and cook for 20 minutes until the chicken is tender and the gravy thickens."
    ]
  },
  {
    id: 11, title: "Ghee Roast Dosa", prepTime: "10 mins", servings: 2,
    ingredients: ["2 cups Dosa Batter", "3 tbsp Ghee"],
    instructions: [
      "Heat a tawa (flat griddle) on medium heat.",
      "Pour a ladle of dosa batter in the center and spread it outward in a thin circle.",
      "Drizzle 1-2 teaspoons of ghee around the edges and center of the dosa.",
      "Cook until the bottom turns golden brown and crispy.",
      "Fold in half and serve hot. (No need to flip)."
    ]
  },
  {
    id: 12, title: "Tomato Rice (Thakkali Sadam)", prepTime: "20 mins", servings: 2,
    ingredients: ["2 cups Cooked Rice", "3 Tomatoes", "1 Onion", "2 Green Chilies", "1 tsp Ginger Garlic Paste", "1 tsp Chili Powder", "1/4 tsp Turmeric", "Mustard Seeds", "Oil", "Salt"],
    instructions: [
      "Heat oil. Splutter mustard seeds, then sauté sliced onions and split green chilies.",
      "Add ginger garlic paste and fry for a minute.",
      "Add finely chopped tomatoes, turmeric, chili powder, and salt. Cook until tomatoes are completely soft and oil releases.",
      "Add the cooked rice and mix gently until the rice is fully coated with the tomato mixture."
    ]
  },
  {
    id: 13, title: "Mint & Coriander Chutney", prepTime: "10 mins", servings: 4,
    ingredients: ["1 cup Coriander Leaves", "1/2 cup Mint Leaves", "1/4 cup Coconut", "2 Green Chilies", "1/2 inch Ginger", "Small piece Tamarind", "Salt"],
    instructions: [
      "Wash the coriander and mint leaves thoroughly.",
      "Add the leaves, coconut, green chilies, ginger, tamarind, and salt into a blender.",
      "Add 2-3 tablespoons of water and blend into a smooth paste.",
      "Serve fresh with idli, dosa, or sandwiches."
    ]
  },
  {
    id: 14, title: "Chicken Pepper Fry", prepTime: "30 mins", servings: 3,
    ingredients: ["500g Chicken (small pieces)", "2 Onions", "1 tbsp Ginger Garlic Paste", "2 tbsp Black Pepper Powder", "1/2 tsp Fennel Seeds", "Curry Leaves", "Oil", "Salt"],
    instructions: [
      "Heat oil in a pan. Add fennel seeds and a handful of curry leaves.",
      "Sauté sliced onions until they turn golden brown. Add ginger garlic paste and fry.",
      "Add the chicken pieces and salt. Sauté for 5 minutes until the chicken changes color.",
      "Add black pepper powder and mix well. Cover and cook on low heat (in its own juices) for 15 minutes.",
      "Remove the lid and roast until the mixture is dry and deeply coats the chicken."
    ]
  },
  {
    id: 15, title: "Sweet Pongal (Sakkara Pongal)", prepTime: "30 mins", servings: 4,
    ingredients: ["1/2 cup Raw Rice", "1/4 cup Moong Dal", "1 cup Jaggery", "3 tbsp Ghee", "10 Cashews", "1/4 tsp Cardamom Powder"],
    instructions: [
      "Dry roast moong dal slightly. Wash rice and dal together.",
      "Pressure cook the rice and dal with 3 cups of water until very soft and mushy.",
      "Dissolve jaggery in 1/4 cup of warm water and filter out impurities. Add this syrup to the mashed rice/dal.",
      "Cook on low heat for 5 minutes, adding cardamom powder.",
      "Heat ghee in a pan, fry cashews until golden, and pour over the pongal. Mix well."
    ]
  },
  {
    id: 16, title: "Boiled Egg Roast", prepTime: "15 mins", servings: 2,
    ingredients: ["4 Hard Boiled Eggs", "1 Onion", "1 Tomato", "1 tsp Chili Powder", "1/2 tsp Coriander Powder", "1/4 tsp Turmeric", "Oil", "Curry Leaves", "Salt"],
    instructions: [
      "Peel the boiled eggs and make shallow slits on the whites.",
      "Heat oil. Add curry leaves and finely chopped onions. Sauté until translucent.",
      "Add chopped tomato, turmeric, chili powder, coriander powder, and salt. Cook until mushy.",
      "Add 2 tablespoons of water to make a thick gravy base.",
      "Place the boiled eggs in the pan, gently roll them in the masala, and roast for 3-4 minutes."
    ]
  },
  {
    id: 17, title: "Semiya Upma (Vermicelli)", prepTime: "15 mins", servings: 2,
    ingredients: ["1 cup Roasted Vermicelli (Semiya)", "1 Onion", "2 Green Chilies", "1 tsp Mustard Seeds", "1 tsp Urad Dal", "1 tbsp Oil", "Curry Leaves", "Salt"],
    instructions: [
      "Heat oil in a pan. Splutter mustard seeds, urad dal, and curry leaves.",
      "Add chopped onions and green chilies. Sauté until onions are soft.",
      "Add 1.5 cups of water and salt. Bring to a rolling boil.",
      "Slowly add the roasted vermicelli while stirring continuously.",
      "Cover and cook on low flame until the water is absorbed and vermicelli is soft."
    ]
  },
  {
    id: 18, title: "Tamarind Rice (Puliyodharai)", prepTime: "25 mins", servings: 3,
    ingredients: ["2 cups Cooked Rice", "Large Lemon-sized Tamarind", "2 tbsp Peanuts", "1 tsp Mustard Seeds", "1 tsp Chana Dal", "3 Dry Red Chilies", "1/4 tsp Turmeric", "3 tbsp Sesame Oil", "Salt"],
    instructions: [
      "Extract a thick juice from the soaked tamarind.",
      "Heat sesame oil in a pan. Splutter mustard seeds, chana dal, peanuts, and dry red chilies. Add curry leaves.",
      "Pour the tamarind extract into the pan. Add turmeric and salt.",
      "Boil until the mixture thickens into a paste and oil separates from the sides.",
      "Mix the desired amount of this paste into the cooked rice. Let it rest for 30 mins before eating."
    ]
  },
  {
    id: 19, title: "Onion Pakoda (Fritters)", prepTime: "20 mins", servings: 4,
    ingredients: ["2 large Onions", "1 cup Besan (Gram Flour)", "2 tbsp Rice Flour", "1 tsp Chili Powder", "1/2 tsp Fennel Seeds", "Salt", "Oil for frying", "Curry Leaves"],
    instructions: [
      "Thinly slice the onions and place them in a bowl.",
      "Add besan, rice flour, chili powder, fennel seeds, chopped curry leaves, and salt.",
      "Mix well without adding water (the moisture from onions is usually enough, sprinkle a few drops if too dry).",
      "Heat oil for deep frying. Drop small, loose clusters of the mixture into the hot oil.",
      "Fry on medium heat until golden brown and crispy. Drain on paper towels."
    ]
  },
  {
    id: 20, title: "Mutton Broth (Nenju Elumbu Soup)", prepTime: "45 mins", servings: 3,
    ingredients: ["250g Mutton Rib Bones", "1 Onion", "1 Tomato", "1 tsp Black Pepper", "1 tsp Cumin Seeds", "1/2 tsp Turmeric", "1 tsp Ginger Garlic Paste", "Coriander Leaves", "Salt"],
    instructions: [
      "Coarsely crush the black pepper and cumin seeds.",
      "In a pressure cooker, add the mutton bones, chopped onion, tomato, ginger garlic paste, crushed pepper-cumin, turmeric, and salt.",
      "Add 3 to 4 cups of water.",
      "Pressure cook for 6-8 whistles until the bones are extremely tender and the essence is extracted.",
      "Garnish with fresh coriander leaves and serve hot."
    ]
  }
];

// ==========================================
// 2. UI COMPONENTS
// ==========================================

// --- HEADER ---
const Header = ({ activeView, setActiveView }) => (
  <header className="bg-white border-b border-neutral-200 sticky top-0 z-40">
    <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
      <div 
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => setActiveView('home')}
      >
        <div className="bg-orange-600 p-1.5 rounded-lg text-white">
          <ChefHat size={22} />
        </div>
        <h1 className="text-xl font-bold text-neutral-900 tracking-tight">Simple Chef</h1>
      </div>
      <nav className="flex gap-6 text-sm">
        <button 
          onClick={() => setActiveView('home')}
          className={`font-semibold transition-colors ${activeView === 'home' ? 'text-orange-600' : 'text-neutral-500 hover:text-neutral-900'}`}
        >
          Recipes
        </button>
        <button 
          onClick={() => setActiveView('contact')}
          className={`font-semibold transition-colors ${activeView === 'contact' ? 'text-orange-600' : 'text-neutral-500 hover:text-neutral-900'}`}
        >
          Contact
        </button>
      </nav>
    </div>
  </header>
);

// --- HERO BANNER ---
const Hero = () => (
  <div className="bg-gradient-to-r from-orange-50 to-orange-100 py-10 px-4 text-center border-b border-orange-200">
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mb-3">
        Everyday Home Cooking.
      </h2>
      <p className="text-neutral-600 text-lg">
        Select what you have in your kitchen right now. We'll show you simple, easy-to-follow recipes without the fluff.
      </p>
    </div>
  </div>
);

// --- SEARCH & PANTRY SELECTION ---
const SearchBar = ({ ingredients, setIngredients }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = (ing) => {
    const trimmed = ing.trim().toLowerCase();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients([...ingredients, trimmed]);
      setInputValue('');
    }
  };

  const handleRemove = (ingToRemove) => {
    setIngredients(ingredients.filter(ing => ing !== ingToRemove));
  };

  return (
    <div className="max-w-4xl mx-auto my-8 px-4">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-neutral-200">
        <h3 className="font-bold text-neutral-900 mb-4 flex items-center gap-2">
          <BookOpen className="text-orange-500" size={20} />
          Pick your available ingredients
        </h3>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {COMMON_INGREDIENTS.map(ing => {
            const isSelected = ingredients.includes(ing.toLowerCase());
            return (
              <button
                key={ing}
                onClick={() => isSelected ? handleRemove(ing.toLowerCase()) : handleAdd(ing.toLowerCase())}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                  isSelected 
                    ? 'bg-orange-500 text-white border-orange-500' 
                    : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                {ing}
              </button>
            );
          })}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleAdd(inputValue); }} className="relative flex items-center mt-4 border-t border-neutral-100 pt-6">
          <Search className="absolute left-4 text-neutral-400" size={18} />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type other ingredients..."
            className="w-full pl-11 pr-24 py-3 rounded-xl border border-neutral-300 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="absolute right-2 px-4 py-1.5 bg-neutral-900 hover:bg-neutral-800 disabled:bg-neutral-300 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Add
          </button>
        </form>

        {ingredients.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4">
            <span className="text-sm font-semibold text-neutral-900 py-1 mr-2">Your List:</span>
            {ingredients.map((ing) => (
              <span key={ing} className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-800 border border-green-200 rounded-md text-sm font-medium">
                {ing}
                <button onClick={() => handleRemove(ing)} className="hover:text-green-900 focus:outline-none">
                  <X size={14} />
                </button>
              </span>
            ))}
            <button onClick={() => setIngredients([])} className="text-sm text-neutral-500 hover:text-neutral-800 underline ml-2">Clear all</button>
          </div>
        )}
      </div>
    </div>
  );
};

// --- RECIPE CARD (No Images, Text Focused) ---
const RecipeCard = ({ recipe, onClick, userHasIngredients }) => (
  <div 
    onClick={() => onClick(recipe)}
    className="bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-lg hover:border-orange-300 transition-all cursor-pointer flex flex-col h-full"
  >
    {/* Decorative Top Banner instead of an image */}
    <div className="h-12 bg-orange-50 border-b border-orange-100 flex items-center px-4 justify-between">
       <Utensils size={18} className="text-orange-400" />
       {userHasIngredients && recipe.matchCount > 0 && (
        <div className="bg-white px-2 py-0.5 rounded text-xs font-bold text-neutral-700 border border-neutral-200 shadow-sm">
          {recipe.matchCount}/{recipe.totalIngredients} Matched
        </div>
      )}
    </div>

    <div className="p-5 flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-neutral-900 mb-3 leading-tight">{recipe.title}</h3>
      
      <div className="flex gap-4 text-sm text-neutral-600 mb-5 font-medium">
        <span className="flex items-center gap-1.5"><Clock size={16} className="text-neutral-400" /> {recipe.prepTime}</span>
        <span className="flex items-center gap-1.5"><Users size={16} className="text-neutral-400" /> {recipe.servings} serving</span>
      </div>

      <div className="mt-auto pt-4 border-t border-neutral-100 flex items-center justify-between">
        {userHasIngredients ? (
          <span className={`text-sm font-semibold ${recipe.missingIngredients.length === 0 ? 'text-green-600' : 'text-orange-600'}`}>
            {recipe.missingIngredients.length === 0 ? 'Ready to cook!' : `Missing ${recipe.missingIngredients.length} items`}
          </span>
        ) : (
          <span className="text-sm font-medium text-neutral-500">{recipe.totalIngredients} ingredients needed</span>
        )}
        <div className="text-orange-500 flex items-center text-sm font-bold gap-1 group-hover:translate-x-1 transition-transform">
          View <ChevronRight size={16} />
        </div>
      </div>
    </div>
  </div>
);

// --- RECIPE LIST ---
const RecipeList = ({ recipes, ingredients, onRecipeClick }) => {
  if (ingredients.length > 0 && recipes.every(r => r.matchCount === 0)) {
    return (
      <div className="text-center py-16 px-4 max-w-4xl mx-auto">
        <div className="bg-white border border-neutral-200 rounded-2xl p-8 shadow-sm">
          <Search className="text-neutral-300 mx-auto mb-4" size={48} />
          <h3 className="text-xl font-bold text-neutral-900 mb-2">No perfect matches found</h3>
          <p className="text-neutral-500">Try selecting more ingredients from your pantry to see recipes.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-16 max-w-5xl mx-auto px-4">
      <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
        {ingredients.length === 0 ? 'All Simple Recipes' : 'Your Recipe Matches'}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {recipes.map(recipe => (
          <RecipeCard 
            key={recipe.id} 
            recipe={recipe} 
            onClick={onRecipeClick} 
            userHasIngredients={ingredients.length > 0} 
          />
        ))}
      </div>
    </div>
  );
};

// --- RECIPE DETAILS MODAL (Text Focused) ---
const RecipeDetails = ({ recipe, onClose, ingredients }) => {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl flex flex-col z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-orange-500 text-white p-6 sm:p-8 flex justify-between items-start shrink-0">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">{recipe.title}</h2>
            <div className="flex gap-6 font-medium text-orange-100 text-sm sm:text-base">
              <span className="flex items-center gap-2"><Clock size={18} /> Prep & Cook: {recipe.prepTime}</span>
              <span className="flex items-center gap-2"><Users size={18} /> Yields: {recipe.servings} Servings</span>
            </div>
          </div>
          <button onClick={onClose} className="bg-orange-600 hover:bg-orange-700 text-white rounded-full p-2 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Ingredients Column */}
            <div className="md:col-span-1">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 uppercase tracking-wider text-sm border-b border-neutral-200 pb-2 flex items-center gap-2">
                <Utensils size={18} /> Ingredients List
              </h3>
              <ul className="space-y-3">
                {recipe.ingredients.map((ing, idx) => {
                  const isMatched = recipe.matchedIngredients?.includes(ing);
                  const hasInput = ingredients.length > 0;
                  return (
                    <li key={idx} className="flex items-start gap-3">
                      <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${
                        !hasInput ? 'bg-orange-500' : isMatched ? 'bg-green-500' : 'bg-neutral-300'
                      }`}></div>
                      <span className={`text-[15px] leading-snug ${hasInput && !isMatched ? 'text-neutral-500' : 'text-neutral-800 font-medium'}`}>
                        {ing}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Instructions Column */}
            <div className="md:col-span-2">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 uppercase tracking-wider text-sm border-b border-neutral-200 pb-2 flex items-center gap-2">
                <ChefHat size={18} /> Step-by-Step Instructions
              </h3>
              <div className="space-y-5">
                {recipe.instructions.map((step, idx) => (
                  <div key={idx} className="flex gap-4 bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm border border-orange-200">
                      {idx + 1}
                    </div>
                    <p className="text-neutral-800 leading-relaxed text-[15px] pt-1">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

// --- CONTACT DETAILS ---
const ContactDetails = () => (
  <div className="max-w-3xl mx-auto py-16 px-4">
    <h2 className="text-3xl font-bold mb-8 text-neutral-900">Contact Us</h2>
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200 space-y-6">
      <p className="text-neutral-600 mb-4">Have a recipe suggestion or facing an issue? Reach out to us!</p>
      
      <div className="flex items-center gap-4 text-neutral-700 p-4 bg-neutral-50 rounded-lg border border-neutral-100">
        <Mail className="text-orange-500" />
        <div>
          <p className="font-bold">Email</p>
          <p>hello@simplechef.com</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-neutral-700 p-4 bg-neutral-50 rounded-lg border border-neutral-100">
        <MapPin className="text-orange-500" />
        <div>
          <p className="font-bold">Location</p>
          <p>Chennai, Tamil Nadu</p>
        </div>
      </div>
    </div>
  </div>
);

// --- FOOTER ---
const Footer = () => (
  <footer className="bg-neutral-900 text-neutral-400 py-8 mt-auto">
    <div className="max-w-5xl mx-auto px-4 text-center">
      <div className="flex items-center justify-center gap-2 font-bold text-white mb-2">
        <ChefHat size={20} className="text-orange-500"/> Simple Chef
      </div>
      <p className="text-sm">© {new Date().getFullYear()} Simple Chef Cooking App. All rights reserved.</p>
    </div>
  </footer>
);


// ==========================================
// 3. MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [ingredients, setIngredients] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [activeView, setActiveView] = useState('home'); // 'home' | 'contact'

  // Match Engine Logic
  const processedRecipes = useMemo(() => {
    return MOCK_RECIPES.map(recipe => {
      let matchCount = 0;
      const matchedIngredients = [];
      const missingIngredients = [];

      recipe.ingredients.forEach(recipeIng => {
        const isMatch = ingredients.some(userIng => recipeIng.toLowerCase().includes(userIng));
        if (isMatch) { 
          matchCount++; 
          matchedIngredients.push(recipeIng); 
        } else { 
          missingIngredients.push(recipeIng); 
        }
      });

      return {
        ...recipe, 
        matchCount, 
        totalIngredients: recipe.ingredients.length,
        matchedIngredients, 
        missingIngredients
      };
    }).sort((a, b) => {
      // Sort by highest matches first, then fewest missing ingredients
      if (b.matchCount !== a.matchCount) return b.matchCount - a.matchCount;
      return a.missingIngredients.length - b.missingIngredients.length;
    });
  }, [ingredients]);

  return (
    <div className="min-h-screen bg-neutral-50 font-sans flex flex-col selection:bg-orange-200">
      <Header activeView={activeView} setActiveView={setActiveView} />

      {activeView === 'home' ? (
        <main className="flex-grow">
          <Hero />
          <SearchBar ingredients={ingredients} setIngredients={setIngredients} />
          <RecipeList 
            recipes={processedRecipes} 
            ingredients={ingredients} 
            onRecipeClick={setSelectedRecipe} 
          />
        </main>
      ) : (
        <main className="flex-grow">
          <ContactDetails />
        </main>
      )}

      <Footer />
      
      <RecipeDetails 
        recipe={selectedRecipe} 
        onClose={() => setSelectedRecipe(null)} 
        ingredients={ingredients} 
      />
    </div>
  );
}