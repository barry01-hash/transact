const form = document.getElementById("search-form");
const accountInput = document.getElementById("account-input");
const networkSelect = document.getElementById("network-select");
const demoButton = document.getElementById("demo-account");
const refreshButton = document.getElementById("refresh");
const txBody = document.getElementById("tx-body");
const message = document.getElementById("message");
const accountTitle = document.getElementById("account-title");
const accountMeta = document.getElementById("account-meta");
const networkLabel = document.getElementById("network-label");
const countLabel = document.getElementById("count-label");
const statusLabel = document.getElementById("status-label");
const rowTemplate = document.getElementById("row-template");

const demoAccount = "GA7QYNF7SOWQ3GLR2BGMZEHXAVIRZA4KVWLTJJFC7MGXUA74P7UJVSGZ";

const horizonUrls = {
  mainnet: "https://horizon.stellar.org",
  testnet: "https://horizon-testnet.stellar.org",
};

const state = {
  account: "",
  network: "mainnet",
};

function setStatus(text, tone = "info") {
  message.className = `message ${tone}`;
  message.textContent = text;
}

function setBusy(isBusy) {
  form.querySelector("button[type='submit']").disabled = isBusy;
  refreshButton.disabled = isBusy || !state.account;
  demoButton.disabled = isBusy;
  networkSelect.disabled = isBusy;
  accountInput.disabled = isBusy;
  statusLabel.textContent = isBusy ? "Loading" : "Ready";
}

function setNetwork(network) {
  state.network = network;
  networkLabel.textContent = network === "testnet" ? "Testnet" : "Mainnet";
  networkSelect.value = network;
}

function trimHash(value, front = 7, back = 7) {
  if (!value || value.length <= front + back + 3) return value || "-";
  return `${value.slice(0, front)}...${value.slice(-back)}`;
}

function formatCreatedAt(value) {
  if (!value) return "-";
  const date = new Date(value);
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function isValidStellarAccount(value) {
  return /^G[A-Z0-9]{55}$/.test(value);
}

function formatMemo(record) {
  if (!record.memo) return "-";
  return `${record.memo_type}: ${record.memo}`;
}

function clearRows() {
  txBody.innerHTML = `
    <tr class="empty-row">
      <td colspan="8">No transactions loaded yet. Search for an account to begin.</td>
    </tr>
  `;
}

function renderRows(records) {
  txBody.innerHTML = "";

  if (!records.length) {
    txBody.innerHTML = `
      <tr class="empty-row">
        <td colspan="8">No successful transactions were returned for this account.</td>
      </tr>
    `;
    countLabel.textContent = "0";
    return;
  }

  const fragment = document.createDocumentFragment();

  records.forEach((record) => {
    const row = rowTemplate.content.cloneNode(true);
    const badge = row.querySelector("[data-status]");

    row.querySelector("[data-created]").textContent = formatCreatedAt(record.created_at);
    row.querySelector("[data-hash]").textContent = trimHash(record.hash, 9, 9);
    row.querySelector("[data-source]").textContent = trimHash(record.source_account, 8, 8);
    row.querySelector("[data-ledger]").textContent =
      record.ledger?.toLocaleString?.() ?? record.ledger ?? "-";
    row.querySelector("[data-fee]").textContent = record.fee_charged ?? "-";
    row.querySelector("[data-ops]").textContent = record.operation_count ?? "-";
    row.querySelector("[data-memo]").textContent = formatMemo(record);

    badge.textContent = record.successful ? "Successful" : "Unknown";
    badge.classList.add(record.successful ? "success" : "pending");

    fragment.appendChild(row);
  });

  txBody.appendChild(fragment);
  countLabel.textContent = String(records.length);
}

async function loadTransactions(account, network) {
  const baseUrl = horizonUrls[network];
  const endpoint = `${baseUrl}/accounts/${encodeURIComponent(account)}/transactions?order=desc&limit=20`;

  setBusy(true);
  setStatus(`Loading transaction history from ${network}...`);
  accountTitle.textContent = "Loading account...";
  accountMeta.textContent = account;

  try {
    const response = await fetch(endpoint, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("That Stellar account could not be found on the selected network.");
      }

      throw new Error(`Horizon returned ${response.status}. Please try again.`);
    }

    const data = await response.json();
    const records = Array.isArray(data?._embedded?.records) ? data._embedded.records : [];

    state.account = account;
    accountTitle.textContent = trimHash(account, 8, 8);
    accountMeta.textContent = `${records.length} successful transaction${records.length === 1 ? "" : "s"} returned from ${network}.`;
    renderRows(records);
    setStatus("History loaded successfully.", "info");
    refreshButton.disabled = false;
  } catch (error) {
    clearRows();
    countLabel.textContent = "0";
    accountTitle.textContent = "No account loaded";
    accountMeta.textContent = "Enter a valid Stellar public account ID to view history.";
    setStatus(error instanceof Error ? error.message : "Unable to load transaction history.", "error");
  } finally {
    setBusy(false);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const account = accountInput.value.trim();
  const network = networkSelect.value;

  if (!account) {
    setStatus("Please enter a Stellar public account ID.", "error");
    return;
  }

  if (!isValidStellarAccount(account)) {
    setStatus("Please enter a valid Stellar public account ID that starts with G.", "error");
    return;
  }

  setNetwork(network);
  loadTransactions(account, network);
});

networkSelect.addEventListener("change", () => {
  setNetwork(networkSelect.value);
});

demoButton.addEventListener("click", () => {
  setNetwork("mainnet");
  accountInput.value = demoAccount;
  setStatus("Demo account loaded. Click Load history to fetch results.");
});

refreshButton.addEventListener("click", () => {
  if (!state.account) return;
  loadTransactions(state.account, state.network);
});

setNetwork(networkSelect.value);
clearRows();
