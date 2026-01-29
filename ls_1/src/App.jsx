import "./App.css";
import logo_geeks from './assets/logo_geeks.jpg';
import AlertLog from "./components/AlertLog/AlertLog";
import BgC from './components/BgC/BgC'
import MusicLog from "./components/MusicLog/MusicLog";

function App() {
  const my_name = 'Meka';

  const log_txt = () => {
    console.log(my_name);
  }

  return <>
    <div className="main_block">
      <button onClick={log_txt} className="main_btn">click me</button>
      <AlertLog/>
      <ul>
        <li>1</li>
        <li>2</li>
        <li>3</li>
      </ul>
      <img src={logo_geeks} alt="geeks" />
      <p>{my_name}</p>
      <MusicLog/>
      <BgC/>
    </div>
  </>;
}

export default App;
