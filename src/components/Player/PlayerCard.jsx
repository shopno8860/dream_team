const PlayerCard = ({ player, onSelect, isSelected }) => {
  return (
    <div className="border rounded-2xl p-4 bg-white shadow-sm">

      {/* image */}
      <div className="h-44 bg-gray-100 rounded-xl overflow-hidden mb-4">
        <img
          src={player.image}
          alt={player.name}
          className="w-full h-full object-contain"
        />
      </div>

      <h3 className="font-semibold text-lg">{player.name}</h3>
      <p className="text-sm text-gray-500 mb-2">
        {player.country} • {player.role}
      </p>

      <div className="flex justify-between text-sm mb-2">
        <span>Price</span>
        <span>${player.price.toLocaleString()}</span>
      </div>

      <button
        onClick={() => onSelect(player)}
        disabled={isSelected}
        className={`mt-4 w-full py-2 rounded-xl text-sm font-medium
          ${
            isSelected
              ? "bg-gray-300 text-gray-600"
              : "border hover:bg-black hover:text-white"
          }
        `}
      >
        {isSelected ? "Selected" : "Choose Player"}
      </button>
    </div>
  );
};

export default PlayerCard;
