import { createContext, useContext, useState, useEffect } from 'react';

const FoodPrefContext = createContext();

export const useFoodPref = () => useContext(FoodPrefContext);

export const FoodPrefProvider = ({ children }) => {
  // 'all' | 'veg' | 'nonveg'
  const [foodPref, setFoodPref] = useState(() => {
    return localStorage.getItem('swiq_food_pref') || 'all';
  });

  useEffect(() => {
    localStorage.setItem('swiq_food_pref', foodPref);
    // Apply theme to root element
    if (foodPref === 'nonveg') {
      document.documentElement.setAttribute('data-theme', 'nonveg');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [foodPref]);

  const togglePref = (pref) => {
    setFoodPref(prev => prev === pref ? 'all' : pref);
  };

  return (
    <FoodPrefContext.Provider value={{ foodPref, setFoodPref, togglePref }}>
      {children}
    </FoodPrefContext.Provider>
  );
};
