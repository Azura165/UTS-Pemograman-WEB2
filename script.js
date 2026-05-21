function kirimPesan(event) {
  event.preventDefault();

  var nama = document.getElementById('nama').value;
  var email = document.getElementById('email').value;
  var judul = document.getElementById('judul').value;
  var pesan = document.getElementById('pesan').value;

  if (nama == '' || email == '' || judul == '' || pesan == '') {
    alert('Semua field harus diisi!');
    return;
  }

  document.getElementById('formKontak').reset();
  document.getElementById('notif-sukses').style.display = 'block';

  setTimeout(function() {
    document.getElementById('notif-sukses').style.display = 'none';
  }, 3000);
}
