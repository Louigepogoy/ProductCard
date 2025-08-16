import ProductCard from './ProductCard';

const Product = () => {
  const cars = [
    {
      id: 1,
      image: 'https://tse1.mm.bing.net/th/id/OIP.hsFcmlGJVDURI4ZmZthjkQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
      name: 'Toyota Vios',
      price: '950,000',
      description: 'A reliable and fuel-efficient sedan.',
    },
    {
      id: 2,
      image: 'https://tse4.mm.bing.net/th/id/OIP.eiXyyBlHPMJ7prhEM_xUMwHaD4?rs=1&pid=ImgDetMain&o=7&rm=3',
      name: 'Ford Everest',
      price: '2,300,000',
      description: 'Spacious SUV perfect for long drives.',
    },
    {
      id: 3,
      image: 'https://tse2.mm.bing.net/th/id/OIP.pAbLsCrwIq-yV1tqfkB60wHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
      name: 'Isuzu D-Max',
      price: '1,450,000',
      description: 'Tough and dependable for any terrain.',
    },
    {
      id: 4,
      image: 'https://tse1.mm.bing.net/th/id/OIP.DFgSD_fIhWux21et-BTyLQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
      name: 'Mazda MX-5',
      price: '2,100,000',
      description: 'A stylish convertible built for performance.',
    },
    {
      id: 5,
      image: 'https://tse3.mm.bing.net/th/id/OIP.Lk7AZw71ToQEqyx0P1H5iQHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
      name: 'Tesla Model 3',
      price: '3,000,000',
      description: 'Electric sedan with cutting-edge technology.',
    },
    {
      id: 6,
      image: 'https://tse3.mm.bing.net/th/id/OIP.DN5qP98CncoMH_PNTP-YGAHaEL?rs=1&pid=ImgDetMain&o=7&rm=3',
      name: 'Toyota Hiace',
      price: '1,700,000',
      description: 'Spacious van suitable for family or business.',
    },
  ];

  const handleBuy = (carName) => {
    console.log(`You bought: ${carName}`);
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Available Cars</h1>
        <p style={styles.subtitle}>Choose your dream ride today.</p>
      </div>
      <div style={styles.container}>
        {cars.map((car) => (
          <ProductCard
            key={car.id}
            image={car.image}
            name={car.name}
            price={car.price}
            description={car.description}
            onBuy={handleBuy}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
    padding: '40px 20px',
    fontFamily: 'Arial, sans-serif',
    color: '#ffffff',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#cccccc',
  },
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
  },
};

export default Product;