import { Button, Card, Image, Text, Badge, Wrap } from "@chakra-ui/react"
import { openStatus } from '../../../shared/openStatus.js'

/**
 * 
 * Displays a single location card.
 * 
 * Shows:
 * - location image
 * - name
 * - open status
 * - tags
 * 
 * @param {Object} props
 * @param {Object} props.place - Location data to be displayed.
 * 
 * @returns {React.ReactElement} A location card component.
 */
const PlaceCard = ({place}) => {
    const status = openStatus(place);
  return (
    <Card.Root borderColor="rgba(255,255,255,0.2)" maxW="xs" overflow="hidden">
      <Image
        src= {place.image}
        alt= {place.name ?? "Location image"}
        onError={(e) => {
            e.currentTarget.src = '../assets/fallback.png';
        }}
      />
      <Card.Body gap="2">
        <Card.Title>{place.name}</Card.Title>
        <Text mb="1" textStyle="sm" fontWeight="normal">
            {status.text}
        </Text>
        <Text textStyle="sm" fontWeight="medium">
            Tags
        </Text>
        <Wrap gap="2">
            {place.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                    {tag}
                </Badge>
            ))}
        </Wrap>
      </Card.Body>
      <Card.Footer gap="1">
        <Button variant="outline">Details</Button>
      </Card.Footer>
    </Card.Root>
  )
};

export default PlaceCard;