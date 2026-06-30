chrome.runtime.onInstalled.addListener(() => {
	chrome.contextMenus.create({
		id: "ia",
		title: "IA",
		contexts: ["selection"],
	});

	chrome.contextMenus.create({
		id: "traducao",
		parentId: "ia",
		title: "Tradução",
		contexts: ["selection"],
	});

	chrome.contextMenus.create({
		id: "correcao",
		parentId: "ia",
		title: "Correção",
		contexts: ["selection"],
	});
});

// Injeta o loader na página
function showLoader(tabId) {
	chrome.scripting.executeScript({
		target: { tabId },
		func: () => {
			const loader = document.createElement("div");
			loader.id = "__ia_loader__";

			Object.assign(loader.style, {
				position: "fixed",
				top: "20px",
				right: "20px",
				background: "#333",
				color: "#fff",
				padding: "12px 20px",
				borderRadius: "8px",
				fontSize: "14px",
				zIndex: "2147483647",
				boxShadow: "0 4px 12px rgba(0,0,0,.3)",
				display: "flex",
				alignItems: "center",
				gap: "10px",
			});

			const spinner = document.createElement("span");
			spinner.textContent = "⏳";

			const label = document.createElement("span");
			label.textContent = "Consultando o mega brain...";

			loader.appendChild(spinner);
			loader.appendChild(label);
			document.body.appendChild(loader);
		},
	});
}

// Remove o loader da página
function hideLoader(tabId) {
	chrome.scripting.executeScript({
		target: { tabId },
		func: () => {
			document.getElementById("__ia_loader__")?.remove();
		},
	});
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
	if (!info.selectionText) return;

	let action;

	switch (info.menuItemId) {
		case "traducao":
			action = "traducao";
			break;

		case "correcao":
			action = "correcao";
			break;

		default:
			return;
	}

	showLoader(tab.id);

	try {
		const response = await fetch("http://100.109.171.119:3000/api/ai", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				action,
				text: info.selectionText,
			}),
		});

		const json = await response.json();

		hideLoader(tab.id);

		await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			args: [String(json.clipboard)],
			func: (text) => {
				navigator.clipboard.writeText(text);

				const toast = document.createElement("div");

				toast.textContent = "✅ Agora é só colar.";

				Object.assign(toast.style, {
					position: "fixed",
					top: "20px",
					right: "20px",
					background: "#333",
					color: "#fff",
					padding: "12px 20px",
					borderRadius: "8px",
					fontSize: "14px",
					zIndex: "2147483647",
					boxShadow: "0 4px 12px rgba(0,0,0,.3)",
				});

				document.body.appendChild(toast);

				setTimeout(() => toast.remove(), 2000);
			},
		});
	} catch (e) {
		hideLoader(tab.id);
		console.error("Falha:", e);
	}
});
