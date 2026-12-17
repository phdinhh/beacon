import { Wrap, Button } from "@chakra-ui/react";

/**
 * Displays tag filtering controls.
 *
 * @returns {React.ReactElement} The tag filter component.
 */
const TagFilter = ({ tags, currTags, setCurrTags }) => {
  /**
   * Toggles a tag in the current selected tags list.
   *
   * Adds the tag if it is not currently selected.
   * Removes the tag if it is already selected.
   *
   * @param {string} tag - The tag to add or remove from the selection.
   * @returns {void}
   */
  const toggleTag = (tag) => 
  {
    const newTags = currTags.includes(tag) 
    ? currTags.filter(curr => curr !== tag) 
    : [...currTags, tag];
    setCurrTags(newTags);
  };
  
  return (
    <Wrap 
      gap="2" 
      mb="6"
      // One swipeable row on phones, so the tags don't push the places off screen
      flexWrap={{ base: "nowrap", md: "wrap" }}
      overflowX={{ base: "auto", md: "visible" }}
      pb={{ base: "2", md: "0" }}>
      {tags.map((tag) => (
        <Button 
          size="sm"
          borderRadius="full"
          colorPalette="brand"
          aria-pressed={currTags.includes(tag)}
          variant = {currTags.includes(tag) ? "solid" : "outline"}
          key={tag} 
          onClick={() => toggleTag(tag)}>
          {tag}
        </Button>
      ))}
    </Wrap>
  );
};

export default TagFilter;