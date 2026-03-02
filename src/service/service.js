import Patient from "../modal/patient.js";

export const createPatient = async (req, res) => {
  console.log("createPatient api hit : ", req.body);

  try {
    const pat = await Patient.create(req.body);
    return res.status(200).json({ data: pat, message: "Good", status: 1 });
  } catch (err) {
    console.log("createPatient api error : ", err);

    if (err.code === 11000) {
      const field = Object.keys(err.keyValue)[0];
      return res
        .status(400)
        .json({ data: null, message: `${field} already exists`, status: 0 });
    }

    return res
      .status(500)
      .json({ data: null, message: err.message, status: 0 });
  }
};
