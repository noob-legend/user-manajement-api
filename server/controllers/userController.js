import {
  register,
  login,
  baca,
  perbarui,
  hapus,
} from "../services/userService.js";

export const registeraja = async (req, res) => {
  try {
    const hasil = await register(req.body);
    const { sandi, ...noSandiUser } = hasil;
    res.status(201).json({ message: "pendaftaran berhasil", noSandiUser });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const loginaja = async (req, res) => {
  try {
    const { email, sandi } = req.body;
    const hasil = await login(email, sandi);
    res.status(200).json({ message: "berhasil login", hasil });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const bacaSemua = async (req, res) => {
  const lihatSemua = await baca();
  res.status(200).json({ lihatSemua });
};

export const perbaruiSatu = async (req, res) => {
  const id = req.params.id;
  const isi = req.body;
  const bagusin = await perbarui(id, isi);

  res.status(200).json({ bagusin });
};

export const hapusSatu = async (req, res) => {
  const id = req.params.id;
  const hilang = await hapus(id);
  res.status(200).json({ hilang });
};
