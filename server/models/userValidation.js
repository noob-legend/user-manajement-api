import joi from "joi";

const validasi = joi.object({
  nama: joi.string().min(5).required().max(100),
  email: joi.string().email().required(),
  sandi: joi
    .string()
    .min(6)
    .required()
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .message(
      "tolong perbaiki password harus ada huruf besar dan kecil serta karakter unik",
    ),
});
export default validasi;
