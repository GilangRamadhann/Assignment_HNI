import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getApiClient } from "../services/api";

export default function ProductsPage() {
  const router = useRouter();
  const api = getApiClient();

  const [produk, setProduk] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(5);
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState("");

  async function loadProduk(halamanBaru = 1) {
    setLoading(true);
    setInfo("");
    try {
      const res = await api.get("/products", {
        params: { page: halamanBaru, limit },
      });
      setProduk(res.data.data);
      setPage(res.data.page);
      setTotal(res.data.total);
    } catch (err) {
      console.error(err);
      if (err?.response?.status === 401) {
        router.push("/login");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProduk(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleTambahKeranjang(idProduk) {
    try {
      await api.post("/cart", { productId: idProduk, quantity: 1 });
      setInfo("Produk berhasil dimasukkan ke keranjang.");
    } catch (err) {
      console.error(err);
      if (err?.response?.status === 401) {
        router.push("/login");
      }
    }
  }

  function handleLogout() {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("token");
    }
    router.push("/login");
  }

  const totalHalaman = Math.ceil(total / limit) || 1;

  return (
    <div className="page-shell">
      <main>
        {/* Card di tengah seperti login */}
        <div style={{ maxWidth: 900, margin: "40px auto 0" }}>
          <div className="card">
            {/* Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <div>
                <h1 className="page-title" style={{ marginBottom: 4 }}>
                  Daftar Produk
                </h1>
                <p className="page-subtitle">
                  Pilih produk dan tambahkan ke keranjang untuk simulasi
                  pemesanan.
                </p>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => router.push("/cart")}
                >
                  Lihat Keranjang
                </button>
                <button
                  className="btn btn-danger"
                  type="button"
                  onClick={handleLogout}
                >
                  Keluar
                </button>
              </div>
            </div>

            {/* Isi daftar produk */}
            {loading && <p>Memuat data produk...</p>}

            {!loading && produk.length === 0 && (
              <p>Tidak ada produk yang tersedia.</p>
            )}

            {!loading && produk.length > 0 && (
              <div className="product-list">
                {produk.map((item) => (
                  <div key={item.id} className="product-row">
                    <div>
                      <div className="product-name">{item.name}</div>
                      <div className="product-price">
                        Rp{item.price.toLocaleString("id-ID")}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleTambahKeranjang(item.id)}
                    >
                      Tambah ke Keranjang
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination + info */}
            <div className="pagination" style={{ marginTop: 16 }}>
              <div className="info-text">
                Halaman {page} dari {totalHalaman} — Total produk: {total}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={page <= 1}
                  onClick={() => loadProduk(page - 1)}
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={page >= totalHalaman}
                  onClick={() => loadProduk(page + 1)}
                >
                  Berikutnya
                </button>
              </div>
            </div>

            {info && (
              <p
                className="info-text"
                style={{ marginTop: 8, color: "#16a34a", fontWeight: 500 }}
              >
                {info}
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
