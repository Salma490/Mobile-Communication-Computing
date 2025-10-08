import logo from './logo.svg';
import './App.css';
import FruitShowcase from './FruitShowcase';
import StatsBox from './StatsBox';
import ImageSlider from './ImageSlider';

function App() {
  const images=["/images/img1.jpg","/images/img2.jpg","/images/img3.jpg","/images/img4.jpg","/images/img5.jpg"];

  return (
    <div className='App'>
      <FruitShowcase/>
      <ImageSlider images={images} interval={4000}/>
      <StatsBox/>

    </div>
  
  );
}

export default App;