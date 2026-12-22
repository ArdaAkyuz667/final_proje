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
    if not DATABASE_PATH.exists():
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
    return redirect(url_for("hakkinda", _anchor="icerik-ekle"))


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


if __name__ == "__main__":
    app.run(debug=True)
