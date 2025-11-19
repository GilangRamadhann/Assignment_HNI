import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getApiClient } from "../services/api";

export default function CartPage() {
  const router = useRouter();
  const api = getApiClient();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function loadCart() {
    setLoading(true);
    try {
      const res = await api.get("/cart");
      setItems(res.data);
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
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleHapus(idItem) {
    try {
      await api.delete(`/cart/${idItem}`);
      setItems((prev) => prev.filter((i) => i.id !== idItem));
    } catch (err) {
      console.error(err);
      if (err?.response?.status === 401) {
        router.push("/login");
      }
    }
  }

  const totalBelanja = items.reduce((acc, item) => {
    const harga = item.product?.price || 0;
    return acc + harga * item.quantity;
  }, 0);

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
                  Keranjang Belanja
                </h1>
                <p className="page-subtitle">
                  Ringkasan produk yang sudah Anda tambahkan dari halaman
                  produk.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => router.push("/products")}
              >
                Kembali ke Produk
              </button>
            </div>

            {/* Isi keranjang */}
            {loading && <p>Memuat keranjang...</p>}

            {!loading && items.length === 0 && <p>Keranjang masih kosong.</p>}

            {!loading && items.length > 0 && (
              <>
                <div className="table-wrapper">
                  <table className="table-basic">
                    <thead>
                      <tr>
                        <th style={{ textAlign: "left" }}>Produk</th>
                        <th style={{ textAlign: "right" }}>Harga</th>
                        <th style={{ textAlign: "center" }}>Qty</th>
                        <th style={{ textAlign: "right" }}>Subtotal</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item) => {
                        const harga = item.product?.price || 0;
                        const subtotal = harga * item.quantity;
                        return (
                          <tr key={item.id}>
                            <td>{item.product?.name}</td>
                            <td style={{ textAlign: "right" }}>
                              Rp{harga.toLocaleString("id-ID")}
                            </td>
                            <td style={{ textAlign: "center" }}>
                              {item.quantity}
                            </td>
                            <td style={{ textAlign: "right" }}>
                              Rp{subtotal.toLocaleString("id-ID")}
                            </td>
                            <td style={{ textAlign: "center" }}>
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => handleHapus(item.id)}
                              >
                                Hapus
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div
                  style={{
                    marginTop: 16,
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <div style={{ textAlign: "right" }}>
                    <div className="info-text">Total Belanja</div>
                    <div
                      style={{
                        fontSize: "1.15rem",
                        fontWeight: 600,
                        marginTop: 2,
                      }}
                    >
                      Rp{totalBelanja.toLocaleString("id-ID")}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
