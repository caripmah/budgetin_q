const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

exports.login = async (req, res) => {
  const { email, password } = req.body;

  // Validasi sederhana
  if (!email || !password) {
    return res.status(400).json({ message: "Email dan password wajib diisi." });
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Email tidak ditemukan." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Password salah." });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      message: "Login berhasil.",
      token,
      user: {
        id: user.id,
        email: user.email,
        nama: user.nama,
        role: user.role,
      },
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Terjadi kesalahan server.", error: err.message });
  }
};

exports.register = async (req, res) => {
  const { nama, email, password, role } = req.body;

  // Validasi sederhana
  if (!nama || !email || !password) {
    return res
      .status(400)
      .json({ message: "Nama, email, dan password wajib diisi." });
  }

  try {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email sudah terdaftar." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        nama,
        email,
        password: hashedPassword,
        role: role || "User",
      },
    });

    res.status(201).json({
      message: "Registrasi berhasil.",
      user: {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Terjadi kesalahan server.", error: err.message });
  }
};

exports.getMyProfile = async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.userId },
    select: {
      id: true,
      nama: true,
      email: true,
      role: true,
    },
  });

  if (!user) return res.status(404).json({ message: "User tidak ditemukan" });

  res.json(user);
};
