import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';

function App() {
  return (
    <>
      <Player />
      <div id='challenges'>
        <TimerChallenge title='Easy' targetTime={2} />
        <TimerChallenge title='not easy' targetTime={5} />
        <TimerChallenge title='tough' targetTime={30} />
        <TimerChallenge title='for pros' targetTime={50} />
      </div>
    </>
  );
}

export default App;
