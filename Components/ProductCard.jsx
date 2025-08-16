


const ProductCard = ({ image, name, price, description, onBuy }) => {
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.image} />
      <h2 style={styles.name}>{name}</h2>
      <p style={styles.price}>₱{price}</p>
      <p style={styles.description}>{description}</p>
      <button onClick={() => onBuy(name)} style={styles.button}>Buy Now</button>
    </div>
  );
};

const styles = {

  backgroundColor: '#f3f3f5ff',
  card: {
    borderRadius: '16px',
    padding: '16px',
    width: '250px',
    textAlign: 'center',
    boxShadow: '0 8px 16px rgba(0,0,0,0.25)',
    background: 'linear-gradient(135deg, #2a2a40, #1e1e2f)', 
    color: '#f0f0f0',
    transition: 'transform 0.2s ease, box-shadow 0.3s ease',
  },
  image: {
    width: '100%',
    height: '160px',
    objectFit: 'cover',
    objectPosition: 'center',
    borderRadius: '12px',
    marginBottom: '12px',
    border: '2px solid #00d1ff',
  },
  name: {
    fontSize: '1.2rem',
    color: '#00d1ff',
    margin: '8px 0',
  },
  price: {
    color: '#ffd700',
    fontWeight: 'bold',
    margin: '6px 0',
  },
  description: {
    fontSize: '0.9rem',
    color: '#cfcfcf',
    marginBottom: '12px',
  },
  button: {
    padding: '10px 16px',
    backgroundColor: '#00d1ff',
    color: '#1e1e2f',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  }
};

export default ProductCard;