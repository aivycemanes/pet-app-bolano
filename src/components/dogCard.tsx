import type { Dog } from "../types/dogs";

interface DogCardProps {
  dog: Dog;
}

const DogCard = ({ dog }: DogCardProps) => {
  return (
    <article className="dog-card">
      <div className="dog-image-container">
        <img
          src={dog.image}
          alt={`${dog.breed} dog`}
          className="dog-image"
        />

        <span className="image-label">
          A Pawful of Discoveries.
        </span>
      </div>

      <div className="dog-information">
        <div>
          <span className="breed-label">
           BEHIND THE BREED
          </span>

          <h2>{dog.breed}</h2>

          <p>{dog.description}</p>
        </div>

        <span className="paw-mark">✿</span>
      </div>
    </article>
  );
};

export default DogCard;