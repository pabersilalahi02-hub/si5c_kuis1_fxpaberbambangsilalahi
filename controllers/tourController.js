const Tour = require('../models/tour');
const Category = require('../models/Category');

// POST /api/tours/categories (untuk membuat data Category dulu - Referencing)
exports.createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// POST /api/tours (untuk membuat data Tour lengkap dengan embedding itinerary)
exports.createTour = async (req, res) => {
  try {
    const tour = await Tour.create(req.body);
    res.status(201).json({ success: true, data: tour });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET /api/tours (Filtering, Sorting, Projection, Pagination + Populate)
exports.getTours = async (req, res) => {
  try {
    // 1. FILTERING
    const filter = {};
    if (req.query.location) {
      filter.location = { $regex: req.query.location, $options: 'i' };
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice);
    }

    let query = Tour.find(filter).populate('category', 'name description');

    // 2. SORTING
    if (req.query.sort) {
      query = query.sort(req.query.sort.split(',').join(' '));
    } else {
      query = query.sort('-createdAt');
    }

    // 3. PROJECTION
    if (req.query.fields) {
      query = query.select(req.query.fields.split(',').join(' '));
    } else {
      query = query.select('-__v');
    }

    // 4. PAGINATION
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    query = query.skip(skip).limit(limit);

    const tours = await query;
    const total = await Tour.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: tours.length,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      },
      data: tours
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
