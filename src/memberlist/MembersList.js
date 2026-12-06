import { useState } from "react";
import Lotterry from "../footer/Lotterry";
import { Member } from "../Member";
import "./MembersList.css";
import Confetti from "react-confetti";
      const people = [
        { name: "Shiva Ram", location: "Darsi, India" },
        { name: "Ramanji", location: "White Field, India" },
        { name: "Rajesh", location: "RayaPadu, India" },
        { name: "RamaKrishna", location: "Dondakayala Padu, India" },
        { name: "HariKrishna", location: "DaaramVari Palem, India" },
        { name: "Ramesh", location: "Darsi, India" },
        { name: "Charan", location: "Hyderabad, India" },
        { name: "Charan Tej", location: "Gandhi Nagar, India" },
        { name: "Krishna Charan", location: "Gachibowli, India" },
        { name: "Charan Raj", location: "Hyderabad, India" },
        { name: "Charan Nayudu", location: "AECS Layout, India" },
        { name: "Charan Reddy", location: "BEML Layout, India" },
        { name: "Lakshmi", location: "Kerala, India" },
        { name: "Lakshmi Priya", location: "Aluru, India" },
        { name: "Rama Lakshmi", location: "Marathahalli, India" },
        { name: "Laksh", location: "Adoni, India" },
        { name: "Lakshmi Narashimha", location: "Pune, India" },
        { name: "Lakshmi Devi", location: "Tirupathi, India" },
        { name: "Ramanji", location: "Kerala, India" },
        { name: "Ramanjineyulu", location: "Guntur, India" },
        { name: "Anji", location: "Gunti Ganga, India" },
        { name: "Adi Reddy", location: "Govaradhani Puram, India" },
        { name: "Aravindh", location: "Gannavaram, India" },
        { name: "Manikanta", location: "Guntur, India" },
        { name: "Maruthi", location: "Beemavaram, India" },
        { name: "Surya", location: "Bengal, India" },
        { name: "Naga Sai", location: "Bangalore, India" },
        { name: "Jaya Sudha", location: "Odisa, India" },
        { name: "Sripathi", location: "Ongole, India" },
        { name: "Srinivasulu", location: "Yeluru, India" },
        { name: "SomeSwaraRao", location: "Adhanki, India" },
        { name: "Raja di Great", location: "Podili, India" },
        { name: "Maruthi Raj", location: "Amaravathi, India" },
    ];
function MembersList() {
    const [isLoading, setLoading] = useState(false);
    const [showCelebration, setShowCelebration] = useState(false);
    const [luckyWinner, setLuckyWinner] = useState("");
    function getRandomMember() {
        setLoading(true);
        setLuckyWinner("");
        setShowCelebration(false);
        const randomMember = Math.floor(Math.random() * people.length);
        // console.log(people[randomMember].name);
        const person = people[randomMember];
        const winnerMessage = `${person.name} from ${person.location} is the lucky winner!`;
        setTimeout(() => {
            setLuckyWinner(winnerMessage);
            setLoading(false);
            setShowCelebration(true);
        }, 3000);
    }
    return ( 
    <>
    {showCelebration && <Confetti numberOfPieces={1000} wind={0.1}/>}
    <div className ="members-container">
      {people.map((member, index)=> {
        return <Member key={index} name={member.name} location={member.location} />
      })}
      </div>
    <div className="button-Flex">
        <h3>{isLoading && "Loading..."}</h3>
        <h2>{luckyWinner}</h2>
      <Lotterry text="Lucky Draw" onclick={getRandomMember} />
      </div>
      </>
     );
}

export default MembersList;