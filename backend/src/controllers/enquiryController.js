import Enquiry from '../models/Enquiry.js';
import { validationResult } from 'express-validator';

export const createEnquiry = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const enquiry = await Enquiry.create({
      ...req.body,
      source: 'website'
    });

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully. We will contact you within 24 hours.',
      enquiry
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getEnquiries = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, country, search } = req.query;

    const query = {};
    if (status) query.status = status;
    if (country) query.country = country;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { boutiqueName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const enquiries = await Enquiry.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    const total = await Enquiry.countDocuments(query);

    res.json({
      success: true,
      enquiries,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalEnquiries: total
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getEnquiryById = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id).lean();

    if (!enquiry) {
      return res.status(404).json({ success: false, error: 'Enquiry not found' });
    }

    res.json({ success: true, enquiry });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateEnquiryStatus = async (req, res) => {
  try {
    const { status, notes, assignedTo, followUpDate } = req.body;

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status, notes, assignedTo, followUpDate },
      { new: true, runValidators: true }
    );

    if (!enquiry) {
      return res.status(404).json({ success: false, error: 'Enquiry not found' });
    }

    res.json({ success: true, enquiry });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({ success: false, error: 'Enquiry not found' });
    }

    res.json({ success: true, message: 'Enquiry deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};