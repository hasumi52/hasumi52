import { useGameStore } from './store/gameStore';
import MenuScreen from './components/menu/MenuScreen';
import GameScreen from './components/game/GameScreen';
import ShopScreen from './components/shop/ShopScreen';
import GameOverScreen from './components/menu/GameOverScreen';
import VictoryScreen from './components/menu/VictoryScreen';

function App() {
  const phase = useGameStore((state) => state.phase);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
      {phase === 'menu' && <MenuScreen />}
      {phase === 'blind' && <GameScreen />}
      {phase === 'shop' && <ShopScreen />}
      {phase === 'gameover' && <GameOverScreen />}
      {phase === 'victory' && <VictoryScreen />}
    </div>
  );
}

export default App;
