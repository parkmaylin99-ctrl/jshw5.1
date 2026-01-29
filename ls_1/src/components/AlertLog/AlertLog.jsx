import './Term.css'

  const alert_txt = () => {
    alert('Hello')
  }

  const AlertLog = () => {
    return <>
    <button onClick={alert_txt}>alert</button>
    </>
  }

  export default AlertLog