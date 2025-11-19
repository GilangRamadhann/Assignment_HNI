import prisma from "../prisma.js";

export const listProduk = async (req, res) => {
  const page = parseInt(req.query.page ?? "1", 10);
  const limit = parseInt(req.query.limit ?? "10", 10);
  const offset = (page - 1) * limit;

  try {
    const [total, data] = await Promise.all([
      prisma.product.count(),
      prisma.product.findMany({
        skip: offset,
        take: limit,
        orderBy: { id: "asc" },
      }),
    ]);

    return res.json({
      page,
      limit,
      total,
      data,
    });
  } catch (err) {
    console.error("Error listProduk:", err);
    return res.status(500).json({ message: "Terjadi kesalahan pada server" });
  }
};
