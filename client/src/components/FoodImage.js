import { useState } from 'react';

const FoodImage = ({ name, image, isVeg, size = 100 }) => {
  const [error, setError] = useState(false);

  const fallbackBg = isVeg
    ? 'linear-gradient(135deg, #E8F5E9, #A5D6A7)'
    : 'linear-gradient(135deg, #FFEBEE, #EF9A9A)';

  if (!image || error) {
    return (
      <div style={{
        width: size,
        height: size * 0.9,
        borderRadius: 14,
        background: fallbackBg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 2,
      }}>
        <span style={{ fontSize: size * 0.18, fontWeight: 800, color: isVeg ? '#2E7D32' : '#D32F2F', textAlign: 'center', padding: '0 6px', lineHeight: 1.2 }}>
          {name}
        </span>
      </div>
    );
  }

  return (
    <div style={{
      width: size,
      height: size * 0.9,
      borderRadius: 14,
      overflow: 'hidden',
      position: 'relative',
      background: '#F0F0F0',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    }}>
      <img
        src={image}
        alt={name}
        loading="lazy"
        onError={() => setError(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </div>
  );
};

export default FoodImage;
