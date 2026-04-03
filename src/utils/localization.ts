export const mapLocalizedFields = (item: any, lang: string) => {
  if (!item) return item;
  const suffix = lang === 'en' ? '' : `_${lang}`;
  const mapped = { ...item };
  
  const fieldsToLocalize = ['title', 'duration', 'location', 'locations', 'description', 'overview', 'itinerary', 'inclusions', 'exclusions', 'accommodations'];
  
  fieldsToLocalize.forEach(field => {
    if (mapped[`${field}${suffix}`] !== undefined && mapped[`${field}${suffix}`] !== null) {
      mapped[field] = mapped[`${field}${suffix}`];
    }
  });
  
  return mapped;
};
