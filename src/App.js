import AboutUs from "./AboutUs";
import "./App.css";
import "./Member.css";
import MembersList from "./memberlist/MembersList";
import Section from "./section/Section";

function App() {
  return (
    <div>
      <h1 className="headingStyle">First Batch is Best Batch!</h1>
      <div className="center-screen">
        <Section title="About Us">
          {/* <p>We are a group of passionate individuals committed to delivering high-quality solutions and making a positive impact in our community.</p> */}
      <AboutUs />
      </Section>
        <Section title="Members">
      <MembersList />
      </Section>
      </div>
    </div>
  );
}

export default App;
