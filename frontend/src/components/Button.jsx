export default function Button() {
  return (
    <div className="flex items-center">
      <button
        className="bg-green-400 border-2 border-green-600 px-4 py-2 rounded hover:bg-green-800 hover:text-white transition-all hover:scale-110"
        onClick={() => {
          console.log("Sono stato cliccato!");
        }}
      >
        Click me!
      </button>
    </div>
  );
}
