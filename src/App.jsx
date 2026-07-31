import { useState } from 'react';
import { places } from './data/places.js';
import NavBar from './components/NavBar.jsx'
import PlaceCard from './components/PlaceCard.jsx';
import { Wrap } from "@chakra-ui/react";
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
      <NavBar></NavBar>
      <Wrap gap="4">
        {places.map((place) => (
          <PlaceCard key={place.id} place={place}></PlaceCard>
        ))}
      </Wrap>
    </>
  );
}

export default App;
