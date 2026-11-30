//You can edit ALL of the code here
function setup() {
	const allEpisodes = getAllEpisodes();
	makePageForEpisodes(allEpisodes);
}

function formatEpisodeCode(season, episodeNumber) {
	const paddedSeason = String(season).padStart(2, "0");
	const paddedEpisode = String(episodeNumber).padStart(2, "0");
	return `S${paddedSeason}E${paddedEpisode}`;
}

function getPlainSummary(summaryHtml) {
	if (!summaryHtml) {
		return "No summary available.";
	}
	const container = document.createElement("div");
	container.innerHTML = summaryHtml;
	return (container.textContent || "").trim();
}

function createEpisodeCard(episode) {
	const card = document.createElement("article");
	card.className = "episode-card";

	const code = formatEpisodeCode(episode.season, episode.number);

	const heading = document.createElement("h2");
	heading.textContent = `${episode.name} - ${code}`;

	const meta = document.createElement("p");
	meta.className = "episode-meta";
	meta.textContent = `Season ${episode.season}, Episode ${episode.number} (${code})`;

	const summary = document.createElement("p");
	summary.className = "episode-summary";
	summary.textContent = getPlainSummary(episode.summary);

	card.append(heading, meta);

	if (episode.image && episode.image.medium) {
		const img = document.createElement("img");
		img.src = episode.image.medium;
		img.alt = `${episode.name} (${code})`;
		card.append(img);
	}

	card.append(summary);
	return card;
}

function createAttributionFooter() {
	const footer = document.createElement("footer");
	footer.className = "attribution-footer";

	const text = document.createElement("p");
	text.append("Data originally came from ");

	const link = document.createElement("a");
	link.href = "https://www.tvmaze.com/";
	link.textContent = "TVMaze.com";
	link.target = "_blank";
	link.rel = "noopener noreferrer";

	text.append(link, ".");
	footer.append(text);
	return footer;
}

function makePageForEpisodes(episodeList) {
	const rootElem = document.getElementById("root");
	rootElem.replaceChildren();

	const header = document.createElement("header");
	const title = document.createElement("h1");
	title.textContent = "TV Show Episodes";

	const count = document.createElement("p");
	count.textContent = `Displaying ${episodeList.length} episode(s)`;
	header.append(title, count);

	const episodesList = document.createElement("section");
	episodesList.className = "episodes-list";
	episodesList.setAttribute("aria-label", "Episodes");

	for (const episode of episodeList) {
		episodesList.append(createEpisodeCard(episode));
	}

	rootElem.append(header, episodesList, createAttributionFooter());
}

window.onload = setup;
