import { Flex, Text } from "@chakra-ui/react"

/**
 * Displays the main navigation bar.
 *
 * Shows:
 * - application name
 *
 * @returns {React.ReactElement} The navigation bar component.
 */
const NavBar = () => {
  return (
    <Flex 
      position="sticky" 
      top="0" 
      h="12" 
      bg="rgba(20, 30, 80, 0.75)"
      backdropFilter="blur(8px)"
      borderBottom="1px solid"
      borderColor="rgba(255,255,255,0.2)"
      align="center" 
      justify="center"
      zIndex="10"
      mb="3"
    >
      <Text 
        fontSize="xl" 
        fontWeight="bold"
        letterSpacing="wide"  
        color="gray.100"
      >beacon</Text>
    </Flex>
  )
};

export default NavBar;