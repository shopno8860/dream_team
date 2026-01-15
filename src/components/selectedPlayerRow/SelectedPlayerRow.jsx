import { Trash2 } from "lucide-react";

const SelectedPlayerRow = ({ player, onRemove }) => {
  return (
    <div className="flex items-center justify-between border rounded-xl p-4 bg-white">

      {/* LEFT */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-gray-200 rounded-lg overflow-hidden">
          <img
            src={player.image}
            alt={player.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/100x100?text=No+Image";
            }}
          />
        </div>

        <div>
          <h4 className="font-semibold">{player.name}</h4>
          <p className="text-sm text-gray-500">
            {player.role}
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <button
        onClick={() => onRemove(player.id)}
        className="text-red-500 hover:text-red-700"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default SelectedPlayerRow;
