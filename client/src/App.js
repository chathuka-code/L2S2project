import React from "react";

import { Container } from "react-bootstrap";
import "./scss/pages.scss";
import CreateReservationGroup from "./pages/CreateReservationGroup";
import ReservationGroupList from "./pages/ReservationGroupList";
import ManageReservationGroups from "./pages/ManageReservationGroups";
import CreateReservationItem from "./pages/CreateReservationItem";
import ReservationItemList from "./pages/ReservationItemList";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

function App() {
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
            path="/"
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
          <Route
            exact
            path="/createreservationitem"
            element={<CreateReservationItem />}
          />
          {/* ReservationItemList */}
        <Route
            exact
            path="/ReservationItemList"
            element={<ReservationItemList />}
          />
          {/* ReservationItemList */}
        </Routes>
      </Router>
      <ToastContainer />
    </Container>
  );
}

export default App;
