import React from "react";
import ReactDOM from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import "../styles/index.css";
import Home from "./components/Home";

let counter = 0;

const root = ReactDOM.createRoot(document.getElementById("root"));

setInterval(() => {
	root.render(<Home seconds={counter} />);
	counter++;
}, 1000);
