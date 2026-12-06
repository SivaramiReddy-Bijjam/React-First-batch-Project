import "./Lotterry.css";
function Lotterry(props) {
    const { text,onclick } = props;
    return <button className="btn-primary" onClick={onclick}>{text}</button>
}

export default Lotterry;