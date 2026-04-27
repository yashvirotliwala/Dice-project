import "./Dice.css";

const Dice = ({ value }) => {
  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
      
      {value === 1 && (
        <div className="box">
          <div className="dot"></div>
        </div>
      )}

      {value === 2 && (
        <div className="box">
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      )}

      {value === 3 && (
        <div className="box">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      )}

      {value === 4 && (
        <div className="box">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      )}

      {value === 5 && (
        <div className="box">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      )}

      {value === 6 && (
        <div className="box">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      )}

    </div>
  )
}

export default Dice