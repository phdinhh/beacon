import { useState, useEffect } from 'react';
import TagFilter from './components/TagFilter.jsx';
import NavBar from './components/NavBar.jsx'
import PlaceCard from './components/PlaceCard.jsx';
import AskBeacon from './components/AskBeacon.jsx';
import { Container, HStack, SimpleGrid, Spinner, Text } from "@chakra-ui/react";
import './App.css';

/**
 * Main application component.
 *
 * Renders a list of places using PlaceCard components.
 *
 * @returns {React.ReactElement} The application UI.
 */
function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [placesData, setPlacesData] = useState([]);
  const [currTags, setCurrTags] = useState([]);
  // Used to trigger rerenders so time-based data (open status) stays current
  const [currTime, setCurrTime] = useState(new Date());

  useEffect(() => {
    const getPlaces = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/places");
        
        if (!response.ok) {
          throw new Error("Failed to fetch places");
        }
        
        const data = await response.json();
        setPlacesData(data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    getPlaces();
  }, []);

  // Gets all the tags and flattens them into an array and remove duplicates
  const allTags = placesData.flatMap((place) => (place.tags));
  const tags = [...new Set(allTags)];

  // Update time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrTime(new Date());
    }, 60000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  // Determine which places to display.
  // If no tags are selected, show every place.
  // Otherwise, keep only the places that contain every selected tag
  const placesToShow = 
    currTags.length === 0 
      ? placesData 
      : placesData.filter((place) => 
        currTags.every(tag => place.tags.includes(tag)));

  let content;
  if (loading) {
    content = (
      <HStack justify="center" py="16" color="fg.muted">
        <Spinner size="sm" />
        <Text>Loading...</Text>
      </HStack>
    );
  } else if (error) {
    content = <Text py="16" textAlign="center" color="fg.error">{error}</Text>;
  } else if (placesToShow.length === 0) {
    content = <Text py="16" textAlign="center" color="fg.muted">No places match those tags.</Text>;
  } else {
    content = (
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap="6">
        {placesToShow.map((place) => (
          <PlaceCard 
            key={place.id} 
            place={place}></PlaceCard>
        ))}
      </SimpleGrid>
    );
  }

  return (
    <>
      <NavBar></NavBar>
      <Container maxW="5xl" pb="12">
        <AskBeacon></AskBeacon>
        <TagFilter tags={tags} 
          currTags={currTags} 
          setCurrTags={setCurrTags}></TagFilter>
        {content}
      </Container>
    </>
  );
}

export default App;
