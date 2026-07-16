import { useState } from 'react';
import { places } from './data/places.js';
import PlaceCard from './components/PlaceCard.jsx';
import './App.css';

/**
 * Main application component.
 *
 * Renders a list of places using PlaceCard components.
 *
 * @returns {React.ReactElement} The application UI.
 */
function App() {
  return (
    <>
      {places.map((place) => (
        <PlaceCard key={place.id} place={place}></PlaceCard>
      ))}
    </>
  );
}

export default App;
