const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();
exports.getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      where: {
        NOT: {
          id: req.user.userId,
        },
      },
      select: {
        id: true,
        nama: true,
        email: true,
        role: true,
      },
    });
    res.json(users);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal mengambil data.", error: err.message });
  }
};

exports.getUserById = async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, nama: true, email: true, role: true },
    });

    if (!user)
      return res.status(404).json({ message: "User tidak ditemukan." });

    res.json(user);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Terjadi kesalahan server.", error: err.message });
  }
};

exports.createUser = async (req, res) => {
  const { nama, email, password, role } = req.body;

  if (!nama || !email || !password) {
    return res
      .status(400)
      .json({ message: "Nama, email, dan password wajib diisi." });
  }

  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing)
      return res.status(400).json({ message: "Email sudah digunakan." });

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { nama, email, password: hashed, role: role || "User" },
    });

    res.status(201).json({
      message: "User berhasil dibuat.",
      user: {
        id: user.id,
        nama: user.nama,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Terjadi kesalahan.", error: err.message });
  }
};

exports.updateUser = async (req, res) => {
  const id = parseInt(req.params.id);
  const { nama, email, password, role } = req.body;

  try {
    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing)
      return res.status(404).json({ message: "User tidak ditemukan." });

    const updated = await prisma.user.update({
      where: { id },
      data: {
        nama: nama ?? existing.nama,
        email: email ?? existing.email,
        password: password
          ? await bcrypt.hash(password, 10)
          : existing.password,
        role: role ?? existing.role,
      },
    });

    res.json({
      message: "User berhasil diperbarui.",
      user: {
        id: updated.id,
        nama: updated.nama,
        email: updated.email,
        role: updated.role,
      },
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal memperbarui user.", error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    await prisma.user.delete({ where: { id } });
    res.json({ message: "User berhasil dihapus." });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal menghapus user.", error: err.message });
  }
};
