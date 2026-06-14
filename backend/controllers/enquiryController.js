const Enquiry = require('../models/Enquiry');

const submitEnquiry = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
   return res.status(400).json({
    success: false,
    message: 'All fields are required',
  });
}

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
    });

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: enquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find();

    res.status(200).json({
      success: true,
      data: enquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  submitEnquiry,
  getAllEnquiries,
};