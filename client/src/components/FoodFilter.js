import { useFoodPref } from '../context/FoodPrefContext';

const FoodFilter = () => {
  const { foodPref, togglePref } = useFoodPref();

  return (
    <div className="food-filter">
      <button
        className={`filter-btn ${foodPref === 'veg' ? 'active-veg' : ''}`}
        onClick={() => togglePref('veg')}
      >
        <span className="filter-dot" style={{ color: 'var(--veg)' }} />
        Veg
      </button>
      <button
        className={`filter-btn ${foodPref === 'nonveg' ? 'active-nonveg' : ''}`}
        onClick={() => togglePref('nonveg')}
      >
        <span className="filter-dot" style={{ color: 'var(--nonveg)' }} />
        Non-Veg
      </button>
    </div>
  );
};

export default FoodFilter;
