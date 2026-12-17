import { useState } from "react";
import { Box, Button, Wrap } from "@chakra-ui/react";
import { CATEGORIES } from "../utils/tagCategories.js";

// How many tags to show before "Show more"
const COLLAPSED_COUNT = 8;

/**
 * Displays category and tag filtering controls.
 *
 * @param {Object} props
 * @param {string[]} props.tags - Tags to offer, most useful first.
 * @param {string[]} props.currTags - Selected tags.
 * @param {Function} props.setCurrTags
 * @param {Object | null} props.currCategory - Selected category, or null for all.
 * @param {Function} props.setCurrCategory
 *
 * @returns {React.ReactElement} The tag filter component.
 */
const TagFilter = ({ tags, currTags, setCurrTags, currCategory, setCurrCategory }) => {
  const [expanded, setExpanded] = useState(false);

  /**
   * Switches category and starts its tags fresh, so a tag that is
   * no longer on screen can't keep filtering the places.
   *
   * @param {Object | null} category - The category to show, or null for all.
   * @returns {void}
   */
  const selectCategory = (category) => {
    setCurrCategory(category);
    setCurrTags([]);
    setExpanded(false);
  };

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

  // Selected tags stay visible even when the list is collapsed
  const visibleTags = expanded
    ? tags
    : tags.filter((tag, index) => index < COLLAPSED_COUNT || currTags.includes(tag));
  const hiddenCount = tags.length - visibleTags.length;

  return (
    <Box mb="6">
      <Wrap gap="2" mb="4" role="group" aria-label="Categories">
        {[null, ...CATEGORIES].map((category) => {
          const Icon = category?.icon;
          const isSelected = category === currCategory;
          return (
            <Button
              key={category?.name ?? "All"}
              size={{ base: "sm", md: "md" }}
              borderRadius="lg"
              colorPalette="brand"
              variant={isSelected ? "solid" : "subtle"}
              aria-pressed={isSelected}
              onClick={() => selectCategory(category)}
            >
              {Icon && <Icon />}
              {category?.name ?? "All"}
            </Button>
          );
        })}
      </Wrap>

      <Wrap gap="2" role="group" aria-label="Tags">
        {visibleTags.map((tag) => (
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
        {(expanded || hiddenCount > 0) && (
          <Button
            size="sm"
            borderRadius="full"
            colorPalette="brand"
            variant="ghost"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show less" : `Show ${hiddenCount} more`}
          </Button>
        )}
      </Wrap>
    </Box>
  );
};

export default TagFilter;
