const breedDescriptions: Record<string, string> = {
  affenpinscher:
    "A small, confident companion with a playful personality and a distinctive appearance.",

  beagle:
    "A cheerful and curious dog known for its wonderful sense of smell.",

  boxer:
    "An energetic and affectionate dog with a playful personality.",

  bulldog:
    "A gentle and easygoing companion with a recognizable appearance.",

  chihuahua:
    "A tiny companion with a big personality and an alert nature.",

  dachshund:
    "A curious little dog recognized by its long body and short legs.",

  dalmatian:
    "A lively dog famous for its beautiful spotted coat.",

  doberman:
    "An intelligent and alert dog known for its loyalty.",

  husky:
    "An adventurous dog with a thick coat and striking appearance.",

  labrador:
    "A friendly and outgoing companion known for its gentle temperament.",

  poodle:
    "An intelligent and graceful dog with a distinctive curly coat.",

  pug:
    "A charming little companion with a playful and affectionate personality.",

  retriever:
    "A friendly and intelligent dog that enjoys companionship.",

  rottweiler:
    "A confident and loyal dog with a strong appearance.",

  shiba:
    "An independent and curious dog with a fox-like appearance.",

  shihtzu:
    "A sweet companion dog known for its long coat and friendly nature.",

  terrier:
    "A lively and curious group of dogs known for their energetic personalities."
};

export const getBreedDescription = (breed: string): string => {
  const normalized = breed.toLowerCase().replaceAll("-", " ").trim();

  const matchingBreed = Object.keys(breedDescriptions).find((key) =>
    normalized.includes(key)
  );

  return matchingBreed
    ? breedDescriptions[matchingBreed]
    : "Every breed has its own charm. Discover this dog's unique appearance and personality.";
};