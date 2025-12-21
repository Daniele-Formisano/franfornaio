export default function Button() {
  return (
    <div>
      <button
        onClick={() => {
          console.log("Sono stato cliccato!");
        }}
      >
        Click me!
      </button>
    </div>
  );
}
