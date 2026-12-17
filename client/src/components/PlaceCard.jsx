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
    <Card.Root
      overflow="hidden"
      borderRadius="xl"
      boxShadow="xs"
      transition="box-shadow 0.2s, border-color 0.2s"
      _hover={{ boxShadow: "md", borderColor: "brand.border" }}
    >
      <Image
        src= {place.image}
        alt= {place.name ?? "Location image"}
        w="full"
        aspectRatio={16 / 10}
        objectFit="cover"
        onError={(e) => {
            e.currentTarget.src = '../assets/fallback.png';
        }}
      />
      <Card.Body gap="2">
        <Card.Title>{place.name}</Card.Title>
        <Text mb="2" textStyle="sm" color="fg.muted">
            {status.text}
        </Text>
        <Wrap gap="2">
            {place.tags.map((tag) => (
                <Badge key={tag} variant="subtle" colorPalette="brand" borderRadius="full" px="2.5">
                    {tag}
                </Badge>
            ))}
        </Wrap>
      </Card.Body>
      <Card.Footer gap="1">
        <Button variant="outline" size="sm" w="full">Details</Button>
      </Card.Footer>
    </Card.Root>
  )
};

export default PlaceCard;