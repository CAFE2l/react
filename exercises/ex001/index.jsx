export function MoodBoardItem({ color, image, description }) {
  return (
    <div className="mood-board-item" style={{ backgroundColor: color }}>
      <img className="mood-board-image" src={image} alt={description} />
      <h3 className="mood-board-text">{description}</h3>


    </div>
  )
}


export function MoodBoard() {
  return (
    <div>
    <h1 className="mood-board-heading">Destination Mood Board</h1>
    <div className="mood-board">
        <MoodBoardItem
          color="white"
          image="https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg"
          description="test"

        />
        <MoodBoardItem
          color="red"
          image="https://cdn.freecodecamp.org/curriculum/labs/grass.jpg"
          description="alfredo"

        />
        <MoodBoardItem
          color="orange"
          image="https://cdn.freecodecamp.org/curriculum/labs/ship.jpg"
          description="college"

        />
      </div>
    </div>
  );
}
