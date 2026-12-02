import Game from "./components/Game";
import { GameProvider } from "./game/GameContext";

function App() {
  return (
    <GameProvider>
      <Game />
    </GameProvider>
  );
}

export default App;
