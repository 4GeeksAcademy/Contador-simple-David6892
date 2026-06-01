import React from "react";

const SecondsCounter = ({ seconds }) => {
	const digits = seconds.toString().padStart(6, "0").split("");

	return (
		<div className="container-fluid bg-black py-4 d-flex justify-content-center">
			<div className="d-flex">

				
				<div className="bg-dark text-white mx-1 px-4 py-3 rounded fs-1">
					<i className="far fa-clock"></i>
				</div>

				
				{digits.map((digit, i) => (
					<div
						key={i}
						className="bg-dark text-white mx-1 px-4 py-3 rounded fs-1"
					>
						{digit}
					</div>
				))}

			</div>
		</div>
	);
};

export default SecondsCounter;