import React from "react";
import SecondsCounter from "./SecondsCounter";

const Home = ({ seconds }) => {
	return <SecondsCounter seconds={seconds} />;
};

export default Home;