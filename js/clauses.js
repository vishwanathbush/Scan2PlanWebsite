// Language for Your RFP: each COPY button puts its clause on the clipboard and says so, also to a screen reader.
document.querySelectorAll('.copy').forEach(function (button) {
  button.addEventListener('click', function () {
    var words = [].map.call(button.closest('div').querySelectorAll('.cp-body'), function (p) { return p.innerText.trim(); });
    navigator.clipboard.writeText(words.join('\n\n')).then(function () {
      button.textContent = 'COPIED';
      var said = document.getElementById('copied');
      said.textContent = '';
      setTimeout(function () { said.textContent = 'Copied'; }, 50);
    });
  });
});
