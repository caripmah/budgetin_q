const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getAllBudgets = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        nama: true,
        email: true,
        role: true,
      },
    });

    if (!user)
      return res.status(404).json({ message: "User tidak ditemukan." });

    const budgets = await prisma.budget.findMany({
      where: {
        userId: user.id,
      },
      select: {
        id: true,
        nominal: true,
        tujuan: true,
        user: {
          select: {
            id: true,
            email: true,
            nama: true,
          },
        },
      },
    });
    res.json(budgets);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal mengambil data.", error: err.message });
  }
};

exports.createBudget = async (req, res) => {
  try {
    const { nominal, tujuan } = req.body;
    if (!nominal || !tujuan) {
      return res
        .status(400)
        .json({ message: "Nominal dan tujuan wajib diisi." });
    }

    if (typeof nominal === "string") {
      return res.status(400).json({ message: "Nominal harus berupa angka." });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        nama: true,
        email: true,
        role: true,
      },
    });

    if (!user)
      return res.status(404).json({ message: "User tidak ditemukan." });

    const budgets = await prisma.budget.create({
      data: {
        nominal: nominal,
        tujuan: tujuan,
        userId: user.id,
      },
    });
    res.json(budgets);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal mengambil data.", error: err.message });
  }
};

exports.updateBudget = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const { nominal, tujuan } = req.body;
    if (!nominal || !tujuan) {
      return res
        .status(400)
        .json({ message: "Nominal dan tujuan wajib diisi." });
    }

    if (typeof nominal === "string") {
      return res.status(400).json({ message: "Nominal harus berupa angka." });
    }

    const existing = await prisma.budget.findUnique({
      where: { id: id, userId: req.user.id },
    });
    if (!existing)
      return res.status(404).json({ message: "Budget tidak ditemukan." });

    const budgets = await prisma.budget.update({
      where: { id },
      data: {
        nominal: nominal,
        tujuan: tujuan,
      },
    });
    res.json(budgets);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal mengambil data.", error: err.message });
  }
};

exports.deleteBudget = async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    await prisma.budget.delete({ where: { id: id, userId: req.user.id } });
    res.json({ message: "Budget berhasil dihapus." });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal menghapus budget.", error: err.message });
  }
};
