import React from 'react';

const NutritionFacts = ({ htmlContent }) => {
  if (!htmlContent) return null;

  // Remove table/body tags but keep tr/td structure
  const cleanHtml = htmlContent
   // .replace(/<\/?table[^>]*>/g, '')
    //.replace(/<\/?tbody[^>]*>/g, '')
  //  .replace(/class="[^"]*"/g, '')
    .replace(/&nbsp;/g, ' ');

  return (
    <div className="nutrition-facts-table">
      <div dangerouslySetInnerHTML={{ __html: cleanHtml }} />
    </div>
  );
};

export default NutritionFacts;