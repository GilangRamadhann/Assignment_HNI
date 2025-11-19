import prisma from "../prisma.js";

export const tambahKeKeranjang = async (req, res) => {
  const userId = req.user.id;
  const { productId, quantity } = req.body;

  if (!productId) {
    return res.status(400).json({ message: "productId wajib diisi" });
  }

  const qty = quantity && quantity > 0 ? quantity : 1;

  try {
    const produk = await prisma.product.findUnique({
      where: { id: Number(productId) },
    });

    if (!produk) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }

    const cartItem = await prisma.cart.create({
      data: {
        userId,
        productId: produk.id,
        quantity: qty,
      },
      include: { product: true },
    });

    return res.status(201).json(cartItem);
  } catch (err) {
    console.error("Error tambahKeKeranjang:", err);
    return res.status(500).json({ message: "Terjadi kesalahan pada server" });
  }
};

export const listKeranjang = async (req, res) => {
  const userId = req.user.id;

  try {
    const items = await prisma.cart.findMany({
      where: { userId },
      include: { product: true },
      orderBy: { id: "asc" },
    });

    return res.json(items);
  } catch (err) {
    console.error("Error listKeranjang:", err);
    return res.status(500).json({ message: "Terjadi kesalahan pada server" });
  }
};

export const hapusItemKeranjang = async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;

  try {
    const item = await prisma.cart.findUnique({
      where: { id: Number(id) },
    });

    if (!item || item.userId !== userId) {
      return res
        .status(404)
        .json({ message: "Item keranjang tidak ditemukan" });
    }

    await prisma.cart.delete({
      where: { id: item.id },
    });

    return res.json({ message: "Item keranjang berhasil dihapus" });
  } catch (err) {
    console.error("Error hapusItemKeranjang:", err);
    return res.status(500).json({ message: "Terjadi kesalahan pada server" });
  }
};
