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
      // border="1px solid rgba(255,255,255,0.2)"
      gap="2" 
      p="2" 
      mb="3">
      {tags.map((tag) => (
        <Button 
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