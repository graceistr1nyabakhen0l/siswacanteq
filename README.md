CRUD Siswa Sederhana (Tanpa Database)

Proyek ini adalah implementasi CRUD (Create, Read, Update, Delete) data siswa menggunakan Express.js tanpa database. Data siswa disimpan dalam array di memori. API ini dapat diuji menggunakan Postman.

👤 Identitas
Nama: Graciella Zahra Angelia
Kelas: XI RPL 1

🗂️ Struktur Data
Setiap siswa memiliki struktur data berikut:

{ "nisn": string, "nama": string, "alamat": string, "umur": number }

✨ Fitur Utama
Method	Endpoint	Deskripsi
GET /siswa	Ambil semua data siswa
GET	/siswa/:nisn	Ambil data siswa berdasarkan NISN
POST /siswa	Tambah data siswa baru
PUT /siswa/:nisn	Ubah data siswa berdasarkan NISN
DELETE /siswa/:nisn	Hapus data siswa berdasarkan NISN

🖼️ Screenshot

**GET /siswa**
![GET /siswa](./test/ss/get.png.png)
![GET /siswa](./test/ss/gedByid.png.png)

**POST /siswa**
![POST /siswa](./test/ss/post.png.png)

**PUT /todos**
![PUT /siswa](./test/ss/put.png.png)

**DELETE /siswa**
![DEELETE /siswa](./test/ss/delete.png.png)