// The downloads: where each file is, and where the email addresses go.

// The address that saves each request: a script that adds a row to Scan2Plan's private Google Sheet.
// Anyone can read this address, so the script must only add rows. This is the only place to set it.
window.GATE_ENDPOINT = "https://script.google.com/macros/s/AKfycbx7tXOUDqaVcMV3sSp_uw8VnMo7Ovu8gJPvpjgYxr5ILFm4Sa7oJNPePuam5LyIc-jBZQ/exec";

window.GATE_URL = {
  "Client Guide": "https://drive.google.com/file/d/1Ueu-2bzmgpZJOi-vavlA-NVW_-leXC9N/view?usp=sharing",
  "Vendor Pack": "https://drive.google.com/file/d/19s2GwJW-quspM8mIqJ4HRyGZvFh_f9ue/view?usp=sharing",
  "Scan2Plan BIM Standards": "https://drive.google.com/file/d/16oeTaaGFv5n_MbPy7mzGoPHOUnctQ2I_/view?usp=sharing",
  "The Castle · Revit": "https://drive.google.com/drive/folders/1vN5fwD83R57YEyo70y-rLGjFqMgN9gg3?usp=sharing",
  "The Castle · AutoCAD": "https://drive.google.com/drive/folders/1ul_hDFib8FuAZa_XTdkcQLvUpzk24gPJ?usp=sharing",
  "The Castle · PDF": "https://drive.google.com/drive/folders/1BnMJ5if4qZvBaGmlhKmaVXux2SoeMIA6?usp=sharing",
  "The Castle · LoD 200 · Revit": "https://drive.google.com/file/d/1hx8rDVknTe8TlKinp1gBm6oI2IbDNPLp/view?usp=sharing",
  "The Castle · LoD 300 · Revit": "https://drive.google.com/file/d/1KB7o5D2Ck-ccgY-I8EfXaO0EcBGOyuyd/view?usp=sharing",
  "The Castle · LoD 350 · Revit": "https://drive.google.com/file/d/1E_BFV3_nEH-fT-e6qO8P9y6_oLMYx6XH/view?usp=sharing",
  "The Castle · LoD 200 · AutoCAD": "https://drive.google.com/file/d/15H-se9DfBFtfmOY3HKcV_fHLLTsUPVrf/view?usp=sharing",
  "The Castle · LoD 300 · AutoCAD": "https://drive.google.com/file/d/1VwAnHVNFCOr7pOtcB6Xhkt_DCtYxOmZ3/view?usp=sharing",
  "The Castle · LoD 350 · AutoCAD": "https://drive.google.com/file/d/1mTJ_o4XxH92cLHZt_R57abjk68TalRpA/view?usp=sharing",
  "The Castle · LoD 200 · PDF": "https://drive.google.com/file/d/10pQpTTd9IqU7VpGuBV0iXjWwMNH9hS6X/view?usp=sharing",
  "The Castle · LoD 300 · PDF": "https://drive.google.com/file/d/1lCnbwvP_41gn81qtN0gE8lDnA_owrDmm/view?usp=sharing",
  "The Castle · LoD 350 · PDF": "https://drive.google.com/file/d/11q4fUdjgI9wBlhYjaTI8e3vQJLcTL4Nq/view?usp=sharing",
  "Farm Estate · LoD 200 · Revit": "https://drive.google.com/file/d/1P3Z2OHOB-HW99_4D3RIrqzmJIkxgbxyi/view?usp=sharing",
  "Farm Estate · LoD 300 · Revit": "https://drive.google.com/file/d/18c70klXvJNjlto9qT9hsxZ3VYNacB10c/view?usp=sharing",
  "Farm Estate · LoD 350 · Revit": "https://drive.google.com/file/d/1nfeyn1flpgFkHZBuywqeXQeEVDMP1Syg/view?usp=sharing",
  "Farm Estate · LoD 200 · AutoCAD": "https://drive.google.com/file/d/135U9p886JRZ4zERl3oAp2oF87LLtp0O8/view?usp=sharing",
  "Farm Estate · LoD 300 · AutoCAD": "https://drive.google.com/file/d/1zC79me1XvvirjCN14pSQn349tE2FOBbW/view?usp=sharing",
  "Farm Estate · LoD 350 · AutoCAD": "https://drive.google.com/file/d/1VI6iWcG9YoE9EbOe5YPrWLx8SKEqSTgc/view?usp=sharing",
  "Farm Estate · LoD 200 · PDF": "https://drive.google.com/file/d/1hisIsLXpVBMQsndslveiQuJhu5JU0xSp/view?usp=sharing",
  "Farm Estate · LoD 300 · PDF": "https://drive.google.com/file/d/1R_P13bZLFxPODh2CavaI5VY9c6LkYCAD/view?usp=sharing",
  "Farm Estate · LoD 350 · PDF": "https://drive.google.com/file/d/1Ygu3EcunyRPcH4Qnn-8xsER7KjyJfRjm/view?usp=sharing"
};

function gateCapture(file, email) {
  if (!window.GATE_ENDPOINT) return;
  fetch(window.GATE_ENDPOINT, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ file: file, email: email, page: location.pathname })
  }).catch(function () {});
}

// The pop-up on Assurance and the spec pages.
(function () {
  var gate = document.getElementById('gate');
  if (!gate) return;
  var title = document.getElementById('gate-t');
  var note = document.getElementById('gate-p');
  var closing = null;

  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-gate]');
    if (!link) return;
    e.preventDefault();
    clearTimeout(closing);
    title.textContent = link.getAttribute('data-gate');
    note.textContent = window.GATE_URL[title.textContent]
      ? 'Tell us where to send it.'
      : 'Not on the site yet. Tell us where to send it.';
    gate.showModal();
  });
  gate.querySelector('.x').addEventListener('click', function () { gate.close(); });
  gate.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var file = title.textContent;
    var email = document.getElementById('gate-e').value;
    var url = window.GATE_URL[file];
    gateCapture(file, email);
    if (url) {
      window.open(url, '_blank', 'noopener');
      note.textContent = 'Opening ' + file + ' in a new tab.';
      closing = setTimeout(function () { gate.close(); }, 1500);
    } else {
      note.textContent = 'Noted. We will send ' + file + ' to ' + email + '.';
    }
  });
})();
