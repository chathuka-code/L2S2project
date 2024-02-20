import React, { useState } from "react";
import TextField from "./components/TextField";
import Header from "./components/Header";
import { Container, Col, Row } from "react-bootstrap";
import "./scss/pages.scss";
import CreateReservationGroup from "./pages/CreateReservationGroup";
import ReservationGroupList from "./pages/ReservationGroupList";
import ManageReservationGroups from "./pages/ManageReservationGroups";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  //const [name, setName] = useState("name");
  return (
    <Container fluid>
      <Router>
        <Routes>
          <Route
            exact
            path="/createreservationgroup"
            element={<CreateReservationGroup />}
          />
          <Route
            exact
            path="/reservationgrouplist"
            element={<ReservationGroupList />}
          />
          <Route
            exact
            path="/managereservationgroups/:id"
            element={<ManageReservationGroups />}
          />
          <Route
            exact
            path="/managereservationgroups"
            element={<ManageReservationGroups />}
          />
        </Routes>
      </Router>
    </Container>
  );
}

export default App;
