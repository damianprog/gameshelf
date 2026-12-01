import { useState } from "react";
import "./App.css";
import Backlog from "./components/Backlog/Backlog";
import Button from "./components/Button/Button";
import Layout from "./components/Layout/Layout";
import Panel from "./components/Panel/Panel";
import StatusBadge from "./components/StatusBadge/StatusBadge";
import gamesData from "./temporaryData/games";
import AddGameForm from "./components/AddGameForm/AddGameForm";
import type { Game, NewGame } from "./types/models";

function App() {
  const [games, setGames] = useState(gamesData);

  const addGame = (newGame: NewGame): void => {
    const game: Game = {
      ...newGame,
      id: crypto.randomUUID(),
      dateAdded: new Date(),
    };

    setGames((prev) => [...prev, game]);
  };

  return (
    <>
      <Layout>
        <div className="container">
          <Panel
            title="Today's best deals"
            description="by discount"
            action={<Button variant="ghost">Action</Button>}
          >
            Panel children content
          </Panel>
          <Button className="addGameButton" variant="secondary" size="md">
            Add Game
          </Button>
          <Panel title="Badge statusu">
            <div className="statuses">
              <StatusBadge status="Planned"></StatusBadge>
              <StatusBadge status="Playing"></StatusBadge>
              <StatusBadge status="Finished"></StatusBadge>
              <StatusBadge status="Dropped"></StatusBadge>
            </div>
          </Panel>
          <Backlog games={games} />
          <Panel title="Add game">
            <AddGameForm onSubmit={addGame} />
          </Panel>
        </div>
      </Layout>
    </>
  );
}

export default App;
