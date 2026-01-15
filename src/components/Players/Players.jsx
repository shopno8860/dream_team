import { useEffect, useState } from "react";
import PlayerCard from "./../Player/PlayerCard";
import SelectedPlayerRow from "./../selectedPlayerRow/SelectedPlayerRow";

const MAX_PLAYERS = 6;

const Players = ({ coins, setCoins }) => {
  const [players, setPlayers] = useState([]);
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [activeTab, setActiveTab] = useState("available");

  useEffect(() => {
    fetch("/data/players.json")
      .then(res => res.json())
      .then(data => setPlayers(data));
  }, []);

  const handleSelectPlayer = (player) => {
    // Rule 4: max limit
    if (selectedPlayers.length >= MAX_PLAYERS) {
      alert("You can select maximum 6 players");
      return;
    }

    // prevent duplicate
    if (selectedPlayers.find(p => p.id === player.id)) return;

    // Rule 1: no coin
    if (coins < player.price) {
      alert("Not enough coin to select this player");
      return;
    }

    // Rule 2: deduct coin
    setCoins(prev => prev - player.price);

    // Rule 3: add player & switch tab
    setSelectedPlayers(prev => [...prev, player]);
    setActiveTab("selected");
  };

  const handleRemovePlayer = (id) => {
    const removed = selectedPlayers.find(p => p.id === id);

    // refund coin when removed (bonus UX)
    if (removed) {
      setCoins(prev => prev + removed.price);
    }

    setSelectedPlayers(prev =>
      prev.filter(p => p.id !== id)
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 my-16">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">
          {activeTab === "available"
            ? "Available Players"
            : `Selected Player (${selectedPlayers.length}/${MAX_PLAYERS})`}
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("available")}
            className={`btn btn-sm ${
              activeTab === "available"
                ? "btn-warning"
                : "btn-outline"
            }`}
          >
            Available
          </button>

          <button
            onClick={() => setActiveTab("selected")}
            className={`btn btn-sm ${
              activeTab === "selected"
                ? "btn-warning"
                : "btn-outline"
            }`}
          >
            Selected ({selectedPlayers.length})
          </button>
        </div>
      </div>

      {/* AVAILABLE */}
      {activeTab === "available" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {players.map(player => (
            <PlayerCard
              key={player.id}
              player={player}
              onSelect={handleSelectPlayer}
              isSelected={selectedPlayers.some(p => p.id === player.id)}
              coins={coins}
            />
          ))}
        </div>
      )}

      {/* SELECTED */}
      {activeTab === "selected" && (
        <div className="space-y-4">
          {selectedPlayers.map(player => (
            <SelectedPlayerRow
              key={player.id}
              player={player}
              onRemove={handleRemovePlayer}
            />
          ))}

          {selectedPlayers.length < MAX_PLAYERS && (
            <button
              onClick={() => setActiveTab("available")}
              className="btn btn-warning mt-6"
            >
              Add More Player
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default Players;
