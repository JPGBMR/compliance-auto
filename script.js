(() => {
  const templates = {
    basic: [
      "Maintain system inventory",
      "Assign control owner",
      "Track review cadence",
      "Document exceptions"
    ],
    privacy: [
      "Map personal-data fields",
      "Define retention schedule",
      "Record user-rights process",
      "Confirm breach-notification workflow"
    ],
    audit: [
      "Store evidence index",
      "Track policy acknowledgements",
      "Verify access reviews",
      "Prepare control test samples"
    ]
  };

  const org = document.getElementById("org");
  const region = document.getElementById("region");
  const dataClass = document.getElementById("dataClass");
  const template = document.getElementById("template");
  const out = document.getElementById("out");
  const status = document.getElementById("status");

  function setStatus(msg, kind) {
    status.textContent = msg;
    status.className = `status ${kind}`;
  }

  function generate() {
    const orgName = (org.value || "").trim();
    if (!orgName) {
      setStatus("Organization is required.", "error");
      out.textContent = "";
      return;
    }

    const list = templates[template.value];
    if (!list) {
      setStatus("Invalid template selection.", "error");
      out.textContent = "";
      return;
    }

    const lines = [];
    lines.push(`# Compliance Artifact (${template.value})`);
    lines.push(`Org: ${orgName}`);
    lines.push(`Region: ${region.value}`);
    lines.push(`Data Class: ${dataClass.value}`);
    lines.push(`Generated At: 2026-02-24T00:00:00Z`);
    lines.push("");
    lines.push("Checklist:");
    list.forEach((item, i) => lines.push(`${i + 1}. [ ] ${item}`));
    lines.push("");
    lines.push("Disclaimer: This local PoC is not legal advice.");

    out.textContent = lines.join("\n");
    setStatus("Deterministic artifact generated.", "success");
  }

  document.getElementById("generate").addEventListener("click", generate);
})();
