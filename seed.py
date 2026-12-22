import sqlite3
from contextlib import closing
from pathlib import Path


ROOT_DIR = Path(__file__).resolve().parent
DATA_DIR = ROOT_DIR / "data"
DATABASE_PATH = DATA_DIR / "site.db"
SCHEMA_PATH = ROOT_DIR / "schema.sql"

SEED_RECORDS = [
    (
        "Süleyman Seba",
        '1984–2000 yılları arasında kulübümüze altın çağını yaşatan ve Türk sporuna "Beşiktaşlı duruşu" kavramını miras bırakan efsane başkanımız.',
        "1984–2000 • 5 Lig, 4 Türkiye Kupası",
    ),
    (
        "Baba Hakkı",
        "Hakkı Yeten; 439 maçta 382 golle kulüp tarihinin en golcü ismi ve saha içi otoritesiyle tüm rakiplerin saygı duyduğu unutulmaz lider.",
        "439 Maç • 382 Gol (Kulüp Rekoru)",
    ),
    (
        "Şeref Bey",
        "1911 yılında Beşiktaş'ta futbol şubesini kuran ve Çırağan'daki tarihi Şeref Stadı'nı büyük fedakârlıklarla kulübümüze kazandıran vizyoner isim.",
        "Futbol Şubesi Kurucusu ve Tarihi Şeref Stadı",
    ),
    (
        "Sergen Yalçın",
        "Öz kaynak düzeninden yetişip hem 100. yılda futbolcu (2003) hem de teknik direktör (2021) olarak çifte kupa şampiyonluğu yaşayan sembol isim.",
        "2002–03 (Futbolcu) & 2020–21 (Teknik Direktör) Şampiyonu",
    ),
    (
        "Gordon Milne",
        "Metin-Ali-Feyyaz dönemiyle 1989–1992 arasında üst üste 3 şampiyonluk ve Türk futbol tarihinin tek namağlup lig zaferini kazandıran teknik adam.",
        "1991–92 Namağlup Şampiyonluk & 48 Maç Yenilmezlik",
    ),
    (
        "Tüpraş Stadyumu",
        "1947'de İnönü Stadı olarak açılan ve 2016'da modern mimarisiyle yenilenen, Boğaz'ın kıyısındaki dünyaca ünlü iç saha stadyumumuz.",
        "42.590 Koltuk • Dolmabahçe, Beşiktaş",
    ),
]


def seed_database():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    schema = SCHEMA_PATH.read_text(encoding="utf-8")
    DATABASE_PATH.unlink(missing_ok=True)

    with closing(sqlite3.connect(DATABASE_PATH)) as connection:
        with connection:
            connection.executescript(schema)
            connection.executemany(
                """
                INSERT INTO icerik (baslik, aciklama, bilgi)
                VALUES (?, ?, ?)
                """,
                SEED_RECORDS,
            )


if __name__ == "__main__":
    seed_database()
    print(f"{len(SEED_RECORDS)} içerik eklendi: {DATABASE_PATH}")
