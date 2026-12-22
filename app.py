import sqlite3
from contextlib import closing, contextmanager
from pathlib import Path

from flask import Flask, jsonify, redirect, render_template, request, url_for


ROOT_DIR = Path(__file__).resolve().parent
DATABASE_PATH = ROOT_DIR / "data" / "site.db"
SCHEMA_PATH = ROOT_DIR / "schema.sql"

app = Flask(__name__)


def initialize_database():
    DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(DATABASE_PATH)) as connection:
        connection.executescript(SCHEMA_PATH.read_text(encoding="utf-8"))


@contextmanager
def database_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    try:
        with connection:
            yield connection
    finally:
        connection.close()


initialize_database()


@app.get("/")
def ana_sayfa():
    with database_connection() as connection:
        toplam_icerik = connection.execute(
            "SELECT COUNT(*) FROM icerik"
        ).fetchone()[0]
    return render_template("index.html", toplam_icerik=toplam_icerik)


@app.get("/icerikler")
def icerikler():
    return render_template("icerikler.html")


@app.get("/etkinlikler")
def etkinlikler():
    return render_template("etkinlikler.html")


@app.get("/kupalar")
def kupalar():
    return render_template("kupalar.html")


@app.get("/taraftar")
def taraftar():
    return render_template("taraftar.html")


@app.get("/ekle")
def ekle():
    return redirect(url_for("hakkinda", _anchor="iletisim"))


@app.get("/hakkinda")
def hakkinda():
    return render_template("hakkinda.html")


@app.get("/api/icerikler")
def api_icerikleri_listele():
    with database_connection() as connection:
        rows = connection.execute(
            """
            SELECT id, baslik, aciklama, bilgi, olusturma
            FROM icerik
            ORDER BY id
            """
        ).fetchall()
    return jsonify([dict(row) for row in rows])


@app.post("/api/icerikler")
def api_icerik_ekle():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(hata="Geçerli bir JSON nesnesi gönderilmelidir."), 400

    baslik = data.get("baslik")
    if not isinstance(baslik, str) or not baslik.strip():
        return jsonify(hata="Başlık boş bırakılamaz."), 400

    aciklama = data.get("aciklama", "")
    bilgi = data.get("bilgi")
    if not isinstance(aciklama, str) or (
        bilgi is not None and not isinstance(bilgi, str)
    ):
        return jsonify(hata="Açıklama ve bilgi metin olmalıdır."), 400

    with database_connection() as connection:
        cursor = connection.execute(
            """
            INSERT INTO icerik (baslik, aciklama, bilgi)
            VALUES (?, ?, ?)
            """,
            (baslik.strip(), aciklama, bilgi),
        )
        row = connection.execute(
            """
            SELECT id, baslik, aciklama, bilgi, olusturma
            FROM icerik
            WHERE id = ?
            """,
            (cursor.lastrowid,),
        ).fetchone()

    return jsonify(dict(row)), 201


@app.post("/api/iletisim")
def api_iletisim_kaydet():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(hata="Geçerli bir JSON nesnesi gönderilmelidir."), 400

    ad_soyad = data.get("ad_soyad")
    eposta = data.get("eposta")
    mesaj = data.get("mesaj")
    if not all(isinstance(value, str) for value in (ad_soyad, eposta, mesaj)):
        return jsonify(hata="Ad soyad, e-posta ve mesaj alanları metin olmalıdır."), 400

    ad_soyad = ad_soyad.strip()
    eposta = eposta.strip()
    mesaj = mesaj.strip()
    if not ad_soyad or not eposta or not mesaj:
        return jsonify(hata="Ad soyad, e-posta ve mesaj alanları boş bırakılamaz."), 400
    if len(ad_soyad) > 50 or len(eposta) > 80 or len(mesaj) > 400:
        return jsonify(hata="Form alanlarından biri izin verilen uzunluğu aşıyor."), 400

    eposta_bolumleri = eposta.split("@")
    if (
        len(eposta_bolumleri) != 2
        or not all(eposta_bolumleri)
        or any(character.isspace() for character in eposta)
    ):
        return jsonify(hata="Geçerli bir e-posta adresi girin."), 400

    with database_connection() as connection:
        cursor = connection.execute(
            """
            INSERT INTO iletisim_mesaji (ad_soyad, eposta, mesaj)
            VALUES (?, ?, ?)
            """,
            (ad_soyad, eposta, mesaj),
        )
        row = connection.execute(
            """
            SELECT id, ad_soyad, eposta, mesaj, olusturma
            FROM iletisim_mesaji
            WHERE id = ?
            """,
            (cursor.lastrowid,),
        ).fetchone()

    return jsonify(dict(row)), 201


if __name__ == "__main__":
    app.run(debug=True)
