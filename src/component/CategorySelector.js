import React from 'react'


export const categoryStyles = {
    'Read Emails': {backgroundColor: 'orange' },
    'Web Parsing': {backgroundColor: 'yellow'},
    'Send Emails': {backgroundColor: 'blue' , color: 'white'},
    default: {backgroundColor: ' rgb(8, 124, 116)'}
  };

export const CategorySelector = ({selectedCategory, onCategorySelect}) => {
  // const [selectedCategory, setSelectedCategory] = useState(null);

   const categories = ['Read Emails', 'Web Parsing', 'Send Emails'];

  return (
    <div>
{categories.map((category) => (
  <button
    key={category}
    type="button"
    className={`tag ${selectedCategory.includes(category) ? 'selected' : ''}`}
    onClick={() => onCategorySelect(category)}
    style={
      selectedCategory.includes(category)
        ? categoryStyles[category]
        : categoryStyles.default
    }
  >
    {category}
  </button>
))}
    </div>
  );
};
