import { useState } from "react";
import styled from "styled-components";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./App.css";

const Page = styled.div`
  min-height: 100vh;
  background-color: #947296;
  padding: 40px;
  font-family: Arial, sans-serif;
  color: white;
`;

const Page1 = styled.div`
  min-height: 100vh;
  background-color: #7ea7d1;
  padding: 40px;
  font-family: Arial, sans-serif;
  color: black;
`;

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Page>
        <h1>This is a styled component page (Page)
          <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>


        </h1>
      </Page>

      <Page1>
        <h1>This is a styled component page (Page1)
                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
        </h1>
      </Page1>
    </>
  );
}

export default App;
