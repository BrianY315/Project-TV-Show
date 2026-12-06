const EPISODES_API_URL = "https://api.tvmaze.com/shows/82/episodes";

function renderStatusMessage(rootElem, message, isError = false) {
	rootElem.replaceChildren();

	const status = document.createElement("p");
	status.className = isError
		? "status-message error-message"
		: "status-message loading-message";
	status.setAttribute("role", isError ? "alert" : "status");
	status.textContent = message;

	rootElem.append(status);
}

async function fetchEpisodes() {
	const response = await fetch(EPISODES_API_URL);
	if (!response.ok) {
		throw new Error(`HTTP error ${response.status}`);
	}
	return response.json();
}
