const User = require("../models/User");


const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};


const createUser = async (req, res, next) => {
  console.log(req.body)
  try {
    const { first_name, last_name, email , phone_number, address, github_url, linkedin_url, about_me_description, education, skills,experience } = req.body;
    const user = await User.create({ first_name, last_name, email, phone_number, address, github_url, linkedin_url, about_me_description, education, skills,experience });
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};


const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserById,
  createUser,
  updateUser,
};
